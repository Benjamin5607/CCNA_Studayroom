import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  kind: "switch",
  title: { ko: "STP 트리", en: "STP tree" },
  subtitle: {
    ko: "Root는 SW1. SW3의 여분 포트는 Alternate.",
    en: "SW1 is Root. SW3 keeps an Alternate on the spare link.",
  },
  nodes: [
    { id: "sw1", label: "SW1", role: "Root", tone: "ok" },
    { id: "sw2", label: "SW2", role: "Non-Root", tone: "ok" },
    { id: "sw3", label: "SW3", role: "Non-Root", tone: "ok" },
  ],
  links: [
    { from: "sw1", to: "sw2", label: "FWD", tone: "ok" },
    { from: "sw1", to: "sw3", label: "FWD", tone: "ok" },
    { from: "sw2", to: "sw3", label: "BLK / Altn", tone: "warn" },
  ],
  chips: [
    { label: "Mode", value: "rapid-pvst" },
    { label: "Root", value: "SW1" },
    { label: "VLAN", value: "10" },
  ],
};

export const day6StpLab: CliLabSpec = {
  id: "day6-stp",
  prompt: "SW1#",
  title: {
    ko: "STP 코드랩 — Root와 역할을 눈으로 확인",
    en: "STP Code Lab — see Root and roles",
  },
  intro: {
    ko: "show spanning-tree 계열을 실행하면 트리 그림과 출력이 같이 바뀐다.",
    en: "Run show spanning-tree commands to refresh the tree diagram and the output.",
  },
  starter: [
    "show spanning-tree",
    "show spanning-tree vlan 10",
    "show spanning-tree summary",
  ],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input detected. 오늘은 시작 버튼의 명령만 연습한다.",
    en: "% Invalid input detected. Practice the starter buttons for today.",
  },
  commands: [
    {
      match: "show spanning-tree",
      hint: { ko: "Root·역할·상태", en: "Root, roles, states" },
      output: {
        ko: `VLAN0010
  Spanning tree enabled protocol rstp
  Root ID    Priority    24586
             Address     aaaa.1111.1111
             This bridge is the root
  Bridge ID  Priority    24586  (priority 24576 sys-id-ext 10)
             Address     aaaa.1111.1111

Interface           Role Sts Cost      Prio.Nbr Type
------------------- ---- --- --------- -------- --------------------------------
Gi0/1               Desg FWD 4         128.1    P2p
Gi0/2               Desg FWD 4         128.2    P2p`,
        en: `VLAN0010
  Spanning tree enabled protocol rstp
  Root ID    Priority    24586
             Address     aaaa.1111.1111
             This bridge is the root
  Bridge ID  Priority    24586  (priority 24576 sys-id-ext 10)
             Address     aaaa.1111.1111

Interface           Role Sts Cost      Prio.Nbr Type
------------------- ---- --- --------- -------- --------------------------------
Gi0/1               Desg FWD 4         128.1    P2p
Gi0/2               Desg FWD 4         128.2    P2p`,
      },
      visual: {
        ...idle,
        title: { ko: "This bridge is the root", en: "This bridge is the root" },
        subtitle: { ko: "SW1의 모든 포트는 Desg FWD.", en: "Every SW1 port is Desg FWD." },
        chips: [
          { label: "Priority", value: "24576+10" },
          { label: "Gi0/1", value: "Desg FWD" },
          { label: "Gi0/2", value: "Desg FWD" },
        ],
      },
    },
    {
      match: "show spanning-tree vlan 10",
      hint: { ko: "VLAN 10만", en: "VLAN 10 only" },
      output: {
        ko: `VLAN0010
  Root ID    Priority    24586
             Address     aaaa.1111.1111
             This bridge is the root
  Hello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec

Interface           Role Sts Cost
Gi0/1               Desg FWD 4
Gi0/2               Desg FWD 4`,
        en: `VLAN0010
  Root ID    Priority    24586
             Address     aaaa.1111.1111
             This bridge is the root
  Hello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec

Interface           Role Sts Cost
Gi0/1               Desg FWD 4
Gi0/2               Desg FWD 4`,
      },
      visual: {
        ...idle,
        title: { ko: "VLAN 10 트리", en: "VLAN 10 tree" },
        subtitle: { ko: "Hello 2 / Max Age 20 / Forward Delay 15.", en: "Hello 2 / Max Age 20 / Forward Delay 15." },
        chips: [
          { label: "Hello", value: "2s" },
          { label: "Max Age", value: "20s" },
          { label: "FD", value: "15s" },
        ],
      },
    },
    {
      match: "show spanning-tree summary",
      hint: { ko: "모드와 PortFast 기본", en: "Mode and PortFast defaults" },
      output: {
        ko: `Switch is in rapid-pvst mode
Root bridge for: VLAN0010
Extended system ID           is enabled
Portfast Default             is enabled
PortFast BPDU Guard Default  is enabled
Portfast BPDU Filter Default is disabled
Loopguard Default            is disabled
EtherChannel misconfig guard is enabled
UplinkFast                   is disabled
BackboneFast                 is disabled`,
        en: `Switch is in rapid-pvst mode
Root bridge for: VLAN0010
Extended system ID           is enabled
Portfast Default             is enabled
PortFast BPDU Guard Default  is enabled
Portfast BPDU Filter Default is disabled
Loopguard Default            is disabled
EtherChannel misconfig guard is enabled
UplinkFast                   is disabled
BackboneFast                 is disabled`,
      },
      visual: {
        ...idle,
        title: { ko: "rapid-pvst + Access Guard", en: "rapid-pvst + Access Guard" },
        subtitle: {
          ko: "PortFast Default와 BPDU Guard Default가 켜져 있다. Trunk에는 쓰지 않는다.",
          en: "PortFast Default and BPDU Guard Default are on. Never on trunks.",
        },
        chips: [
          { label: "Mode", value: "rapid-pvst" },
          { label: "PortFast", value: "default" },
          { label: "BPDU Guard", value: "default" },
        ],
      },
    },
  ],
};
