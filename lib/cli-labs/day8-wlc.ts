import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  title: { ko: "WLC 토폴로지", en: "WLC topology" },
  subtitle: {
    ko: "교장(WLC)이 CAPWAP으로 로봇 안테나(LAP)를 지휘한다.",
    en: "The WLC brain steers Lightweight APs over CAPWAP.",
  },
  nodes: [
    { id: "wlc", label: "WLC-01", role: "Brain", kind: "wlc", x: 18, y: 32, tone: "ok" },
    { id: "sw", label: "SW-Core", role: "Switch", kind: "switch", x: 42, y: 32, tone: "mute" },
    { id: "ap1", label: "AP-01", role: "LAP", kind: "ap", x: 68, y: 18, tone: "ok" },
    { id: "ap2", label: "AP-02", role: "LAP", kind: "ap", x: 68, y: 48, tone: "ok" },
    { id: "cli1", label: "Phone", role: "Client", kind: "phone", x: 90, y: 18, tone: "ok" },
    { id: "cli2", label: "Laptop", role: "Client", kind: "pc", x: 90, y: 48, tone: "ok" },
  ],
  links: [
    { from: "wlc", to: "sw", label: "CAPWAP", tone: "ok" },
    { from: "sw", to: "ap1", label: "5246/47", tone: "ok" },
    { from: "sw", to: "ap2", label: "5246/47", tone: "ok" },
    { from: "ap1", to: "cli1", label: "Wi-Fi", tone: "ok" },
    { from: "ap2", to: "cli2", label: "Wi-Fi", tone: "ok" },
  ],
  chips: [
    { label: "APs", value: "2" },
    { label: "Clients", value: "2" },
  ],
};

export const day8WlcLab: CliLabSpec = {
  id: "day8-wlc",
  prompt: "WLC#",
  title: {
    ko: "8일차 코드랩 — CAPWAP과 클라이언트가 움직이는 모습",
    en: "Day 8 Code Lab — watch CAPWAP and clients move",
  },
  intro: {
    ko: "WLC 명령을 치면 제어/데이터 터널과 Wi-Fi 접속이 애니메이션으로 보인다.",
    en: "WLC commands animate control/data tunnels and Wi-Fi joins.",
  },
  starter: [
    "show sysinfo",
    "show wlan summary",
    "show ap summary",
    "show client summary",
    "show ap config general AP-01",
    "show cdp neighbors",
    "show client detail 00:11:22:33:44:55",
  ],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input. 시작 버튼만 연습한다.",
    en: "% Invalid input. Practice the starter buttons.",
  },
  commands: [
    {
      match: "show sysinfo",
      output: {
        ko: `Product Version.... 8.10.151.0
System Name........ WLC-01
System Up Time..... 14 days`,
        en: `Product Version.... 8.10.151.0
System Name........ WLC-01
System Up Time..... 14 days`,
      },
      visual: {
        title: { ko: "show sysinfo", en: "show sysinfo" },
        subtitle: { ko: "교장실 명판이 켜진다.", en: "The controller nameplate lights up." },
        nodes: [{ id: "wlc", label: "WLC-01", role: "8.10.151.0", kind: "wlc", x: 50, y: 36, tone: "active" }],
        chips: [
          { label: "Version", value: "8.10.151.0" },
          { label: "Uptime", value: "14d" },
        ],
      },
    },
    {
      match: "show wlan summary",
      output: {
        ko: `1 Corp / Corp-WiFi   Enabled  WPA3-Enterprise
2 Guest / Guest-WiFi Enabled  WPA2-PSK`,
        en: `1 Corp / Corp-WiFi   Enabled  WPA3-Enterprise
2 Guest / Guest-WiFi Enabled  WPA2-PSK`,
      },
      visual: {
        ...idle,
        title: { ko: "SSID 방송", en: "SSIDs on air" },
        subtitle: { ko: "Beacon이 AP에서 클라이언트로 퍼진다.", en: "Beacons fan from APs to clients." },
        packets: [
          { from: "ap1", to: "cli1", label: "Beacon", style: "broadcast" },
          { from: "ap2", to: "cli2", label: "Beacon", style: "broadcast", delayMs: 250 },
        ],
        chips: [
          { label: "Corp", value: "WPA3-Ent" },
          { label: "Guest", value: "WPA2-PSK" },
        ],
      },
    },
    {
      match: "show ap summary",
      output: {
        ko: `AP-01  10.10.10.11  Registered
AP-02  10.10.10.12  Registered`,
        en: `AP-01  10.10.10.11  Registered
AP-02  10.10.10.12  Registered`,
      },
      visual: {
        ...idle,
        title: { ko: "LAP Registered", en: "LAPs Registered" },
        subtitle: { ko: "CAPWAP Join이 WLC로 올라간다.", en: "CAPWAP Join climbs to the WLC." },
        packets: [
          { from: "ap1", to: "wlc", label: "Join", style: "tunnel" },
          { from: "ap2", to: "wlc", label: "Join", style: "tunnel", delayMs: 280 },
        ],
        chips: [
          { label: "AP-01", value: "Registered" },
          { label: "AP-02", value: "Registered" },
        ],
      },
    },
    {
      match: "show client summary",
      output: {
        ko: `00:11:22:33:44:55  AP-01  Associated  WLAN1
aa:bb:cc:dd:ee:ff  AP-02  Associated  WLAN1`,
        en: `00:11:22:33:44:55  AP-01  Associated  WLAN1
aa:bb:cc:dd:ee:ff  AP-02  Associated  WLAN1`,
      },
      visual: {
        ...idle,
        title: { ko: "Association 완료", en: "Association done" },
        subtitle: { ko: "Scan → Auth → Assoc 후 데이터가 흐른다.", en: "After scan, auth, assoc — data flows." },
        packets: [
          { from: "cli1", to: "ap1", label: "assoc", style: "unicast" },
          { from: "cli2", to: "ap2", label: "assoc", style: "unicast", delayMs: 220 },
          { from: "ap1", to: "wlc", label: "data", style: "tunnel", delayMs: 500 },
        ],
        chips: [
          { label: "Clients", value: "2" },
          { label: "State", value: "Associated" },
        ],
      },
    },
    {
      match: /^show ap config general\s+ap-01$/i,
      aliases: ["show ap config general AP-01"],
      output: {
        ko: `CAPWAP Control.... UP (UDP 5246)
CAPWAP Data....... UP (UDP 5247)
AP Mode........... Local`,
        en: `CAPWAP Control.... UP (UDP 5246)
CAPWAP Data....... UP (UDP 5247)
AP Mode........... Local`,
      },
      visual: {
        title: { ko: "CAPWAP 두 파이프", en: "Two CAPWAP pipes" },
        subtitle: { ko: "주황=Control 5246, 파랑=Data 5247.", en: "Amber=Control 5246, blue=Data 5247." },
        nodes: [
          { id: "wlc", label: "WLC", role: "Brain", kind: "wlc", x: 22, y: 36, tone: "active" },
          { id: "ap1", label: "AP-01", role: "Joined", kind: "ap", x: 78, y: 36, tone: "active" },
        ],
        links: [
          { from: "wlc", to: "ap1", label: "Ctrl 5246", tone: "ok" },
          { from: "wlc", to: "ap1", label: "Data 5247", tone: "ok" },
        ],
        packets: [
          { from: "wlc", to: "ap1", label: "ctrl", style: "control" },
          { from: "ap1", to: "wlc", label: "data", style: "tunnel", delayMs: 350 },
        ],
        chips: [
          { label: "Control", value: "5246" },
          { label: "Data", value: "5247" },
        ],
      },
    },
    {
      match: "show cdp neighbors",
      output: {
        ko: `Device ID  Local Intrfce  Platform  Port ID
SW-Core    Gig 0/1        C9300     Gig 1/0/24`,
        en: `Device ID  Local Intrfce  Platform  Port ID
SW-Core    Gig 0/1        C9300     Gig 1/0/24`,
      },
      visual: {
        title: { ko: "유선 이웃", en: "Wired neighbor" },
        subtitle: { ko: "WLC↔코어 스위치 CDP.", en: "WLC↔core switch CDP." },
        nodes: [
          { id: "wlc", label: "WLC", role: "Gi0/1", kind: "wlc", x: 30, y: 36, tone: "ok" },
          { id: "sw", label: "SW-Core", role: "Gi1/0/24", kind: "switch", x: 70, y: 36, tone: "ok" },
        ],
        links: [{ from: "wlc", to: "sw", label: "CDP", tone: "ok" }],
        packets: [
          { from: "wlc", to: "sw", label: "hello", style: "control" },
          { from: "sw", to: "wlc", label: "hello", style: "control", delayMs: 300 },
        ],
        chips: [{ label: "Neighbor", value: "SW-Core" }],
      },
    },
    {
      match: /^show client detail\s+00:11:22:33:44:55$/i,
      aliases: ["show client detail 00:11:22:33:44:55"],
      output: {
        ko: `Username.... alice
AP.......... AP-01
IP.......... 10.20.30.55
RSSI........ -58 dBm
Security.... WPA3 802.1X`,
        en: `Username.... alice
AP.......... AP-01
IP.......... 10.20.30.55
RSSI........ -58 dBm
Security.... WPA3 802.1X`,
      },
      visual: {
        title: { ko: "클라이언트 상세", en: "Client detail" },
        subtitle: { ko: "alice가 RADIUS를 거쳐 AP-01에 붙는다.", en: "alice joins AP-01 through RADIUS." },
        nodes: [
          { id: "cli1", label: "alice", role: "00:11…55", kind: "phone", x: 18, y: 36, tone: "active" },
          { id: "ap1", label: "AP-01", role: "Serving", kind: "ap", x: 50, y: 36, tone: "ok" },
          { id: "aaa", label: "RADIUS", role: "802.1X", kind: "server", x: 82, y: 36, tone: "ok" },
        ],
        links: [
          { from: "cli1", to: "ap1", label: "Wi-Fi", tone: "ok" },
          { from: "ap1", to: "aaa", label: "EAP", tone: "ok" },
        ],
        packets: [
          { from: "cli1", to: "ap1", label: "auth", style: "unicast" },
          { from: "ap1", to: "aaa", label: "EAP", style: "control", delayMs: 350 },
          { from: "aaa", to: "ap1", label: "OK", style: "control", delayMs: 700 },
        ],
        chips: [
          { label: "RSSI", value: "-58 dBm" },
          { label: "IP", value: "10.20.30.55" },
        ],
      },
    },
  ],
};
