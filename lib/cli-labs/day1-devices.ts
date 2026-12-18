import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const baseNodes = [
  { id: "pc1", label: "PC1", role: "End", kind: "pc" as const, x: 12, y: 18 },
  { id: "pc2", label: "PC2", role: "End", kind: "pc" as const, x: 12, y: 52 },
  { id: "mid", label: "MID", role: "?", kind: "hub" as const, x: 50, y: 35, tone: "mute" as const },
  { id: "pc3", label: "PC3", role: "End", kind: "pc" as const, x: 88, y: 18 },
  { id: "pc4", label: "PC4", role: "End", kind: "pc" as const, x: 88, y: 52 },
];

const idle: CliVisualState = {
  title: { ko: "장비 실험실", en: "Device lab" },
  subtitle: {
    ko: "명령을 치면 가운데 장비가 바뀌고, 프레임이 어디로 가는지 애니로 보인다.",
    en: "Run a command: the middle device changes and frames animate along the links.",
  },
  nodes: baseNodes,
  links: [
    { from: "pc1", to: "mid", tone: "mute" },
    { from: "pc2", to: "mid", tone: "mute" },
    { from: "mid", to: "pc3", tone: "mute" },
    { from: "mid", to: "pc4", tone: "mute" },
  ],
  chips: [
    { label: "Goal", value: "Hub vs Switch vs Router" },
  ],
};

export const day1DevicesLab: CliLabSpec = {
  id: "day1-devices",
  prompt: "LAB#",
  title: {
    ko: "1일차 코드랩 — 허브·스위치·라우터 동작 보기",
    en: "Day 1 Code Lab — watch hub, switch, and router",
  },
  intro: {
    ko: "개념 명령을 실행한다. 허브는 전원에 메아리, 스위치는 MAC으로만, 라우터는 다른 네트워크로만 보낸다.",
    en: "Run concept commands. A hub echoes everywhere, a switch aims by MAC, a router crosses networks.",
  },
  starter: ["demo hub flood", "demo switch forward", "demo router route", "show collision-domain", "show broadcast-domain"],
  idleVisual: idle,
  unknown: {
    ko: "% Unknown demo. 시작 버튼을 눌러 본다.",
    en: "% Unknown demo. Press a starter button.",
  },
  commands: [
    {
      match: "demo hub flood",
      hint: { ko: "허브 플러딩", en: "Hub flooding" },
      output: {
        ko: `DEMO: Hub receives unicast from PC1 to PC3
Result: repeats the signal out EVERY port
PC2 hears it, PC3 hears it, PC4 hears it
Collision domain = 1 (shared wire)`,
        en: `DEMO: Hub receives unicast from PC1 to PC3
Result: repeats the signal out EVERY port
PC2 hears it, PC3 hears it, PC4 hears it
Collision domain = 1 (shared wire)`,
      },
      visual: {
        title: { ko: "허브 = 메아리", en: "Hub = echo" },
        subtitle: { ko: "유니캐스트여도 모든 포트로 복제된다.", en: "Even a unicast is copied to every port." },
        nodes: [
          { id: "pc1", label: "PC1", role: "Sender", kind: "pc", x: 12, y: 18, tone: "active" },
          { id: "pc2", label: "PC2", role: "Hears", kind: "pc", x: 12, y: 52, tone: "warn" },
          { id: "mid", label: "HUB", role: "Flood", kind: "hub", x: 50, y: 35, tone: "active" },
          { id: "pc3", label: "PC3", role: "Dest", kind: "pc", x: 88, y: 18, tone: "ok" },
          { id: "pc4", label: "PC4", role: "Hears", kind: "pc", x: 88, y: 52, tone: "warn" },
        ],
        links: [
          { from: "pc1", to: "mid", label: "in", tone: "ok" },
          { from: "mid", to: "pc2", label: "flood", tone: "warn" },
          { from: "mid", to: "pc3", label: "flood", tone: "ok" },
          { from: "mid", to: "pc4", label: "flood", tone: "warn" },
        ],
        packets: [
          { from: "pc1", to: "mid", label: "frame", style: "unicast" },
          { from: "mid", to: "pc2", label: "copy", style: "broadcast", delayMs: 400 },
          { from: "mid", to: "pc3", label: "copy", style: "broadcast", delayMs: 450 },
          { from: "mid", to: "pc4", label: "copy", style: "broadcast", delayMs: 500 },
        ],
        chips: [
          { label: "Collision", value: "1 domain" },
          { label: "Behavior", value: "Flood all" },
        ],
      },
    },
    {
      match: "demo switch forward",
      hint: { ko: "스위치 포워딩", en: "Switch forwarding" },
      output: {
        ko: `DEMO: Switch learned PC3 on Gi0/3
Frame dest MAC = PC3 → forward ONLY out Gi0/3
PC2 and PC4 stay quiet
Collision domains = one per port`,
        en: `DEMO: Switch learned PC3 on Gi0/3
Frame dest MAC = PC3 → forward ONLY out Gi0/3
PC2 and PC4 stay quiet
Collision domains = one per port`,
      },
      visual: {
        title: { ko: "스위치 = 출석부", en: "Switch = attendance book" },
        subtitle: { ko: "MAC 테이블이 가리키는 포트로만 보낸다.", en: "Forwards only to the port in the MAC table." },
        nodes: [
          { id: "pc1", label: "PC1", role: "Sender", kind: "pc", x: 12, y: 18, tone: "active" },
          { id: "pc2", label: "PC2", role: "Quiet", kind: "pc", x: 12, y: 52, tone: "mute" },
          { id: "mid", label: "SW1", role: "L2", kind: "switch", x: 50, y: 35, tone: "active" },
          { id: "pc3", label: "PC3", role: "Dest", kind: "pc", x: 88, y: 18, tone: "ok" },
          { id: "pc4", label: "PC4", role: "Quiet", kind: "pc", x: 88, y: 52, tone: "mute" },
        ],
        links: [
          { from: "pc1", to: "mid", label: "learn src", tone: "ok" },
          { from: "mid", to: "pc3", label: "unicast", tone: "ok" },
          { from: "mid", to: "pc2", tone: "mute" },
          { from: "mid", to: "pc4", tone: "mute" },
        ],
        packets: [
          { from: "pc1", to: "mid", label: "frame", style: "unicast" },
          { from: "mid", to: "pc3", label: "only here", style: "unicast", delayMs: 450 },
        ],
        chips: [
          { label: "MAC PC3", value: "Gi0/3" },
          { label: "Collision", value: "per port" },
        ],
      },
    },
    {
      match: "demo router route",
      hint: { ko: "라우터 경계", en: "Router boundary" },
      output: {
        ko: `DEMO: PC1 (10.0.0.10) sends to 192.168.1.10
Router checks IP, not MAC flood
Broadcast stops at the router
Two broadcast domains stay separate`,
        en: `DEMO: PC1 (10.0.0.10) sends to 192.168.1.10
Router checks IP, not MAC flood
Broadcast stops at the router
Two broadcast domains stay separate`,
      },
      visual: {
        title: { ko: "라우터 = 경계 창구", en: "Router = border desk" },
        subtitle: { ko: "브로드캐스트는 담장을 넘지 못한다. IP로만 건넌다.", en: "Broadcasts stop at the wall. Only routed IP crosses." },
        nodes: [
          { id: "pc1", label: "PC1", role: "10.0.0.10", kind: "pc", x: 14, y: 35, tone: "active" },
          { id: "mid", label: "R1", role: "L3", kind: "router", x: 50, y: 35, tone: "active" },
          { id: "pc3", label: "PC3", role: "192.168.1.10", kind: "pc", x: 86, y: 35, tone: "ok" },
        ],
        links: [
          { from: "pc1", to: "mid", label: "LAN A", tone: "ok" },
          { from: "mid", to: "pc3", label: "LAN B", tone: "ok" },
        ],
        packets: [
          { from: "pc1", to: "mid", label: "IP pkt", style: "unicast" },
          { from: "mid", to: "pc3", label: "routed", style: "unicast", delayMs: 500 },
        ],
        chips: [
          { label: "Broadcast domains", value: "2" },
          { label: "Decision", value: "IP" },
        ],
      },
    },
    {
      match: "show collision-domain",
      output: {
        ko: `Hub: 1 collision domain for all ports
Switch: 1 collision domain PER port
Router: each interface is its own domain`,
        en: `Hub: 1 collision domain for all ports
Switch: 1 collision domain PER port
Router: each interface is its own domain`,
      },
      visual: {
        title: { ko: "충돌 도메인", en: "Collision domains" },
        subtitle: { ko: "스위치 포트마다 충돌이 갈라진다.", en: "A switch splits collisions per port." },
        nodes: [
          { id: "pc1", label: "PC1", role: "CD1", kind: "pc", x: 18, y: 20 },
          { id: "pc2", label: "PC2", role: "CD2", kind: "pc", x: 18, y: 50 },
          { id: "mid", label: "SW", role: "splits CD", kind: "switch", x: 50, y: 35, tone: "ok" },
          { id: "pc3", label: "PC3", role: "CD3", kind: "pc", x: 82, y: 35 },
        ],
        links: [
          { from: "pc1", to: "mid", label: "CD1", tone: "ok" },
          { from: "pc2", to: "mid", label: "CD2", tone: "ok" },
          { from: "mid", to: "pc3", label: "CD3", tone: "ok" },
        ],
        chips: [{ label: "Switch ports", value: "3 CDs" }],
      },
    },
    {
      match: "show broadcast-domain",
      output: {
        ko: `One VLAN / one switch fabric = one broadcast domain
Router (or L3) breaks broadcast domains apart`,
        en: `One VLAN / one switch fabric = one broadcast domain
Router (or L3) breaks broadcast domains apart`,
      },
      visual: {
        title: { ko: "브로드캐스트 도메인", en: "Broadcast domains" },
        subtitle: { ko: "함성은 라우터 담장에서 멈춘다.", en: "The shout stops at the router wall." },
        nodes: [
          { id: "pc1", label: "PC1", role: "BD-A", kind: "pc", x: 16, y: 35 },
          { id: "sw", label: "SW", role: "same BD", kind: "switch", x: 38, y: 35 },
          { id: "mid", label: "R1", role: "wall", kind: "router", x: 62, y: 35, tone: "active" },
          { id: "pc3", label: "PC3", role: "BD-B", kind: "pc", x: 86, y: 35 },
        ],
        links: [
          { from: "pc1", to: "sw", tone: "ok" },
          { from: "sw", to: "mid", label: "stops BC", tone: "warn" },
          { from: "mid", to: "pc3", tone: "ok" },
        ],
        packets: [
          { from: "pc1", to: "sw", label: "BC", style: "broadcast" },
          { from: "sw", to: "mid", label: "BC", style: "broadcast", delayMs: 400 },
          { from: "mid", to: "pc3", label: "blocked", style: "blocked", delayMs: 900 },
        ],
        chips: [
          { label: "BD-A", value: "left" },
          { label: "BD-B", value: "right" },
        ],
      },
    },
  ],
};
