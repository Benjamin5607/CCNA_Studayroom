import { expandInterface, parseCommand, tokenize } from "@/lib/engine/iosParser";
import {
  cloneConfig,
  type DeviceConfig,
  type DeviceRuntime,
  type IosMode,
} from "@/lib/engine/types";

export function promptFor(device: DeviceRuntime): string {
  const host = device.running.hostname || device.id;
  switch (device.mode) {
    case "user":
      return `${host}>`;
    case "priv":
      return `${host}#`;
    case "config":
      return `${host}(config)#`;
    case "config-if":
      return `${host}(config-if)#`;
    case "config-vlan":
      return `${host}(config-vlan)#`;
    case "config-router":
      return `${host}(config-router)#`;
  }
}

function ensureIface(config: DeviceConfig, name: string) {
  if (!config.interfaces[name]) {
    config.interfaces[name] = { shutdown: true };
  }
  return config.interfaces[name];
}

function renderRunningConfig(config: DeviceConfig): string {
  const lines = ["Building configuration...", "", "Current configuration:", "!", `hostname ${config.hostname}`, "!"];
  const vlanIds = Object.keys(config.vlans)
    .map(Number)
    .sort((a, b) => a - b);
  for (const id of vlanIds) {
    if (id === 1) continue;
    lines.push(`vlan ${id}`);
    lines.push(` name ${config.vlans[id].name}`);
    lines.push("!");
  }
  for (const [name, iface] of Object.entries(config.interfaces)) {
    lines.push(`interface ${name}`);
    if (iface.description) lines.push(` description ${iface.description}`);
    if (iface.ip && iface.mask) lines.push(` ip address ${iface.ip} ${iface.mask}`);
    if (iface.mode === "access") {
      lines.push(` switchport mode access`);
      if (iface.accessVlan) lines.push(` switchport access vlan ${iface.accessVlan}`);
    }
    if (iface.mode === "trunk") {
      lines.push(` switchport mode trunk`);
      if (iface.nativeVlan) lines.push(` switchport trunk native vlan ${iface.nativeVlan}`);
      if (iface.allowedVlans) lines.push(` switchport trunk allowed vlan ${iface.allowedVlans}`);
    }
    if (iface.channelGroup) {
      lines.push(` channel-group ${iface.channelGroup.id} mode ${iface.channelGroup.mode}`);
    }
    lines.push(iface.shutdown ? " shutdown" : " no shutdown");
    lines.push("!");
  }
  for (const route of config.staticRoutes) {
    lines.push(`ip route ${route.network} ${route.mask} ${route.nextHop}`);
  }
  if (config.ospf) {
    lines.push(`router ospf ${config.ospf.processId}`);
    if (config.ospf.routerId) lines.push(` router-id ${config.ospf.routerId}`);
    for (const net of config.ospf.networks) lines.push(` network ${net}`);
    for (const p of config.ospf.passiveInterfaces) lines.push(` passive-interface ${p}`);
    lines.push("!");
  }
  lines.push("end");
  return lines.join("\n");
}

function renderVlanBrief(config: DeviceConfig): string {
  const header =
    "VLAN Name                             Status    Ports\n" +
    "---- -------------------------------- --------- -------------------------------";
  const rows = Object.keys(config.vlans)
    .map(Number)
    .sort((a, b) => a - b)
    .map((id) => {
      const name = config.vlans[id].name.padEnd(32).slice(0, 32);
      const ports = Object.entries(config.interfaces)
        .filter(([, iface]) => iface.mode === "access" && (iface.accessVlan ?? 1) === id && !iface.shutdown)
        .map(([n]) => n.replace("GigabitEthernet", "Gi").replace("FastEthernet", "Fa"))
        .join(", ");
      return `${String(id).padEnd(4)} ${name} active    ${ports}`;
    });
  return [header, ...rows].join("\n");
}

function renderIpIntBrief(config: DeviceConfig): string {
  const header =
    "Interface              IP-Address      OK? Method Status                Protocol\n";
  const rows = Object.entries(config.interfaces).map(([name, iface]) => {
    const short = name.replace("GigabitEthernet", "Gi").replace("FastEthernet", "Fa").replace("Vlan", "Vl");
    const ip = (iface.ip || "unassigned").padEnd(15);
    const status = iface.shutdown ? "administratively down" : "up";
    const proto = iface.shutdown ? "down" : "up";
    return `${short.padEnd(22)} ${ip} YES unset  ${status.padEnd(21)} ${proto}`;
  });
  return header + rows.join("\n");
}

function renderIpRoute(config: DeviceConfig): string {
  const lines = ["Codes: C - connected, S - static, O - OSPF", ""];
  for (const [name, iface] of Object.entries(config.interfaces)) {
    if (iface.ip && iface.mask && !iface.shutdown) {
      lines.push(`C    ${iface.ip} is directly connected, ${name}`);
    }
  }
  for (const route of config.staticRoutes) {
    lines.push(`S    ${route.network}/${maskToPrefix(route.mask)} [1/0] via ${route.nextHop}`);
  }
  if (config.ospf) {
    for (const net of config.ospf.networks) {
      lines.push(`O    ${net} [110/1] via OSPF ${config.ospf.processId}`);
    }
  }
  return lines.join("\n");
}

function maskToPrefix(mask: string): number {
  return mask
    .split(".")
    .map((o) => Number(o).toString(2).padStart(8, "0"))
    .join("")
    .split("1")
    .length - 1;
}

function renderTrunk(config: DeviceConfig): string {
  const trunks = Object.entries(config.interfaces).filter(([, i]) => i.mode === "trunk");
  if (trunks.length === 0) return "";
  const lines = [
    "Port        Mode             Encapsulation  Status        Native vlan",
  ];
  for (const [name, iface] of trunks) {
    const short = name.replace("GigabitEthernet", "Gi").replace("FastEthernet", "Fa");
    lines.push(
      `${short.padEnd(11)} on               802.1q         trunking      ${iface.nativeVlan ?? 1}`,
    );
  }
  lines.push("");
  lines.push("Port        Vlans allowed on trunk");
  for (const [name, iface] of trunks) {
    const short = name.replace("GigabitEthernet", "Gi").replace("FastEthernet", "Fa");
    lines.push(`${short.padEnd(11)} ${iface.allowedVlans || "1-4094"}`);
  }
  return lines.join("\n");
}

function renderEtherchannel(config: DeviceConfig): string {
  const groups = new Map<number, string[]>();
  for (const [name, iface] of Object.entries(config.interfaces)) {
    if (!iface.channelGroup) continue;
    const list = groups.get(iface.channelGroup.id) || [];
    list.push(`${name}(${iface.channelGroup.mode})`);
    groups.set(iface.channelGroup.id, list);
  }
  if (groups.size === 0) return "Number of channel-groups in use: 0";
  const lines = ["Flags:  D - down        P - bundled in port-channel", "Group  Ports"];
  for (const [id, ports] of groups) {
    lines.push(`${String(id).padEnd(6)} ${ports.join(", ")}`);
  }
  return lines.join("\n");
}

export type ExecResult = {
  device: DeviceRuntime;
  output: string;
};

export function execLine(device: DeviceRuntime, raw: string): ExecResult {
  const line = raw.trim();
  if (!line) return { device, output: "" };

  // Ctrl+Z style
  if (line === "" || line.toLowerCase() === "^z") {
    return { device: { ...device, mode: "priv", context: undefined }, output: "" };
  }

  // Bare wr / write aliases (not always unique in the tree walk)
  const firstTok = tokenize(line)[0]?.toLowerCase();
  if (
    (device.mode === "priv" || device.mode === "user") &&
    (firstTok === "wr" || line.toLowerCase() === "write" || line.toLowerCase() === "write memory")
  ) {
    if (device.mode === "user") return { device, output: "% Incomplete command." };
    const saved = {
      ...device,
      running: cloneConfig(device.running),
      startup: cloneConfig(device.running),
    };
    return { device: saved, output: "Building configuration...\n[OK]" };
  }

  const parsed = parseCommand(line, device.mode);
  if (!parsed.ok) return { device, output: parsed.error };

  const cmd = parsed.expanded.map((t) => t.toLowerCase());
  const originalArgs = parsed.expanded;
  let next: DeviceRuntime = {
    ...device,
    running: cloneConfig(device.running),
    startup: cloneConfig(device.startup),
  };
  const config = next.running;

  const head = cmd[0];

  if (head === "enable") {
    if (device.mode !== "user") return { device, output: "% Incomplete command." };
    return { device: { ...next, mode: "priv" }, output: "" };
  }
  if (head === "disable") {
    return { device: { ...next, mode: "user", context: undefined }, output: "" };
  }
  if (head === "exit") {
    if (next.mode === "config-if" || next.mode === "config-vlan" || next.mode === "config-router") {
      return { device: { ...next, mode: "config", context: undefined }, output: "" };
    }
    if (next.mode === "config") return { device: { ...next, mode: "priv", context: undefined }, output: "" };
    if (next.mode === "priv") return { device: { ...next, mode: "user", context: undefined }, output: "" };
    return { device: next, output: "" };
  }
  if (head === "end") {
    return { device: { ...next, mode: "priv", context: undefined }, output: "" };
  }
  if (head === "configure" && cmd[1] === "terminal") {
    if (device.mode !== "priv") return { device, output: "% Incomplete command." };
    return { device: { ...next, mode: "config" }, output: "Enter configuration commands, one per line.  End with CNTL/Z." };
  }
  if (
    (head === "write" && (cmd[1] === "memory" || cmd.length === 1)) ||
    (head === "copy" && cmd[1] === "running-config" && cmd[2] === "startup-config")
  ) {
    next = { ...next, startup: cloneConfig(config) };
    return { device: next, output: "Building configuration...\n[OK]" };
  }

  if (head === "hostname" && next.mode === "config") {
    const name = originalArgs[1];
    if (!name) return { device, output: "% Incomplete command." };
    config.hostname = name;
    return { device: next, output: "" };
  }

  if (head === "vlan" && next.mode === "config") {
    const id = Number(originalArgs[1]);
    if (!Number.isFinite(id)) return { device, output: "% Incomplete command." };
    if (!config.vlans[id]) config.vlans[id] = { name: `VLAN${id}` };
    return { device: { ...next, mode: "config-vlan", context: String(id) }, output: "" };
  }

  if (head === "name" && next.mode === "config-vlan") {
    const id = Number(next.context);
    const name = originalArgs.slice(1).join(" ");
    if (!name) return { device, output: "% Incomplete command." };
    if (!config.vlans[id]) config.vlans[id] = { name };
    else config.vlans[id].name = name;
    return { device: next, output: "" };
  }

  if (head === "interface" && next.mode === "config") {
    const name = expandInterface(originalArgs[1] || "");
    if (!name) return { device, output: "% Incomplete command." };
    ensureIface(config, name);
    return { device: { ...next, mode: "config-if", context: name }, output: "" };
  }

  if (next.mode === "config-if" && next.context) {
    const iface = ensureIface(config, next.context);
    if (head === "description") {
      iface.description = originalArgs.slice(1).join(" ");
      return { device: next, output: "" };
    }
    if (head === "shutdown") {
      iface.shutdown = true;
      return { device: next, output: "" };
    }
    if (head === "no" && cmd[1] === "shutdown") {
      iface.shutdown = false;
      return { device: next, output: "" };
    }
    if (head === "ip" && cmd[1] === "address") {
      iface.ip = originalArgs[2];
      iface.mask = originalArgs[3];
      return { device: next, output: "" };
    }
    if (head === "switchport" && cmd[1] === "mode" && cmd[2] === "access") {
      iface.mode = "access";
      return { device: next, output: "" };
    }
    if (head === "switchport" && cmd[1] === "mode" && cmd[2] === "trunk") {
      iface.mode = "trunk";
      return { device: next, output: "" };
    }
    if (head === "switchport" && cmd[1] === "access" && cmd[2] === "vlan") {
      iface.mode = iface.mode || "access";
      iface.accessVlan = Number(originalArgs[3]);
      return { device: next, output: "" };
    }
    if (head === "switchport" && cmd[1] === "trunk" && cmd[2] === "native" && cmd[3] === "vlan") {
      iface.nativeVlan = Number(originalArgs[4]);
      return { device: next, output: "" };
    }
    if (head === "switchport" && cmd[1] === "trunk" && cmd[2] === "allowed" && cmd[3] === "vlan") {
      iface.allowedVlans = originalArgs.slice(4).join(",");
      return { device: next, output: "" };
    }
    if (head === "channel-group") {
      const id = Number(originalArgs[1]);
      const modeTok = (originalArgs[3] || originalArgs[2] || "on").toLowerCase();
      const mode = (["active", "passive", "on"].includes(modeTok) ? modeTok : "on") as
        | "active"
        | "passive"
        | "on";
      iface.channelGroup = { id, mode };
      return { device: next, output: "" };
    }
  }

  if (head === "ip" && cmd[1] === "route" && next.mode === "config") {
    const network = originalArgs[2];
    const mask = originalArgs[3];
    const nextHop = originalArgs[4];
    if (!network || !mask || !nextHop) return { device, output: "% Incomplete command." };
    config.staticRoutes = config.staticRoutes.filter(
      (r) => !(r.network === network && r.mask === mask && r.nextHop === nextHop),
    );
    config.staticRoutes.push({ network, mask, nextHop });
    return { device: next, output: "" };
  }

  if (head === "router" && cmd[1] === "ospf" && next.mode === "config") {
    const processId = Number(originalArgs[2]);
    if (!Number.isFinite(processId)) return { device, output: "% Incomplete command." };
    config.ospf = config.ospf || { processId, networks: [], passiveInterfaces: [] };
    config.ospf.processId = processId;
    return { device: { ...next, mode: "config-router", context: String(processId) }, output: "" };
  }

  if (next.mode === "config-router") {
    if (head === "network") {
      const rest = originalArgs.slice(1).join(" ");
      if (!config.ospf) config.ospf = { processId: Number(next.context) || 1, networks: [], passiveInterfaces: [] };
      config.ospf.networks = [...config.ospf.networks.filter((n) => n !== rest), rest];
      return { device: next, output: "" };
    }
    if (head === "router-id") {
      if (!config.ospf) config.ospf = { processId: Number(next.context) || 1, networks: [], passiveInterfaces: [] };
      config.ospf.routerId = originalArgs[1];
      return { device: next, output: "" };
    }
    if (head === "passive-interface") {
      const name = expandInterface(originalArgs[1] || "");
      if (!config.ospf) config.ospf = { processId: Number(next.context) || 1, networks: [], passiveInterfaces: [] };
      if (!config.ospf.passiveInterfaces.includes(name)) config.ospf.passiveInterfaces.push(name);
      return { device: next, output: "" };
    }
  }

  if (head === "show") {
    if (device.mode !== "user" && device.mode !== "priv") {
      return { device, output: "% Invalid input detected at '^' marker." };
    }
    if (cmd[1] === "running-config") return { device: next, output: renderRunningConfig(config) };
    if (cmd[1] === "startup-config") return { device: next, output: renderRunningConfig(device.startup) };
    if (cmd[1] === "vlan" && (cmd[2] === "brief" || cmd.length === 2)) {
      return { device: next, output: renderVlanBrief(config) };
    }
    if (cmd[1] === "ip" && cmd[2] === "interface" && cmd[3] === "brief") {
      return { device: next, output: renderIpIntBrief(config) };
    }
    if (cmd[1] === "ip" && cmd[2] === "route") return { device: next, output: renderIpRoute(config) };
    if (cmd[1] === "interfaces" && cmd[2] === "trunk") return { device: next, output: renderTrunk(config) };
    if (cmd[1] === "etherchannel" && cmd[2] === "summary") {
      return { device: next, output: renderEtherchannel(config) };
    }
  }

  return { device, output: `% Unknown command or incomplete: ${line}` };
}

export function createDeviceRuntime(
  id: string,
  type: DeviceRuntime["type"],
  initial: DeviceConfig,
): DeviceRuntime {
  const running = cloneConfig(initial);
  return {
    id,
    type,
    running,
    startup: cloneConfig(initial),
    mode: "user",
  };
}
