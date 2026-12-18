import { describe, expect, it } from "vitest";
import { commandMatches } from "@/lib/engine/commandMatch";
import { helpFor, parseCommand, tabComplete } from "@/lib/engine/iosParser";
import { createDeviceRuntime, execLine, promptFor } from "@/lib/engine/iosStateMachine";
import { gradeLab } from "@/lib/engine/grader";
import { emptyConfig, type LabScenario } from "@/lib/engine/types";
import { examEtherchannel, examLabs, examVlanTrunk } from "@/lib/data/examLabs";

describe("iosParser", () => {
  it("expands conf t", () => {
    const r = parseCommand("conf t", "priv");
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.expanded).toEqual(["configure", "terminal"]);
  });

  it("expands sh ip int br", () => {
    const r = parseCommand("sh ip int br", "priv");
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.expanded).toEqual(["show", "ip", "interface", "brief"]);
  });

  it("expands int g0/1", () => {
    const r = parseCommand("int g0/1", "config");
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.expanded).toEqual(["interface", "GigabitEthernet0/1"]);
  });

  it("tab-completes configure", () => {
    const r = tabComplete("conf", "priv");
    expect(r.completed).toBe("configure");
  });

  it("lists help for show ?", () => {
    const text = helpFor("show ", "priv");
    expect(text).toMatch(/running-config/);
  });
});

describe("iosStateMachine", () => {
  it("walks modes and configures vlan + access port", () => {
    let d = createDeviceRuntime("SW1", "switch", emptyConfig("SW1", "switch"));
    expect(promptFor(d)).toBe("SW1>");
    d = execLine(d, "en").device;
    expect(promptFor(d)).toBe("SW1#");
    d = execLine(d, "conf t").device;
    d = execLine(d, "vlan 10").device;
    d = execLine(d, "name Sales").device;
    d = execLine(d, "exit").device;
    d = execLine(d, "int g0/1").device;
    d = execLine(d, "sw m a").device;
    d = execLine(d, "sw a v 10").device;
    d = execLine(d, "no sh").device;
    d = execLine(d, "end").device;
    expect(d.running.vlans[10].name).toBe("Sales");
    expect(d.running.interfaces["GigabitEthernet0/1"].accessVlan).toBe(10);
    expect(d.running.interfaces["GigabitEthernet0/1"].shutdown).toBe(false);
    const show = execLine(d, "sh vlan br");
    expect(show.output).toMatch(/Sales/);
  });

  it("saves with wr", () => {
    let d = createDeviceRuntime("R1", "router", emptyConfig("R1", "router"));
    d = execLine(d, "en").device;
    d = execLine(d, "conf t").device;
    d = execLine(d, "hostname EDGE").device;
    d = execLine(d, "end").device;
    expect(d.startup.hostname).toBe("R1");
    d = execLine(d, "wr").device;
    expect(d.startup.hostname).toBe("EDGE");
  });
});

describe("exam commands", () => {
  it("configures RoaS subinterface and PAT", () => {
    let d = createDeviceRuntime("R1", "router", emptyConfig("R1", "router"));
    d = execLine(d, "en").device;
    d = execLine(d, "conf t").device;
    d = execLine(d, "int g0/0.10").device;
    d = execLine(d, "encapsulation dot1Q 10").device;
    d = execLine(d, "ip address 192.168.10.1 255.255.255.0").device;
    d = execLine(d, "no sh").device;
    d = execLine(d, "exit").device;
    d = execLine(d, "int g0/1").device;
    d = execLine(d, "ip nat outside").device;
    d = execLine(d, "exit").device;
    d = execLine(d, "access-list 1 permit 192.168.1.0 0.0.0.255").device;
    d = execLine(d, "ip nat inside source list 1 interface g0/1 overload").device;
    expect(d.running.interfaces["GigabitEthernet0/0.10"].encapsulationVlan).toBe(10);
    expect(d.running.nat?.insideSource?.overload).toBe(true);
  });
});

describe("grader", () => {
  it("scores vlan task and flags missing save", () => {
    const scenario: LabScenario = {
      id: "t",
      title: "t",
      description: "",
      devices: [],
      links: [],
      requireSave: true,
      tasks: [{ id: 1, description: "VLAN 10 Sales", deviceId: "SW1", assertionPath: "vlans.10.name === 'Sales'" }],
    };
    let d = createDeviceRuntime("SW1", "switch", emptyConfig("SW1", "switch"));
    d = execLine(d, "en").device;
    d = execLine(d, "conf t").device;
    d = execLine(d, "vlan 10").device;
    d = execLine(d, "name Sales").device;
    d = execLine(d, "end").device;
    const graded = gradeLab(scenario, { SW1: d });
    expect(graded.results[0].pass).toBe(true);
    expect(graded.saveWarning).toBeTruthy();
  });
});

describe("exam lab guided walkthroughs", () => {
  it("completes VLAN & Trunking walkthrough and passes grade", () => {
    const devices: Record<string, ReturnType<typeof createDeviceRuntime>> = {};
    for (const device of examVlanTrunk.devices) {
      devices[device.id] = createDeviceRuntime(
        device.id,
        device.type,
        structuredClone(device.initialConfig),
      );
    }
    const steps = examVlanTrunk.tasks.flatMap((task) => task.walkthrough || []);
    expect(steps.length).toBeGreaterThan(5);
    for (const step of steps) {
      const device = devices[step.deviceId];
      expect(device).toBeTruthy();
      expect(commandMatches(step.command, step.command, device.mode)).toBe(true);
      // abbreviations should also match
      if (step.command === "configure terminal") {
        expect(commandMatches("conf t", step.command, device.mode)).toBe(true);
      }
      if (step.command === "enable") {
        expect(commandMatches("en", step.command, device.mode)).toBe(true);
      }
      devices[step.deviceId] = execLine(device, step.command).device;
    }
    const graded = gradeLab(examVlanTrunk, devices);
    expect(graded.results.every((r) => r.pass)).toBe(true);
    expect(graded.saveWarning).toBeUndefined();
  });

  it("completes EtherChannel walkthrough steps without parser errors", () => {
    const devices: Record<string, ReturnType<typeof createDeviceRuntime>> = {};
    for (const device of examEtherchannel.devices) {
      devices[device.id] = createDeviceRuntime(
        device.id,
        device.type,
        structuredClone(device.initialConfig),
      );
    }
    const steps = examEtherchannel.tasks.flatMap((task) => task.walkthrough || []);
    for (const step of steps) {
      const before = devices[step.deviceId];
      const result = execLine(before, step.command);
      expect(result.output).not.toMatch(/% Invalid|Incomplete command/i);
      devices[step.deviceId] = result.device;
    }
    const graded = gradeLab(examEtherchannel, devices);
    expect(graded.results.every((r) => r.pass)).toBe(true);
  });

  it.each(examLabs.map((lab) => [lab.id, lab] as const))(
    "guided walkthrough grades pass for %s",
    (_id, lab) => {
      const devices: Record<string, ReturnType<typeof createDeviceRuntime>> = {};
      for (const device of lab.devices) {
        devices[device.id] = createDeviceRuntime(
          device.id,
          device.type,
          structuredClone(device.initialConfig),
        );
      }
      const steps = lab.tasks.flatMap((task) => task.walkthrough || []);
      expect(steps.length).toBeGreaterThan(0);
      for (const step of steps) {
        const before = devices[step.deviceId];
        expect(before, `missing device ${step.deviceId}`).toBeTruthy();
        const result = execLine(before, step.command);
        expect(result.output, `${lab.id}: ${step.command}`).not.toMatch(
          /% Invalid|Incomplete command|Ambiguous command/i,
        );
        devices[step.deviceId] = result.device;
      }
      const graded = gradeLab(lab, devices);
      const failed = graded.results.filter((r) => !r.pass);
      expect(failed, JSON.stringify(failed)).toEqual([]);
      if (lab.requireSave) expect(graded.saveWarning).toBeUndefined();
    },
  );
});
