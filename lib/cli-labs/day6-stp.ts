import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  title: { ko: "STP 트리", en: "STP tree" },
  subtitle: {
    ko: "SW1이 Root. SW2–SW3 여분은 Blocked/Alternate.",
    en: "SW1 is Root. The SW2–SW3 spare is Blocked/Alternate.",
  },
  nodes: [
    { id: "sw1", label: "SW1", role: "Root", kind: "switch", x: 50, y: 14, tone: "ok" },
    { id: "sw2", label: "SW2", role: "Non-Root", kind: "switch", x: 22, y: 48, tone: "ok" },
    { id: "sw3", label: "SW3", role: "Non-Root", kind: "switch", x: 78, y: 48, tone: "ok" },
  ],
  links: [
    { from: "sw1", to: "sw2", label: "FWD", tone: "ok" },
    { from: "sw1", to: "sw3", label: "FWD", tone: "ok" },
    { from: "sw2", to: "sw3", label: "BLK", tone: "blocked" },
  ],
  chips: [
    { label: "Mode", value: "rapid-pvst" },
    { label: "VLAN", value: "10" },
  ],
};

export const day6StpLab: CliLabSpec = {
  id: "day6-stp",
  prompt: "SW1#",
  title: {
    ko: "STP 코드랩 — Root와 Block을 눈으로 확인",
    en: "STP Code Lab — see Root and Block",
  },
  intro: {
    ko: "show 명령을 치면 BPDU·포워딩 경로가 애니메이션으로 움직인다.",
    en: "show commands animate BPDUs and the forwarding path.",
  },
  starter: ["show spanning-tree", "show spanning-tree vlan 10", "show spanning-tree summary"],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input. 시작 버튼의 명령만 연습한다.",
    en: "% Invalid input. Practice the starter buttons.",
  },
  commands: [
    {
      match: "show spanning-tree",
      output: {
        ko: `VLAN0010
  Spanning tree enabled protocol rstp
  Root ID    Priority    24586
             Address     aaaa.1111.1111
             This bridge is the root
Interface   Role Sts Cost
Gi0/1       Desg FWD 4
Gi0/2       Desg FWD 4`,
        en: `VLAN0010
  Spanning tree enabled protocol rstp
  Root ID    Priority    24586
             Address     aaaa.1111.1111
             This bridge is the root
Interface   Role Sts Cost
Gi0/1       Desg FWD 4
Gi0/2       Desg FWD 4`,
      },
      visual: {
        title: { ko: "This bridge is the root", en: "This bridge is the root" },
        subtitle: { ko: "BPDU가 Root에서 퍼지고, 여분 길은 X로 막힌다.", en: "BPDUs fan out from Root; the spare link stays marked X." },
        nodes: [
          { id: "sw1", label: "SW1", role: "Root / Desg", kind: "switch", x: 50, y: 14, tone: "active" },
          { id: "sw2", label: "SW2", role: "RP↑", kind: "switch", x: 22, y: 48, tone: "ok" },
          { id: "sw3", label: "SW3", role: "RP↑ Altn→", kind: "switch", x: 78, y: 48, tone: "warn" },
        ],
        links: [
          { from: "sw1", to: "sw2", label: "Desg FWD", tone: "ok" },
          { from: "sw1", to: "sw3", label: "Desg FWD", tone: "ok" },
          { from: "sw2", to: "sw3", label: "BLK / Altn", tone: "blocked" },
        ],
        packets: [
          { from: "sw1", to: "sw2", label: "BPDU", style: "control" },
          { from: "sw1", to: "sw3", label: "BPDU", style: "control", delayMs: 200 },
          { from: "sw2", to: "sw3", label: "blocked", style: "blocked", delayMs: 700 },
        ],
        chips: [
          { label: "Priority", value: "24576+10" },
          { label: "Gi0/1-2", value: "Desg FWD" },
        ],
      },
    },
    {
      match: "show spanning-tree vlan 10",
      output: {
        ko: `VLAN0010  Root bridge = this switch
Hello 2  Max Age 20  Forward Delay 15`,
        en: `VLAN0010  Root bridge = this switch
Hello 2  Max Age 20  Forward Delay 15`,
      },
      visual: {
        ...idle,
        title: { ko: "VLAN 10 타이머", en: "VLAN 10 timers" },
        subtitle: { ko: "Hello 2초마다 BPDU가 흐른다.", en: "BPDUs flow every Hello 2 seconds." },
        packets: [
          { from: "sw1", to: "sw2", label: "Hello", style: "control" },
          { from: "sw1", to: "sw3", label: "Hello", style: "control", delayMs: 250 },
        ],
        chips: [
          { label: "Hello", value: "2s" },
          { label: "Max Age", value: "20s" },
          { label: "FD", value: "15s" },
        ],
      },
    },
    {
      match: "show spanning-tree summary",
      output: {
        ko: `Switch is in rapid-pvst mode
Portfast Default             is enabled
PortFast BPDU Guard Default  is enabled`,
        en: `Switch is in rapid-pvst mode
Portfast Default             is enabled
PortFast BPDU Guard Default  is enabled`,
      },
      visual: {
        title: { ko: "Access Guard 콤보", en: "Access Guard combo" },
        subtitle: { ko: "PC Access는 즉시 FWD. Trunk에는 PortFast를 켜지 않는다.", en: "PC access goes FWD at once. Never PortFast on trunks." },
        nodes: [
          { id: "sw1", label: "SW1", role: "rapid-pvst", kind: "switch", x: 50, y: 28, tone: "ok" },
          { id: "pc", label: "PC", role: "PortFast", kind: "pc", x: 22, y: 55, tone: "active" },
          { id: "sw2", label: "SW2", role: "Trunk", kind: "switch", x: 78, y: 55, tone: "mute" },
        ],
        links: [
          { from: "sw1", to: "pc", label: "Access PF", tone: "ok" },
          { from: "sw1", to: "sw2", label: "Trunk no-PF", tone: "mute" },
        ],
        packets: [{ from: "pc", to: "sw1", label: "instant FWD", style: "unicast" }],
        chips: [
          { label: "Mode", value: "rapid-pvst" },
          { label: "BPDU Guard", value: "default" },
        ],
      },
    },
  ],
};
