import { emptyConfig, type LabScenario } from "@/lib/engine/types";

function switchBase(hostname: string) {
  const c = emptyConfig(hostname, "switch");
  c.hostname = hostname;
  return c;
}

function routerBase(hostname: string) {
  const c = emptyConfig(hostname, "router");
  c.hostname = hostname;
  return c;
}

/** SPEC sample 1 — VLAN / Trunk */
export const labVlanTrunk: LabScenario = {
  id: "vlan-trunk-basics",
  title: "VLAN & Trunk Basics",
  description: "Create VLAN 10 Sales, put Gi0/1 in access VLAN 10, trunk Gi0/2, then save.",
  day: 5,
  requireSave: true,
  devices: [
    {
      id: "SW1",
      type: "switch",
      position: { x: 80, y: 120 },
      initialConfig: switchBase("SW1"),
    },
    {
      id: "SW2",
      type: "switch",
      position: { x: 360, y: 120 },
      initialConfig: switchBase("SW2"),
    },
  ],
  links: [{ source: "SW1", sourceInt: "GigabitEthernet0/2", target: "SW2", targetInt: "GigabitEthernet0/2" }],
  tasks: [
    { id: 1, description: "SW1: VLAN 10 named Sales", deviceId: "SW1", assertionPath: "vlans.10.name === 'Sales'" },
    {
      id: 2,
      description: "SW1 Gi0/1 access VLAN 10",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.accessVlan === 10",
    },
    {
      id: 3,
      description: "SW1 Gi0/2 trunk",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/2.mode === 'trunk'",
    },
  ],
};

/** SPEC sample 2 — Static route + OSPF seed */
export const labOspfStatic: LabScenario = {
  id: "ospf-static-seed",
  title: "Static Route & OSPF Seed",
  description: "On R1 set Gi0/0 10.0.0.1/24 up, add default static, enable OSPF 1 with router-id.",
  day: 3,
  requireSave: true,
  devices: [
    {
      id: "R1",
      type: "router",
      position: { x: 120, y: 140 },
      initialConfig: routerBase("R1"),
    },
    {
      id: "R2",
      type: "router",
      position: { x: 380, y: 140 },
      initialConfig: routerBase("R2"),
    },
  ],
  links: [{ source: "R1", sourceInt: "GigabitEthernet0/0", target: "R2", targetInt: "GigabitEthernet0/0" }],
  tasks: [
    {
      id: 1,
      description: "R1 Gi0/0 10.0.0.1 255.255.255.0",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.ip === '10.0.0.1'",
    },
    {
      id: 2,
      description: "R1 Gi0/0 no shutdown",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.shutdown === false",
    },
    {
      id: 3,
      description: "Default static via 10.0.0.2",
      deviceId: "R1",
      assertionPath: "staticRoutes.0.nextHop === '10.0.0.2'",
    },
    {
      id: 4,
      description: "OSPF process 1 router-id 1.1.1.1",
      deviceId: "R1",
      assertionPath: "ospf.routerId === '1.1.1.1'",
    },
  ],
};

/** Day 6 — STP hostname + access port ready */
export const labDay6Stp: LabScenario = {
  id: "day6-stp-ready",
  title: "Day 6 — Switch Identity",
  description: "Rename SW1 to ROOT, bring Gi0/1 up. (STP knobs are visual in chapter; CLI focus here is identity + port up.)",
  day: 6,
  requireSave: false,
  devices: [
    { id: "SW1", type: "switch", position: { x: 200, y: 100 }, initialConfig: switchBase("SW1") },
    { id: "SW2", type: "switch", position: { x: 200, y: 260 }, initialConfig: switchBase("SW2") },
  ],
  links: [{ source: "SW1", sourceInt: "GigabitEthernet0/1", target: "SW2", targetInt: "GigabitEthernet0/1" }],
  tasks: [
    { id: 1, description: "Hostname ROOT", deviceId: "SW1", assertionPath: "hostname === 'ROOT'" },
    {
      id: 2,
      description: "Gi0/1 up",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.shutdown === false",
    },
  ],
};

/** Day 7 — EtherChannel */
export const labDay7Etherchannel: LabScenario = {
  id: "day7-etherchannel",
  title: "Day 7 — EtherChannel LACP",
  description: "Bundle Gi0/1 and Gi0/2 into channel-group 1 mode active on SW1.",
  day: 7,
  requireSave: true,
  devices: [
    { id: "SW1", type: "switch", position: { x: 100, y: 140 }, initialConfig: switchBase("SW1") },
    { id: "SW2", type: "switch", position: { x: 360, y: 140 }, initialConfig: switchBase("SW2") },
  ],
  links: [
    { source: "SW1", sourceInt: "GigabitEthernet0/1", target: "SW2", targetInt: "GigabitEthernet0/1" },
    { source: "SW1", sourceInt: "GigabitEthernet0/2", target: "SW2", targetInt: "GigabitEthernet0/2" },
  ],
  tasks: [
    {
      id: 1,
      description: "Gi0/1 channel-group 1 active",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.channelGroup.mode === 'active'",
    },
    {
      id: 2,
      description: "Gi0/2 channel-group 1 active",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/2.channelGroup.id === 1",
    },
  ],
};

/** Day 2 — basic switch hostname + interface */
export const labDay2Switch: LabScenario = {
  id: "day2-switch-basics",
  title: "Day 2 — Switch First Commands",
  description: "Enter privileged mode, set hostname EDGE-SW, no shut Gi0/1.",
  day: 2,
  requireSave: false,
  devices: [{ id: "SW1", type: "switch", position: { x: 220, y: 140 }, initialConfig: switchBase("SW1") }],
  links: [],
  tasks: [
    { id: 1, description: "Hostname EDGE-SW", deviceId: "SW1", assertionPath: "hostname === 'EDGE-SW'" },
    {
      id: 2,
      description: "Gi0/1 up",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.shutdown === false",
    },
  ],
};

export const sampleLabs: LabScenario[] = [
  labDay2Switch,
  labVlanTrunk,
  labOspfStatic,
  labDay6Stp,
  labDay7Etherchannel,
];

export function labById(id: string): LabScenario | undefined {
  return sampleLabs.find((lab) => lab.id === id);
}
