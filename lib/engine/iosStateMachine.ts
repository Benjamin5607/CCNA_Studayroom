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
    case "config-line":
      return `${host}(config-line)#`;
    case "config-dhcp":
      return `${host}(dhcp-config)#`;
    case "config-ext-nacl":
      return `${host}(config-ext-nacl)#`;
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
  if (config.domainName) lines.push(`ip domain-name ${config.domainName}`, "!");
  if (config.username) lines.push(`username ${config.username.name} secret ${config.username.secret}`, "!");
  if (config.rsaBits) lines.push(`! RSA key pair configured (${config.rsaBits} bits)`, "!");
  if (config.sshVersion) lines.push(`ip ssh version ${config.sshVersion}`, "!");
  if (config.enableSecret) lines.push("enable secret 5 <hidden>", "!");
  if (config.passwordEncryption) lines.push("service password-encryption", "!");
  if (config.banner) lines.push(`banner motd ^C${config.banner}^C`, "!");
  if (config.aaaNewModel) lines.push("aaa new-model", "!");
  if (config.aaaLogin) lines.push(config.aaaLogin, "!");
  if (config.dhcpSnooping) lines.push("ip dhcp snooping", "!");
  if (config.dhcpSnoopingVlans?.length) lines.push(`ip dhcp snooping vlan ${config.dhcpSnoopingVlans.join(",")}`, "!");
  if (config.dhcpSnoopingInfo === false) lines.push("no ip dhcp snooping information option", "!");
  if (config.arpInspectionVlans?.length) lines.push(`ip arp inspection vlan ${config.arpInspectionVlans.join(",")}`, "!");
  if (config.ipv6UnicastRouting) lines.push("ipv6 unicast-routing", "!");
  for (const route of config.ipv6Routes || []) {
    const exit = route.exit ? ` ${route.exit}` : "";
    const hop = route.nextHop ? ` ${route.nextHop}` : "";
    lines.push(`ipv6 route ${route.prefix}${exit}${hop}`);
  }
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
    if (iface.encapsulationVlan != null) lines.push(` encapsulation dot1Q ${iface.encapsulationVlan}`);
    if (iface.ip && iface.mask) lines.push(` ip address ${iface.ip} ${iface.mask}`);
    if (iface.natSide) lines.push(` ip nat ${iface.natSide}`);
    if (iface.helperAddress) lines.push(` ip helper-address ${iface.helperAddress}`);
    if (iface.accessGroupIn) lines.push(` ip access-group ${iface.accessGroupIn} in`);
    if (iface.accessGroupOut) lines.push(` ip access-group ${iface.accessGroupOut} out`);
    if (iface.mode === "access") {
      lines.push(` switchport mode access`);
      if (iface.accessVlan) lines.push(` switchport access vlan ${iface.accessVlan}`);
      if (iface.voiceVlan) lines.push(` switchport voice vlan ${iface.voiceVlan}`);
    }
    if (iface.portfast) lines.push(" spanning-tree portfast");
    if (iface.bpduguard) lines.push(" spanning-tree bpduguard enable");
    if (iface.portSecurity) {
      lines.push(" switchport port-security");
      if (iface.portSecurityMax) lines.push(` switchport port-security maximum ${iface.portSecurityMax}`);
      if (iface.portSecuritySticky) lines.push(" switchport port-security mac-address sticky");
      if (iface.portSecurityViolation) lines.push(` switchport port-security violation ${iface.portSecurityViolation}`);
    }
    if (iface.dhcpSnoopingTrust) lines.push(" ip dhcp snooping trust");
    if (iface.arpInspectionTrust) lines.push(" ip arp inspection trust");
    if (iface.ospfNetwork) lines.push(` ip ospf network ${iface.ospfNetwork}`);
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
    const ad = route.ad != null ? ` ${route.ad}` : "";
    lines.push(`ip route ${route.network} ${route.mask} ${route.nextHop}${ad}`);
  }
  if (config.ospf) {
    lines.push(`router ospf ${config.ospf.processId}`);
    if (config.ospf.routerId) lines.push(` router-id ${config.ospf.routerId}`);
    for (const net of config.ospf.networks) lines.push(` network ${net}`);
    for (const p of config.ospf.passiveInterfaces) lines.push(` passive-interface ${p}`);
    lines.push("!");
  }
  for (const [name, entries] of Object.entries(config.acls || {})) {
    const named = !/^\d+$/.test(name);
    if (named) lines.push(`ip access-list extended ${name}`);
    for (const e of entries) {
      if (!named && /^\d+$/.test(name) && Number(name) < 100) {
        lines.push(`access-list ${name} ${e.action} ${e.source}${e.sourceWildcard ? ` ${e.sourceWildcard}` : ""}`);
      } else if (named) {
        lines.push(
          ` ${e.action} ${e.protocol} ${e.source}${e.sourceWildcard ? ` ${e.sourceWildcard}` : ""} ${e.destination || "any"}${e.destinationWildcard ? ` ${e.destinationWildcard}` : ""}${e.port ? ` eq ${e.port}` : ""}`,
        );
      } else {
        lines.push(
          `access-list ${name} ${e.action} ${e.protocol} ${e.source}${e.sourceWildcard ? ` ${e.sourceWildcard}` : ""} ${e.destination || "any"}${e.destinationWildcard ? ` ${e.destinationWildcard}` : ""}${e.port ? ` eq ${e.port}` : ""}`,
        );
      }
    }
    if (named) lines.push("!");
  }
  if (config.nat?.insideSource) {
    const n = config.nat.insideSource;
    lines.push(`ip nat inside source list ${n.list} interface ${n.interface}${n.overload ? " overload" : ""}`);
  }
  if (config.dhcp) {
    for (const ex of config.dhcp.excluded) lines.push(`ip dhcp excluded-address ${ex}`);
    for (const [pool, p] of Object.entries(config.dhcp.pools)) {
      lines.push(`ip dhcp pool ${pool}`);
      lines.push(` network ${p.network} ${p.mask}`);
      if (p.defaultRouter) lines.push(` default-router ${p.defaultRouter}`);
      if (p.dnsServer) lines.push(` dns-server ${p.dnsServer}`);
      lines.push("!");
    }
  }
  if (config.vty) {
    lines.push("line vty 0 15");
    if (config.vty.loginLocal) lines.push(" login local");
    if (config.vty.transportInput) lines.push(` transport input ${config.vty.transportInput}`);
    if (config.vty.accessClass) lines.push(` access-class ${config.vty.accessClass} in`);
    if (config.vty.execTimeout) lines.push(` exec-timeout ${config.vty.execTimeout}`);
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
    const ad = route.ad ?? 1;
    lines.push(`S    ${route.network}/${maskToPrefix(route.mask)} [${ad}/0] via ${route.nextHop}`);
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

  if (head === "enable" && device.mode === "user") {
    return { device: { ...next, mode: "priv" }, output: "" };
  }
  if (head === "enable" && next.mode === "config" && cmd[1] === "secret") {
    const secret = originalArgs[2];
    if (!secret) return { device, output: "% Incomplete command." };
    config.enableSecret = secret;
    return { device: next, output: "" };
  }
  if (head === "disable") {
    return { device: { ...next, mode: "user", context: undefined }, output: "" };
  }
  if (head === "exit") {
    if (
      next.mode === "config-if" ||
      next.mode === "config-vlan" ||
      next.mode === "config-router" ||
      next.mode === "config-line" ||
      next.mode === "config-dhcp" ||
      next.mode === "config-ext-nacl"
    ) {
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

  if (head === "vlan" && (next.mode === "config" || next.mode === "config-vlan")) {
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

  // Real IOS allows jumping to another interface from (config-if)#
  if (
    head === "interface" &&
    (next.mode === "config" || next.mode === "config-if" || next.mode === "config-vlan")
  ) {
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
    if (head === "encapsulation" && cmd[1] === "dot1q") {
      iface.encapsulationVlan = Number(originalArgs[2]);
      return { device: next, output: "" };
    }
    if (head === "ip" && cmd[1] === "nat" && (cmd[2] === "inside" || cmd[2] === "outside")) {
      iface.natSide = cmd[2] as "inside" | "outside";
      return { device: next, output: "" };
    }
    if (head === "ip" && cmd[1] === "helper-address") {
      iface.helperAddress = originalArgs[2];
      return { device: next, output: "" };
    }
    if (head === "ip" && cmd[1] === "access-group") {
      const list = originalArgs[2];
      const dir = (originalArgs[3] || "in").toLowerCase();
      if (dir === "out") iface.accessGroupOut = list;
      else iface.accessGroupIn = list;
      return { device: next, output: "" };
    }
    if (head === "switchport" && cmd[1] === "voice" && cmd[2] === "vlan") {
      iface.voiceVlan = Number(originalArgs[3]);
      return { device: next, output: "" };
    }
    if (head === "switchport" && cmd[1] === "nonegotiate") {
      return { device: next, output: "" };
    }
    if (head === "switchport" && cmd[1] === "port-security") {
      if (iface.mode && iface.mode !== "access") {
        return { device, output: "Command rejected: port security requires an access port." };
      }
      iface.mode = "access";
      iface.portSecurity = true;
      if (cmd[2] === "maximum") iface.portSecurityMax = Number(originalArgs[3]);
      if (cmd[2] === "mac-address" && cmd[3] === "sticky") iface.portSecuritySticky = true;
      if (cmd[2] === "violation" && (cmd[3] === "shutdown" || cmd[3] === "restrict" || cmd[3] === "protect")) {
        iface.portSecurityViolation = cmd[3];
      }
      if (!iface.portSecurityMax) iface.portSecurityMax = 1;
      if (!iface.portSecurityViolation) iface.portSecurityViolation = "shutdown";
      return { device: next, output: "" };
    }
    if (head === "spanning-tree" && cmd[1] === "portfast") {
      iface.portfast = true;
      return { device: next, output: "" };
    }
    if (head === "spanning-tree" && cmd[1] === "bpduguard") {
      iface.bpduguard = true;
      return { device: next, output: "" };
    }
    if (head === "ip" && cmd[1] === "dhcp" && cmd[2] === "snooping" && cmd[3] === "trust") {
      iface.dhcpSnoopingTrust = true;
      return { device: next, output: "" };
    }
    if (head === "ip" && cmd[1] === "arp" && cmd[2] === "inspection" && cmd[3] === "trust") {
      iface.arpInspectionTrust = true;
      return { device: next, output: "" };
    }
    if (head === "ip" && cmd[1] === "ospf" && cmd[2] === "network") {
      const kind = cmd[3] === "point-to-point" ? "point-to-point" : "broadcast";
      iface.ospfNetwork = kind;
      return { device: next, output: "" };
    }
  }

  if (head === "ip" && cmd[1] === "route" && next.mode === "config") {
    const network = originalArgs[2];
    const mask = originalArgs[3];
    const nextHop = originalArgs[4];
    const adTok = originalArgs[5];
    if (!network || !mask || !nextHop) return { device, output: "% Incomplete command." };
    const ad = adTok && /^\d+$/.test(adTok) ? Number(adTok) : undefined;
    config.staticRoutes = config.staticRoutes.filter(
      (r) => !(r.network === network && r.mask === mask && r.nextHop === nextHop),
    );
    config.staticRoutes.push({ network, mask, nextHop, ad });
    return { device: next, output: "" };
  }

  if (head === "ip" && cmd[1] === "domain-name" && next.mode === "config") {
    config.domainName = originalArgs[2];
    return { device: next, output: "" };
  }

  if (head === "username" && next.mode === "config") {
    const name = originalArgs[1];
    const secretIdx = cmd.indexOf("secret");
    const secret = secretIdx >= 0 ? originalArgs[secretIdx + 1] : originalArgs[3];
    if (!name || !secret) return { device, output: "% Incomplete command." };
    config.username = { name, secret };
    return { device: next, output: "" };
  }

  if (head === "crypto" && cmd[1] === "key" && cmd[2] === "generate" && cmd[3] === "rsa" && next.mode === "config") {
    const modulusAt = cmd.indexOf("modulus");
    const bits = Number(modulusAt >= 0 ? originalArgs[modulusAt + 1] : originalArgs[4] || 1024);
    config.rsaBits = Number.isFinite(bits) ? bits : 1024;
    return { device: next, output: `The name for the keys will be: ${config.hostname}.${config.domainName || "local"}\n% Generating ${config.rsaBits} bit RSA keys ...[OK]` };
  }

  if (head === "ip" && cmd[1] === "ssh" && cmd[2] === "version" && next.mode === "config") {
    config.sshVersion = Number(originalArgs[3]);
    return { device: next, output: "" };
  }

  if (head === "service" && cmd[1] === "password-encryption" && next.mode === "config") {
    config.passwordEncryption = true;
    return { device: next, output: "" };
  }

  if (head === "banner" && cmd[1] === "motd" && next.mode === "config") {
    const text = originalArgs.slice(2).join(" ").replace(/^#/, "").replace(/#$/, "");
    config.banner = text;
    return { device: next, output: "" };
  }

  if (head === "aaa" && next.mode === "config") {
    if (cmd[1] === "new-model") config.aaaNewModel = true;
    else config.aaaLogin = originalArgs.join(" ");
    return { device: next, output: "" };
  }

  if (head === "ip" && cmd[1] === "routing" && next.mode === "config") {
    return { device: next, output: "" };
  }

  if (head === "ipv6" && cmd[1] === "unicast-routing" && next.mode === "config") {
    config.ipv6UnicastRouting = true;
    return { device: next, output: "" };
  }

  if (head === "ipv6" && cmd[1] === "route" && next.mode === "config") {
    const prefix = originalArgs[2];
    const third = originalArgs[3];
    const fourth = originalArgs[4];
    if (!prefix || !third) return { device, output: "% Incomplete command." };
    const linkLocal = (fourth || third).toUpperCase().startsWith("FE80:");
    const exit = fourth ? expandInterface(third) : undefined;
    const nextHop = fourth || third;
    if (linkLocal && !exit) return { device, output: "% Interface required for a link-local next hop." };
    config.ipv6Routes = [...(config.ipv6Routes || []).filter((route) => route.prefix !== prefix), { prefix, exit, nextHop }];
    return { device: next, output: "" };
  }

  if (head === "ip" && cmd[1] === "dhcp" && cmd[2] === "snooping" && next.mode === "config") {
    config.dhcpSnooping = true;
    if (cmd[3] === "vlan") {
      const ids = originalArgs.slice(4).join(",").split(",").map(Number).filter((n) => Number.isFinite(n));
      config.dhcpSnoopingVlans = [...new Set([...(config.dhcpSnoopingVlans || []), ...ids])];
    }
    return { device: next, output: "" };
  }

  if (head === "no" && cmd[1] === "ip" && cmd[2] === "dhcp" && cmd[3] === "snooping" && cmd[4] === "information" && next.mode === "config") {
    config.dhcpSnoopingInfo = false;
    return { device: next, output: "" };
  }

  if (head === "ip" && cmd[1] === "arp" && cmd[2] === "inspection" && cmd[3] === "vlan" && next.mode === "config") {
    const ids = originalArgs.slice(4).join(",").split(",").map(Number).filter((n) => Number.isFinite(n));
    config.arpInspectionVlans = [...new Set([...(config.arpInspectionVlans || []), ...ids])];
    return { device: next, output: "" };
  }

  if (head === "ip" && cmd[1] === "access-list" && cmd[2] === "extended" && next.mode === "config") {
    const name = originalArgs[3];
    if (!name) return { device, output: "% Incomplete command." };
    config.acls = config.acls || {};
    config.acls[name] = config.acls[name] || [];
    return { device: { ...next, mode: "config-ext-nacl", context: name }, output: "" };
  }

  if (next.mode === "config-ext-nacl" && next.context && (head === "permit" || head === "deny")) {
    config.acls = config.acls || {};
    config.acls[next.context] = config.acls[next.context] || [];
    const protocol = originalArgs[1] || "ip";
    const hostAt = originalArgs.findIndex((token) => token.toLowerCase() === "host");
    config.acls[next.context].push({
      action: head,
      protocol,
      source: originalArgs[2] || "any",
      sourceWildcard: originalArgs[3]?.includes(".") ? originalArgs[3] : undefined,
      destination: hostAt >= 0 ? originalArgs[hostAt + 1] : originalArgs[4] || "any",
      port: cmd.includes("eq") ? originalArgs[cmd.indexOf("eq") + 1] : undefined,
    });
    return { device: next, output: "" };
  }

  if (head === "line" && next.mode === "config") {
    // line vty 0 4
    return { device: { ...next, mode: "config-line", context: originalArgs.slice(1).join(" ") }, output: "" };
  }

  if (next.mode === "config-line") {
    if (head === "login" && cmd[1] === "local") {
      config.vty = { ...(config.vty || {}), loginLocal: true };
      return { device: next, output: "" };
    }
    if (head === "transport" && cmd[1] === "input") {
      config.vty = { ...(config.vty || {}), transportInput: originalArgs.slice(2).join(" ") };
      return { device: next, output: "" };
    }
    if (head === "password") {
      config.vty = { ...(config.vty || {}), password: originalArgs[1] };
      return { device: next, output: "" };
    }
    if (head === "access-class") {
      config.vty = { ...(config.vty || {}), accessClass: originalArgs[1] };
      return { device: next, output: "" };
    }
    if (head === "exec-timeout") {
      config.vty = { ...(config.vty || {}), execTimeout: originalArgs.slice(1).join(" ") };
      return { device: next, output: "" };
    }
  }

  if (head === "access-list" && next.mode === "config") {
    const list = originalArgs[1];
    if (!list) return { device, output: "% Incomplete command." };
    config.acls = config.acls || {};
    config.acls[list] = config.acls[list] || [];
    const action = (cmd[2] === "deny" ? "deny" : "permit") as "permit" | "deny";
    // Standard: access-list 10 permit 192.168.1.0 0.0.0.255
    // Extended: access-list 100 deny tcp any host 10.0.0.5 eq 80
    if (/^\d+$/.test(list) && (Number(list) < 100 || (Number(list) >= 1300 && Number(list) <= 1999))) {
      const host = (originalArgs[3] || "").toLowerCase() === "host";
      config.acls[list].push({
        action,
        protocol: "ip",
        source: host ? originalArgs[4] || "any" : originalArgs[3] || "any",
        sourceWildcard: host ? "0.0.0.0" : originalArgs[4],
      });
    } else {
      const protocol = originalArgs[3] || "ip";
      config.acls[list].push({
        action,
        protocol,
        source: originalArgs[4] || "any",
        sourceWildcard: originalArgs[5]?.includes(".") ? originalArgs[5] : undefined,
        destination: originalArgs.includes("host")
          ? originalArgs[originalArgs.indexOf("host") + 1]
          : originalArgs[6] || "any",
        port: cmd.includes("eq") ? originalArgs[cmd.indexOf("eq") + 1] : undefined,
      });
    }
    return { device: next, output: "" };
  }

  if (head === "ip" && cmd[1] === "nat" && cmd[2] === "inside" && cmd[3] === "source" && next.mode === "config") {
    // ip nat inside source list 1 interface g0/1 overload
    const listIdx = cmd.indexOf("list");
    const ifIdx = cmd.indexOf("interface");
    const list = listIdx >= 0 ? originalArgs[listIdx + 1] : "";
    const ifaceName = ifIdx >= 0 ? expandInterface(originalArgs[ifIdx + 1] || "") : "";
    config.nat = {
      insideSource: { list, interface: ifaceName, overload: cmd.includes("overload") },
    };
    return { device: next, output: "" };
  }

  if (head === "ip" && cmd[1] === "dhcp" && cmd[2] === "excluded-address" && next.mode === "config") {
    config.dhcp = config.dhcp || { excluded: [], pools: {} };
    const range = originalArgs.slice(3).join(" ");
    if (!config.dhcp.excluded.includes(range)) config.dhcp.excluded.push(range);
    return { device: next, output: "" };
  }

  if (head === "ip" && cmd[1] === "dhcp" && cmd[2] === "pool" && next.mode === "config") {
    const pool = originalArgs[3];
    if (!pool) return { device, output: "% Incomplete command." };
    config.dhcp = config.dhcp || { excluded: [], pools: {} };
    config.dhcp.pools[pool] = config.dhcp.pools[pool] || { network: "", mask: "" };
    return { device: { ...next, mode: "config-dhcp", context: pool }, output: "" };
  }

  if (next.mode === "config-dhcp" && next.context) {
    config.dhcp = config.dhcp || { excluded: [], pools: {} };
    const pool = config.dhcp.pools[next.context] || { network: "", mask: "" };
    if (head === "network") {
      pool.network = originalArgs[1] || "";
      pool.mask = originalArgs[2] || "";
      config.dhcp.pools[next.context] = pool;
      return { device: next, output: "" };
    }
    if (head === "default-router") {
      pool.defaultRouter = originalArgs[1];
      config.dhcp.pools[next.context] = pool;
      return { device: next, output: "" };
    }
    if (head === "dns-server") {
      pool.dnsServer = originalArgs[1];
      config.dhcp.pools[next.context] = pool;
      return { device: next, output: "" };
    }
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
    if (cmd[1] === "ip" && cmd[2] === "ssh") {
      return {
        device: next,
        output: `SSH Enabled - version ${config.sshVersion ? `${config.sshVersion}.0` : "1.99"}\nAuthentication timeout: 120 secs; Authentication retries: 3`,
      };
    }
    if (cmd[1] === "ssh") {
      return { device: next, output: config.sshVersion ? `%No SSH server connections running.` : "%SSH has not been enabled" };
    }
    if (cmd[1] === "access-lists") {
      return { device: next, output: renderRunningConfig(config).split("\n").filter((row) => /access-list|permit|deny/.test(row)).join("\n") || "No access lists" };
    }
    if (cmd[1] === "ip" && cmd[2] === "interface" && cmd[3] && cmd[3] !== "brief") {
      const name = expandInterface(originalArgs[3] || "");
      const iface = config.interfaces[name];
      const inbound = iface?.accessGroupIn ? `Inbound access list is ${iface.accessGroupIn}` : "Inbound access list is not set";
      return { device: next, output: `${name} is ${iface?.shutdown ? "administratively down" : "up"}\n  ${inbound}` };
    }
    if (cmd[1] === "port-security") {
      const name = cmd[2] === "interface" ? expandInterface(originalArgs[3] || "") : "";
      const iface = name ? config.interfaces[name] : undefined;
      if (!iface?.portSecurity) return { device: next, output: "Port Security: Disabled" };
      return {
        device: next,
        output: `Port Security: Enabled\nMaximum MAC Addresses: ${iface.portSecurityMax ?? 1}\nViolation Mode: ${iface.portSecurityViolation ?? "shutdown"}\nSticky: ${iface.portSecuritySticky ? "Enabled" : "Disabled"}`,
      };
    }
    if (cmd[1] === "ip" && cmd[2] === "dhcp" && cmd[3] === "snooping") {
      return {
        device: next,
        output: `Switch DHCP snooping is ${config.dhcpSnooping ? "enabled" : "disabled"}\nDHCP snooping is configured on following VLANs: ${(config.dhcpSnoopingVlans || []).join(",") || "none"}\nInsertion of option 82 is ${config.dhcpSnoopingInfo === false ? "disabled" : "enabled"}`,
      };
    }
    if (cmd[1] === "ip" && cmd[2] === "arp" && cmd[3] === "inspection") {
      return { device: next, output: `ARP inspection VLANs: ${(config.arpInspectionVlans || []).join(",") || "none"}` };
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
