import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  title: { ko: "스위치 토폴로지", en: "Switch topology" },
  subtitle: {
    ko: "SW1↔SW2는 Port-Channel. Gi0/24는 PC 가장자리.",
    en: "SW1↔SW2 is a Port-Channel. Gi0/24 is the PC edge.",
  },
  nodes: [
    { id: "sw1", label: "SW1", role: "Local", kind: "switch", x: 28, y: 32, tone: "ok" },
    { id: "sw2", label: "SW2", role: "Neighbor", kind: "switch", x: 72, y: 32, tone: "ok" },
    { id: "pc", label: "PC", role: "Access", kind: "pc", x: 28, y: 58, tone: "mute" },
    { id: "r1", label: "R1", role: "CDP/LLDP", kind: "router", x: 72, y: 58, tone: "mute" },
  ],
  links: [
    { from: "sw1", to: "sw2", label: "Po1 ×2", tone: "ok" },
    { from: "sw1", to: "pc", label: "g0/24", tone: "mute" },
    { from: "sw1", to: "r1", label: "g0/3", tone: "mute" },
  ],
  chips: [
    { label: "Po1", value: "LACP" },
    { label: "CDP", value: "On" },
  ],
};

export const day7SwitchLab: CliLabSpec = {
  id: "day7-switch",
  prompt: "SW1#",
  title: {
    ko: "7일차 코드랩 — 묶음과 명함이 움직이는 모습",
    en: "Day 7 Code Lab — watch the bundle and badges move",
  },
  intro: {
    ko: "EtherChannel·CDP·LLDP 명령을 치면 프레임이 묶음 다리와 명함 경로로 애니메이션된다.",
    en: "EtherChannel, CDP, and LLDP commands animate frames on the bundle and badge paths.",
  },
  starter: [
    "show etherchannel summary",
    "show interfaces port-channel 1",
    "show cdp neighbors",
    "show cdp neighbors detail",
    "show lldp neighbors",
  ],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input. 시작 버튼만 연습한다.",
    en: "% Invalid input. Practice the starter buttons.",
  },
  commands: [
    {
      match: "show etherchannel summary",
      output: {
        ko: `Group  Port-channel  Protocol    Ports
1      Po1(SU)         LACP      Gi0/1(P) Gi0/2(P)`,
        en: `Group  Port-channel  Protocol    Ports
1      Po1(SU)         LACP      Gi0/1(P) Gi0/2(P)`,
      },
      visual: {
        title: { ko: "Port-Channel 묶임", en: "Port-Channel bundled" },
        subtitle: { ko: "두 가닥이 논리 다리 하나로. STP는 Block하지 않는다.", en: "Two strands act as one logical bridge. STP will not block them." },
        nodes: [
          { id: "sw1", label: "SW1", role: "Po1 SU", kind: "switch", x: 28, y: 35, tone: "active" },
          { id: "sw2", label: "SW2", role: "Po1 SU", kind: "switch", x: 72, y: 35, tone: "active" },
        ],
        links: [
          { from: "sw1", to: "sw2", label: "Gi0/1 P", tone: "ok" },
          { from: "sw1", to: "sw2", label: "Gi0/2 P", tone: "ok" },
        ],
        packets: [
          { from: "sw1", to: "sw2", label: "hash", style: "unicast" },
          { from: "sw2", to: "sw1", label: "hash", style: "unicast", delayMs: 300 },
        ],
        chips: [
          { label: "Po1", value: "SU" },
          { label: "Members", value: "P / P" },
        ],
      },
    },
    {
      match: /^show interfaces? port-channel 1$/i,
      aliases: ["show interfaces port-channel 1"],
      output: {
        ko: `Port-channel1 is up, line protocol is up
  BW 2000000 Kbit/sec
  Members: Gi0/1 Gi0/2`,
        en: `Port-channel1 is up, line protocol is up
  BW 2000000 Kbit/sec
  Members: Gi0/1 Gi0/2`,
      },
      visual: {
        title: { ko: "대역폭 합쳐짐", en: "Bandwidth added" },
        subtitle: { ko: "1G×2 ≈ 2G. 트럭이 넓은 다리로 달린다.", en: "1G×2 ≈ 2G. Traffic rides the wide bridge." },
        nodes: [
          { id: "sw1", label: "SW1", role: "src", kind: "switch", x: 24, y: 36, tone: "ok" },
          { id: "sw2", label: "SW2", role: "dst", kind: "switch", x: 76, y: 36, tone: "ok" },
        ],
        links: [{ from: "sw1", to: "sw2", label: "Po1 2G", tone: "ok" }],
        packets: [
          { from: "sw1", to: "sw2", label: "flow1", style: "unicast" },
          { from: "sw1", to: "sw2", label: "flow2", style: "unicast", delayMs: 250 },
        ],
        chips: [
          { label: "BW", value: "2 Gbps" },
          { label: "State", value: "up/up" },
        ],
      },
    },
    {
      match: "show cdp neighbors",
      output: {
        ko: `Device ID   Local Intrfce   Holdtme  Capability  Platform
SW2         Gig 0/1         158      S I         C2960
R1          Gig 0/3         142      R S         ISR4331`,
        en: `Device ID   Local Intrfce   Holdtme  Capability  Platform
SW2         Gig 0/1         158      S I         C2960
R1          Gig 0/3         142      R S         ISR4331`,
      },
      visual: {
        title: { ko: "CDP 명함 교환", en: "CDP badge swap" },
        subtitle: { ko: "60초마다 명함. Hold 180초.", en: "Badges every 60s. Hold 180s." },
        nodes: [
          { id: "sw1", label: "SW1", role: "Local", kind: "switch", x: 28, y: 30, tone: "active" },
          { id: "sw2", label: "SW2", role: "S", kind: "switch", x: 72, y: 18, tone: "ok" },
          { id: "r1", label: "R1", role: "R", kind: "router", x: 72, y: 50, tone: "ok" },
        ],
        links: [
          { from: "sw1", to: "sw2", label: "CDP", tone: "ok" },
          { from: "sw1", to: "r1", label: "CDP", tone: "ok" },
        ],
        packets: [
          { from: "sw1", to: "sw2", label: "hello", style: "control" },
          { from: "sw2", to: "sw1", label: "hello", style: "control", delayMs: 300 },
          { from: "sw1", to: "r1", label: "hello", style: "control", delayMs: 450 },
        ],
        chips: [
          { label: "Hello", value: "60s" },
          { label: "Hold", value: "180s" },
        ],
      },
    },
    {
      match: "show cdp neighbors detail",
      output: {
        ko: `Device ID: SW2
IP address: 192.168.1.2
Platform: cisco WS-C2960
Version: 15.2`,
        en: `Device ID: SW2
IP address: 192.168.1.2
Platform: cisco WS-C2960
Version: 15.2`,
      },
      visual: {
        title: { ko: "detail = IP·IOS", en: "detail = IP & IOS" },
        subtitle: { ko: "요약에 없던 주소와 버전이 열린다.", en: "Address and version appear beyond the short list." },
        nodes: [
          { id: "sw1", label: "SW1", role: "asks", kind: "switch", x: 28, y: 36, tone: "ok" },
          { id: "sw2", label: "SW2", role: "192.168.1.2", kind: "switch", x: 72, y: 36, tone: "active" },
        ],
        links: [{ from: "sw1", to: "sw2", label: "detail", tone: "ok" }],
        packets: [{ from: "sw2", to: "sw1", label: "IP+IOS", style: "control" }],
        chips: [
          { label: "IP", value: "192.168.1.2" },
          { label: "IOS", value: "15.2" },
        ],
      },
    },
    {
      match: "show lldp neighbors",
      output: {
        ko: `Device ID    Local Intf  Hold-time  Capability  Port ID
SW2          Gi0/1       120        B           Gi0/1
ap-branch    Gi0/4       120        W           eth0`,
        en: `Device ID    Local Intf  Hold-time  Capability  Port ID
SW2          Gi0/1       120        B           Gi0/1
ap-branch    Gi0/4       120        W           eth0`,
      },
      visual: {
        title: { ko: "LLDP 멀티벤더", en: "LLDP multi-vendor" },
        subtitle: { ko: "Hello 30 / Hold 120. 타사 AP도 보인다.", en: "Hello 30 / Hold 120. Non-Cisco APs appear too." },
        nodes: [
          { id: "sw1", label: "SW1", role: "Local", kind: "switch", x: 28, y: 32, tone: "ok" },
          { id: "sw2", label: "SW2", role: "B", kind: "switch", x: 72, y: 18, tone: "ok" },
          { id: "ap", label: "AP", role: "W", kind: "ap", x: 72, y: 52, tone: "active" },
        ],
        links: [
          { from: "sw1", to: "sw2", label: "LLDP", tone: "ok" },
          { from: "sw1", to: "ap", label: "LLDP", tone: "ok" },
        ],
        packets: [
          { from: "ap", to: "sw1", label: "TLV", style: "control" },
          { from: "sw2", to: "sw1", label: "TLV", style: "control", delayMs: 280 },
        ],
        chips: [
          { label: "Hello", value: "30s" },
          { label: "Hold", value: "120s" },
        ],
      },
    },
  ],
};
