import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  title: { ko: "스위치·ARP 실험실", en: "Switch & ARP lab" },
  subtitle: {
    ko: "PC1–SW1–PC2, R1은 게이트웨이. 전화·AP는 PoE로 산다.",
    en: "PC1–SW1–PC2 with R1 as gateway. Phone and AP live on PoE.",
  },
  nodes: [
    { id: "pc1", label: "PC1", role: "10.0.0.10", kind: "pc", x: 12, y: 22 },
    { id: "pc2", label: "PC2", role: "10.0.0.20", kind: "pc", x: 12, y: 58 },
    { id: "sw1", label: "SW1", role: "L2", kind: "switch", x: 42, y: 40, tone: "ok" },
    { id: "r1", label: "R1", role: "GW .1", kind: "router", x: 72, y: 22 },
    { id: "phone", label: "Phone", role: "PoE", kind: "phone", x: 72, y: 58, tone: "mute" },
    { id: "ap", label: "AP1", role: "PoE+", kind: "ap", x: 88, y: 40, tone: "mute" },
  ],
  links: [
    { from: "pc1", to: "sw1", label: "Gi0/1", tone: "ok" },
    { from: "pc2", to: "sw1", label: "Gi0/2", tone: "ok" },
    { from: "sw1", to: "r1", label: "Gi0/24", tone: "ok" },
    { from: "sw1", to: "phone", label: "Gi0/3", tone: "mute" },
    { from: "sw1", to: "ap", label: "Gi0/4", tone: "mute" },
  ],
  chips: [
    { label: "LAN", value: "10.0.0.0/24" },
    { label: "GW", value: "10.0.0.1" },
  ],
};

export const day2SwitchingLab: CliLabSpec = {
  id: "day2-switching",
  prompt: "SW1#",
  title: {
    ko: "2일차 코드랩 — ARP·MAC·인터페이스·PoE",
    en: "Day 2 Code Lab — ARP, MAC, interfaces, PoE",
  },
  intro: {
    ko: "show 명령을 치면 ARP 방송·유니캐스트 응답, MAC 학습, 오류 톤, PoE 전력이 애니로 보인다.",
    en: "show commands animate ARP broadcast and reply, MAC learn/forward, error tones, and PoE power.",
  },
  starter: [
    "show arp",
    "show mac address-table",
    "show interfaces g0/1",
    "show interfaces status",
    "show power inline",
  ],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input. 시작 버튼의 명령만 연습한다.",
    en: "% Invalid input. Practice the starter buttons.",
  },
  commands: [
    {
      match: "show arp",
      aliases: ["show ip arp"],
      hint: { ko: "ARP 캐시", en: "ARP cache" },
      output: {
        ko: `Protocol  Address          Age (min)  Hardware Addr   Type   Interface
Internet  10.0.0.1                0   aabb.cc00.0001  ARPA   Vlan1
Internet  10.0.0.10               2   000c.29aa.1111  ARPA   Vlan1
Internet  10.0.0.20               5   000c.29bb.2222  ARPA   Vlan1

DEMO: PC1 asks who-has 10.0.0.1 — broadcast FF:FF:FF:FF:FF:FF
R1 replies unicast with aabb.cc00.0001`,
        en: `Protocol  Address          Age (min)  Hardware Addr   Type   Interface
Internet  10.0.0.1                0   aabb.cc00.0001  ARPA   Vlan1
Internet  10.0.0.10               2   000c.29aa.1111  ARPA   Vlan1
Internet  10.0.0.20               5   000c.29bb.2222  ARPA   Vlan1

DEMO: PC1 asks who-has 10.0.0.1 — broadcast FF:FF:FF:FF:FF:FF
R1 replies unicast with aabb.cc00.0001`,
      },
      visual: {
        title: { ko: "ARP = 방송 질문 + 유니캐스트 답", en: "ARP = shout ask + unicast answer" },
        subtitle: {
          ko: "Request는 전원에, Reply는 요청자에게만.",
          en: "Request floods the LAN; Reply goes only to the asker.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "Asker", kind: "pc", x: 12, y: 22, tone: "active" },
          { id: "pc2", label: "PC2", role: "Hears BC", kind: "pc", x: 12, y: 58, tone: "warn" },
          { id: "sw1", label: "SW1", role: "Flood BC", kind: "switch", x: 42, y: 40, tone: "active" },
          { id: "r1", label: "R1", role: "Owner .1", kind: "router", x: 72, y: 22, tone: "ok" },
          { id: "phone", label: "Phone", role: "Hears BC", kind: "phone", x: 72, y: 58, tone: "warn" },
          { id: "ap", label: "AP1", role: "—", kind: "ap", x: 88, y: 40, tone: "mute" },
        ],
        links: [
          { from: "pc1", to: "sw1", label: "who-has", tone: "ok" },
          { from: "sw1", to: "pc2", label: "BC", tone: "warn" },
          { from: "sw1", to: "r1", label: "BC→Reply", tone: "ok" },
          { from: "sw1", to: "phone", label: "BC", tone: "warn" },
          { from: "sw1", to: "ap", tone: "mute" },
        ],
        packets: [
          { from: "pc1", to: "sw1", label: "ARP Req", style: "broadcast" },
          { from: "sw1", to: "r1", label: "who-has .1", style: "broadcast", delayMs: 350 },
          { from: "sw1", to: "pc2", label: "BC", style: "broadcast", delayMs: 380 },
          { from: "sw1", to: "phone", label: "BC", style: "broadcast", delayMs: 400 },
          { from: "r1", to: "sw1", label: "ARP Reply", style: "unicast", delayMs: 900 },
          { from: "sw1", to: "pc1", label: "is-at", style: "unicast", delayMs: 1200 },
        ],
        chips: [
          { label: "Request", value: "Broadcast" },
          { label: "Reply", value: "Unicast" },
          { label: "10.0.0.1", value: "aabb.cc00.0001" },
        ],
      },
    },
    {
      match: /^show mac(?:-address)?(?: address-table)?$/i,
      aliases: ["show mac address-table", "show mac-address-table"],
      hint: { ko: "MAC 학습 테이블", en: "MAC learning table" },
      output: {
        ko: `          Mac Address Table
-------------------------------------------
Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
   1    000c.29aa.1111    DYNAMIC     Gi0/1
   1    000c.29bb.2222    DYNAMIC     Gi0/2
   1    aabb.cc00.0001    DYNAMIC     Gi0/24
Total Mac Addresses for this criterion: 3

Learn on ingress → forward known unicast out the learned port only`,
        en: `          Mac Address Table
-------------------------------------------
Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
   1    000c.29aa.1111    DYNAMIC     Gi0/1
   1    000c.29bb.2222    DYNAMIC     Gi0/2
   1    aabb.cc00.0001    DYNAMIC     Gi0/24
Total Mac Addresses for this criterion: 3

Learn on ingress → forward known unicast out the learned port only`,
      },
      visual: {
        title: { ko: "MAC 학습 → 유니캐스트 포워드", en: "MAC learn → unicast forward" },
        subtitle: {
          ko: "PC1→PC2. SW1은 Gi0/2로만 보낸다.",
          en: "PC1→PC2. SW1 forwards only out Gi0/2.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "Src Gi0/1", kind: "pc", x: 12, y: 22, tone: "active" },
          { id: "pc2", label: "PC2", role: "Dst Gi0/2", kind: "pc", x: 12, y: 58, tone: "ok" },
          { id: "sw1", label: "SW1", role: "CAM hit", kind: "switch", x: 42, y: 40, tone: "active" },
          { id: "r1", label: "R1", role: "Quiet", kind: "router", x: 72, y: 22, tone: "mute" },
          { id: "phone", label: "Phone", role: "Quiet", kind: "phone", x: 72, y: 58, tone: "mute" },
          { id: "ap", label: "AP1", role: "Quiet", kind: "ap", x: 88, y: 40, tone: "mute" },
        ],
        links: [
          { from: "pc1", to: "sw1", label: "learn src", tone: "ok" },
          { from: "sw1", to: "pc2", label: "unicast", tone: "ok" },
          { from: "sw1", to: "r1", tone: "mute" },
          { from: "sw1", to: "phone", tone: "mute" },
          { from: "sw1", to: "ap", tone: "mute" },
        ],
        packets: [
          { from: "pc1", to: "sw1", label: "frame", style: "unicast" },
          { from: "sw1", to: "pc2", label: "only Gi0/2", style: "unicast", delayMs: 450 },
        ],
        chips: [
          { label: "PC1 MAC", value: "Gi0/1" },
          { label: "PC2 MAC", value: "Gi0/2" },
          { label: "R1 MAC", value: "Gi0/24" },
        ],
      },
    },
    {
      match: /^show interfaces? g(?:i|igabitethernet)?0\/1$/i,
      aliases: ["show interfaces g0/1", "show interface g0/1", "show interfaces gi0/1"],
      hint: { ko: "카운터·듀플렉스", en: "Counters & duplex" },
      output: {
        ko: `GigabitEthernet0/1 is up, line protocol is up (connected)
  Hardware is Gigabit Ethernet, address is 5254.0011.0001
  MTU 1500 bytes, BW 1000000 Kbit/sec
  Full-duplex, 1000Mb/s, media type is 10/100/1000BaseTX
  input errors 0, CRC 0, frame 0, overrun 0, runts 0
  output errors 0, collisions 0, interface resets 0
  5 minute input rate 12000 bits/sec, 8 packets/sec`,
        en: `GigabitEthernet0/1 is up, line protocol is up (connected)
  Hardware is Gigabit Ethernet, address is 5254.0011.0001
  MTU 1500 bytes, BW 1000000 Kbit/sec
  Full-duplex, 1000Mb/s, media type is 10/100/1000BaseTX
  input errors 0, CRC 0, frame 0, overrun 0, runts 0
  output errors 0, collisions 0, interface resets 0
  5 minute input rate 12000 bits/sec, 8 packets/sec`,
      },
      visual: {
        title: { ko: "Gi0/1 = up/up, 카운터 깨끗", en: "Gi0/1 = up/up, counters clean" },
        subtitle: {
          ko: "CRC·runts가 늘면 케이블·듀플렉스 미스매치를 의심한다.",
          en: "Rising CRC/runts? Suspect cable or duplex mismatch.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "Full/1G", kind: "pc", x: 18, y: 40, tone: "ok" },
          { id: "sw1", label: "SW1", role: "Gi0/1 up", kind: "switch", x: 55, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "—", kind: "router", x: 85, y: 40, tone: "mute" },
        ],
        links: [
          { from: "pc1", to: "sw1", label: "clean", tone: "ok" },
          { from: "sw1", to: "r1", tone: "mute" },
        ],
        packets: [
          { from: "pc1", to: "sw1", label: "frames", style: "unicast" },
        ],
        chips: [
          { label: "Status", value: "up/up" },
          { label: "Duplex", value: "Full" },
          { label: "CRC", value: "0" },
        ],
      },
    },
    {
      match: /^show interfaces? status$/i,
      aliases: ["show interfaces status", "show interface status"],
      hint: { ko: "포트 한눈에", en: "Ports at a glance" },
      output: {
        ko: `Port      Name               Status       Vlan       Duplex  Speed Type
Gi0/1                        connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/2                        connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/3                        connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/4                        connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/24                       connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/5                        notconnect   1            auto   auto 10/100/1000BaseTX

WARN demo: if Gi0/1 were half vs full → late collisions / CRC climb`,
        en: `Port      Name               Status       Vlan       Duplex  Speed Type
Gi0/1                        connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/2                        connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/3                        connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/4                        connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/24                       connected    1          a-full  a-1000 10/100/1000BaseTX
Gi0/5                        notconnect   1            auto   auto 10/100/1000BaseTX

WARN demo: if Gi0/1 were half vs full → late collisions / CRC climb`,
      },
      visual: {
        title: { ko: "상태 표 + 오류 톤 경고", en: "Status table + warn-tone errors" },
        subtitle: {
          ko: "반·전 듀플렉스 어긋나면 링크가 노란 경고로 변한다.",
          en: "Half vs full mismatch paints the link warn-yellow.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "half?", kind: "pc", x: 12, y: 22, tone: "warn" },
          { id: "pc2", label: "PC2", role: "a-full", kind: "pc", x: 12, y: 58, tone: "ok" },
          { id: "sw1", label: "SW1", role: "status", kind: "switch", x: 42, y: 40, tone: "active" },
          { id: "r1", label: "R1", role: "a-full", kind: "router", x: 72, y: 22, tone: "ok" },
          { id: "phone", label: "Phone", role: "connected", kind: "phone", x: 72, y: 58, tone: "ok" },
          { id: "ap", label: "AP1", role: "connected", kind: "ap", x: 88, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc1", to: "sw1", label: "CRC↑", tone: "warn" },
          { from: "pc2", to: "sw1", label: "ok", tone: "ok" },
          { from: "sw1", to: "r1", tone: "ok" },
          { from: "sw1", to: "phone", tone: "ok" },
          { from: "sw1", to: "ap", tone: "ok" },
        ],
        packets: [
          { from: "pc1", to: "sw1", label: "late coll", style: "blocked" },
          { from: "pc2", to: "sw1", label: "ok", style: "unicast", delayMs: 400 },
        ],
        chips: [
          { label: "Gi0/1", value: "warn CRC" },
          { label: "Others", value: "connected" },
        ],
      },
    },
    {
      match: /^show power inline$/i,
      aliases: ["show power inline"],
      hint: { ko: "PoE 전력", en: "PoE power" },
      output: {
        ko: `Available:370.0(w)  Used:18.4(w)  Remaining:351.6(w)

Interface Admin  Oper       Power   Device              Class Max
                            (Watts)
--------- ------ ---------- ------- ------------------- ----- ----
Gi0/3     auto   on         6.3     IP Phone 7942       2     30.0
Gi0/4     auto   on        12.1     AIR-AP2802I         4     30.0
Gi0/1     auto   off        0.0     n/a                 n/a   30.0
Gi0/2     auto   off        0.0     n/a                 n/a   30.0`,
        en: `Available:370.0(w)  Used:18.4(w)  Remaining:351.6(w)

Interface Admin  Oper       Power   Device              Class Max
                            (Watts)
--------- ------ ---------- ------- ------------------- ----- ----
Gi0/3     auto   on         6.3     IP Phone 7942       2     30.0
Gi0/4     auto   on        12.1     AIR-AP2802I         4     30.0
Gi0/1     auto   off        0.0     n/a                 n/a   30.0
Gi0/2     auto   off        0.0     n/a                 n/a   30.0`,
      },
      visual: {
        title: { ko: "PoE가 전화·AP에 전력을 보낸다", en: "PoE pushes power to phone & AP" },
        subtitle: {
          ko: "데이터 프레임이 아니라 PSE→PD 전력선이다.",
          en: "Not data frames — PSE→PD power on the wire.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "no PoE", kind: "pc", x: 12, y: 22, tone: "mute" },
          { id: "pc2", label: "PC2", role: "no PoE", kind: "pc", x: 12, y: 58, tone: "mute" },
          { id: "sw1", label: "SW1", role: "PSE", kind: "switch", x: 42, y: 40, tone: "active" },
          { id: "r1", label: "R1", role: "—", kind: "router", x: 72, y: 22, tone: "mute" },
          { id: "phone", label: "Phone", role: "6.3W PD", kind: "phone", x: 72, y: 58, tone: "ok" },
          { id: "ap", label: "AP1", role: "12.1W PD", kind: "ap", x: 88, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc1", to: "sw1", tone: "mute" },
          { from: "pc2", to: "sw1", tone: "mute" },
          { from: "sw1", to: "r1", tone: "mute" },
          { from: "sw1", to: "phone", label: "PoE 6.3W", tone: "ok" },
          { from: "sw1", to: "ap", label: "PoE+ 12W", tone: "ok" },
        ],
        packets: [
          { from: "sw1", to: "phone", label: "power", style: "control" },
          { from: "sw1", to: "ap", label: "power", style: "control", delayMs: 300 },
        ],
        chips: [
          { label: "Used", value: "18.4 W" },
          { label: "Phone", value: "Class 2" },
          { label: "AP", value: "Class 4" },
        ],
      },
    },
  ],
};
