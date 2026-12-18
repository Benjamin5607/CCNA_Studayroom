import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  title: { ko: "VLAN·RoAS 실험실", en: "VLAN & RoAS lab" },
  subtitle: {
    ko: "PC-VLAN10 — SW1 — trunk — R1(g0/0.10·.20) — PC-VLAN20.",
    en: "PC-VLAN10 — SW1 — trunk — R1 (g0/0.10 / .20) — PC-VLAN20.",
  },
  nodes: [
    { id: "pc10", label: "PC10", role: "VLAN 10", kind: "pc", x: 10, y: 22 },
    { id: "pc20", label: "PC20", role: "VLAN 20", kind: "pc", x: 10, y: 62 },
    { id: "sw1", label: "SW1", role: "Access+Trunk", kind: "switch", x: 40, y: 42, tone: "ok" },
    { id: "r1", label: "R1", role: "RoAS", kind: "router", x: 72, y: 42, tone: "ok" },
    { id: "server", label: "SRV", role: "VLAN20 edge", kind: "server", x: 92, y: 62, tone: "mute" },
  ],
  links: [
    { from: "pc10", to: "sw1", label: "access 10", tone: "ok" },
    { from: "pc20", to: "sw1", label: "access 20", tone: "ok" },
    { from: "sw1", to: "r1", label: "trunk", tone: "ok" },
    { from: "r1", to: "server", label: "via .20", tone: "mute" },
  ],
  chips: [
    { label: "VLAN10", value: "10.10.10.0/24" },
    { label: "VLAN20", value: "10.10.20.0/24" },
    { label: "Trunk", value: "dot1q" },
  ],
};

export const day5VlanLab: CliLabSpec = {
  id: "day5-vlan",
  prompt: "SW1#",
  title: {
    ko: "5일차 코드랩 — VLAN·Trunk·RoAS",
    en: "Day 5 Code Lab — VLAN, trunk, RoAS",
  },
  intro: {
    ko: "vlan brief와 trunk·switchport를 확인한 뒤, 라우터 서브인터페이스로 VLAN 간 트래픽이 도는 모습을 본다.",
    en: "Check vlan brief, trunk, and switchport, then watch inter-VLAN traffic via router subinterfaces.",
  },
  starter: [
    "show vlan brief",
    "show interfaces trunk",
    "show interfaces g0/1 switchport",
    "show ip interface brief",
    "demo inter-vlan",
  ],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input. 시작 버튼의 명령만 연습한다.",
    en: "% Invalid input. Practice the starter buttons.",
  },
  commands: [
    {
      match: /^show vlan(?: brief)?$/i,
      aliases: ["show vlan brief", "show vlan"],
      hint: { ko: "Access VLAN 목록", en: "Access VLAN list" },
      output: {
        ko: `VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Gi0/5, Gi0/6
10   USERS                            active    Gi0/2
20   SERVERS                          active    Gi0/3
1002 fddi-default                     act/unsup
1003 token-ring-default               act/unsup
1004 fddinet-default                  act/unsup
1005 trnet-default                    act/unsup

Note: trunk ports (Gi0/1) do NOT appear here — use show interfaces trunk`,
        en: `VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Gi0/5, Gi0/6
10   USERS                            active    Gi0/2
20   SERVERS                          active    Gi0/3
1002 fddi-default                     act/unsup
1003 token-ring-default               act/unsup
1004 fddinet-default                  act/unsup
1005 trnet-default                    act/unsup

Note: trunk ports (Gi0/1) do NOT appear here — use show interfaces trunk`,
      },
      visual: {
        title: { ko: "Access만 brief에 보인다", en: "Only access ports in brief" },
        subtitle: {
          ko: "Gi0/2=VLAN10, Gi0/3=VLAN20. Trunk는 목록에서 빠진다.",
          en: "Gi0/2=VLAN10, Gi0/3=VLAN20. Trunks are omitted from this list.",
        },
        nodes: [
          { id: "pc10", label: "PC10", role: "Gi0/2 · 10", kind: "pc", x: 10, y: 22, tone: "ok" },
          { id: "pc20", label: "PC20", role: "Gi0/3 · 20", kind: "pc", x: 10, y: 62, tone: "ok" },
          { id: "sw1", label: "SW1", role: "brief", kind: "switch", x: 40, y: 42, tone: "active" },
          { id: "r1", label: "R1", role: "trunk hidden", kind: "router", x: 72, y: 42, tone: "mute" },
          { id: "server", label: "SRV", role: "—", kind: "server", x: 92, y: 62, tone: "mute" },
        ],
        links: [
          { from: "pc10", to: "sw1", label: "VLAN10", tone: "ok" },
          { from: "pc20", to: "sw1", label: "VLAN20", tone: "ok" },
          { from: "sw1", to: "r1", label: "not in brief", tone: "mute" },
          { from: "r1", to: "server", tone: "mute" },
        ],
        chips: [
          { label: "VLAN10", value: "Gi0/2" },
          { label: "VLAN20", value: "Gi0/3" },
          { label: "Trunk", value: "hidden" },
        ],
      },
    },
    {
      match: /^show interfaces? trunk$/i,
      aliases: ["show interfaces trunk", "show interface trunk"],
      hint: { ko: "태그 트렁크", en: "Tagged trunk" },
      output: {
        ko: `Port        Mode             Encapsulation  Status        Native vlan
Gi0/1       on               802.1q         trunking      1

Port        Vlans allowed on trunk
Gi0/1       1,10,20

Port        Vlans in spanning tree forwarding state and not pruned
Gi0/1       1,10,20`,
        en: `Port        Mode             Encapsulation  Status        Native vlan
Gi0/1       on               802.1q         trunking      1

Port        Vlans allowed on trunk
Gi0/1       1,10,20

Port        Vlans in spanning tree forwarding state and not pruned
Gi0/1       1,10,20`,
      },
      visual: {
        title: { ko: "Trunk에 태그 프레임", en: "Tagged frames on the trunk" },
        subtitle: {
          ko: "VLAN10·20 프레임이 802.1Q 태그를 달고 Gi0/1을 지난다.",
          en: "VLAN 10 and 20 frames cross Gi0/1 with 802.1Q tags.",
        },
        nodes: [
          { id: "pc10", label: "PC10", role: "untag→10", kind: "pc", x: 10, y: 22, tone: "active" },
          { id: "pc20", label: "PC20", role: "untag→20", kind: "pc", x: 10, y: 62, tone: "active" },
          { id: "sw1", label: "SW1", role: "tagger", kind: "switch", x: 40, y: 42, tone: "active" },
          { id: "r1", label: "R1", role: "dot1q", kind: "router", x: 72, y: 42, tone: "ok" },
          { id: "server", label: "SRV", role: "—", kind: "server", x: 92, y: 62, tone: "mute" },
        ],
        links: [
          { from: "pc10", to: "sw1", label: "access", tone: "ok" },
          { from: "pc20", to: "sw1", label: "access", tone: "ok" },
          { from: "sw1", to: "r1", label: "802.1Q", tone: "ok" },
          { from: "r1", to: "server", tone: "mute" },
        ],
        packets: [
          { from: "pc10", to: "sw1", label: "untagged", style: "unicast" },
          { from: "sw1", to: "r1", label: "tag 10", style: "tunnel", delayMs: 400 },
          { from: "pc20", to: "sw1", label: "untagged", style: "unicast", delayMs: 200 },
          { from: "sw1", to: "r1", label: "tag 20", style: "tunnel", delayMs: 650 },
        ],
        chips: [
          { label: "Gi0/1", value: "trunking" },
          { label: "Allowed", value: "1,10,20" },
          { label: "Native", value: "1" },
        ],
      },
    },
    {
      match: /^show interfaces? g(?:i|igabitethernet)?0\/1 switchport$/i,
      aliases: [
        "show interfaces g0/1 switchport",
        "show interface g0/1 switchport",
        "show interfaces gi0/1 switchport",
      ],
      hint: { ko: "포트 모드 상세", en: "Port mode detail" },
      output: {
        ko: `Name: Gi0/1
Switchport: Enabled
Administrative Mode: trunk
Operational Mode: trunk
Administrative Trunking Encapsulation: dot1q
Operational Trunking Encapsulation: dot1q
Negotiation of Trunking: Off
Access Mode VLAN: 1 (default)
Trunking Native Mode VLAN: 1 (default)
Trunking VLANs Enabled: 1,10,20
Voice VLAN: none`,
        en: `Name: Gi0/1
Switchport: Enabled
Administrative Mode: trunk
Operational Mode: trunk
Administrative Trunking Encapsulation: dot1q
Operational Trunking Encapsulation: dot1q
Negotiation of Trunking: Off
Access Mode VLAN: 1 (default)
Trunking Native Mode VLAN: 1 (default)
Trunking VLANs Enabled: 1,10,20
Voice VLAN: none`,
      },
      visual: {
        title: { ko: "Admin = Oper = trunk", en: "Admin = Oper = trunk" },
        subtitle: {
          ko: "mode trunk + nonegotiate면 DTP 없이 고정 트렁크다.",
          en: "mode trunk + nonegotiate locks trunk without DTP.",
        },
        nodes: [
          { id: "pc10", label: "PC10", role: "access", kind: "pc", x: 10, y: 22, tone: "mute" },
          { id: "pc20", label: "PC20", role: "access", kind: "pc", x: 10, y: 62, tone: "mute" },
          { id: "sw1", label: "SW1", role: "Gi0/1 trunk", kind: "switch", x: 40, y: 42, tone: "active" },
          { id: "r1", label: "R1", role: "subif peer", kind: "router", x: 72, y: 42, tone: "ok" },
          { id: "server", label: "SRV", role: "—", kind: "server", x: 92, y: 62, tone: "mute" },
        ],
        links: [
          { from: "pc10", to: "sw1", tone: "mute" },
          { from: "pc20", to: "sw1", tone: "mute" },
          { from: "sw1", to: "r1", label: "oper trunk", tone: "ok" },
          { from: "r1", to: "server", tone: "mute" },
        ],
        packets: [
          { from: "sw1", to: "r1", label: "dot1q", style: "tunnel" },
        ],
        chips: [
          { label: "Admin", value: "trunk" },
          { label: "Oper", value: "trunk" },
          { label: "Encap", value: "dot1q" },
        ],
      },
    },
    {
      match: /^show ip (?:int(?:erface)? )?brief$/i,
      aliases: ["show ip interface brief", "show ip int brief"],
      hint: { ko: "라우터 서브인터페이스", en: "Router subinterfaces" },
      output: {
        ko: `R1# show ip interface brief
Interface                  IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0         unassigned      YES NVRAM  up                    up
GigabitEthernet0/0.10      10.10.10.1      YES NVRAM  up                    up
GigabitEthernet0/0.20      10.10.20.1      YES NVRAM  up                    up

Each subinterface needs: encapsulation dot1Q <vlan> + ip address + no shutdown`,
        en: `R1# show ip interface brief
Interface                  IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0         unassigned      YES NVRAM  up                    up
GigabitEthernet0/0.10      10.10.10.1      YES NVRAM  up                    up
GigabitEthernet0/0.20      10.10.20.1      YES NVRAM  up                    up

Each subinterface needs: encapsulation dot1Q <vlan> + ip address + no shutdown`,
      },
      visual: {
        title: { ko: "RoAS = g0/0.10 + g0/0.20", en: "RoAS = g0/0.10 + g0/0.20" },
        subtitle: {
          ko: "물리 g0/0은 IP 없고, 서브인터페이스가 VLAN별 게이트웨이다.",
          en: "Physical g0/0 has no IP; subinterfaces are per-VLAN gateways.",
        },
        nodes: [
          { id: "pc10", label: "PC10", role: ".10 → .1", kind: "pc", x: 10, y: 22, tone: "ok" },
          { id: "pc20", label: "PC20", role: ".20 → .1", kind: "pc", x: 10, y: 62, tone: "ok" },
          { id: "sw1", label: "SW1", role: "trunk", kind: "switch", x: 40, y: 42, tone: "ok" },
          { id: "r1", label: "R1", role: ".10 / .20", kind: "router", x: 72, y: 42, tone: "active" },
          { id: "server", label: "SRV", role: "VLAN20", kind: "server", x: 92, y: 62, tone: "ok" },
        ],
        links: [
          { from: "pc10", to: "sw1", label: "10", tone: "ok" },
          { from: "pc20", to: "sw1", label: "20", tone: "ok" },
          { from: "sw1", to: "r1", label: ".10+.20", tone: "ok" },
          { from: "r1", to: "server", label: "g0/0.20", tone: "ok" },
        ],
        chips: [
          { label: "g0/0.10", value: "10.10.10.1" },
          { label: "g0/0.20", value: "10.10.20.1" },
          { label: "g0/0", value: "no IP" },
        ],
      },
    },
    {
      match: /^demo inter-vlan$/i,
      aliases: ["demo inter-vlan"],
      hint: { ko: "VLAN 간 라우팅", en: "Inter-VLAN routing" },
      output: {
        ko: `DEMO: PC10 (10.10.10.10) pings PC20 (10.10.20.20)
1) Frame stays untagged on access Gi0/2 (VLAN 10)
2) SW1 tags VLAN 10 on trunk Gi0/1 → R1 g0/0.10
3) R1 routes IP to g0/0.20, retags VLAN 20
4) SW1 untags toward PC20 on access Gi0/3

Without a router (or MLS/SVI), VLAN 10 never reaches VLAN 20.`,
        en: `DEMO: PC10 (10.10.10.10) pings PC20 (10.10.20.20)
1) Frame stays untagged on access Gi0/2 (VLAN 10)
2) SW1 tags VLAN 10 on trunk Gi0/1 → R1 g0/0.10
3) R1 routes IP to g0/0.20, retags VLAN 20
4) SW1 untags toward PC20 on access Gi0/3

Without a router (or MLS/SVI), VLAN 10 never reaches VLAN 20.`,
      },
      visual: {
        title: { ko: "인터-VLAN = 라우터가 건넌다", en: "Inter-VLAN = router crosses" },
        subtitle: {
          ko: "태그 10 → R1 라우팅 → 태그 20 → PC20.",
          en: "Tag 10 → R1 routes → tag 20 → PC20.",
        },
        nodes: [
          { id: "pc10", label: "PC10", role: "src .10", kind: "pc", x: 10, y: 22, tone: "active" },
          { id: "pc20", label: "PC20", role: "dst .20", kind: "pc", x: 10, y: 62, tone: "ok" },
          { id: "sw1", label: "SW1", role: "tag/untag", kind: "switch", x: 40, y: 42, tone: "active" },
          { id: "r1", label: "R1", role: "L3 cross", kind: "router", x: 72, y: 42, tone: "active" },
          { id: "server", label: "SRV", role: "same 20", kind: "server", x: 92, y: 62, tone: "mute" },
        ],
        links: [
          { from: "pc10", to: "sw1", label: "VLAN10", tone: "ok" },
          { from: "sw1", to: "r1", label: "tag 10→20", tone: "ok" },
          { from: "sw1", to: "pc20", label: "VLAN20", tone: "ok" },
          { from: "r1", to: "server", tone: "mute" },
        ],
        packets: [
          { from: "pc10", to: "sw1", label: "ICMP", style: "unicast" },
          { from: "sw1", to: "r1", label: "tag 10", style: "tunnel", delayMs: 350 },
          { from: "r1", to: "sw1", label: "tag 20", style: "tunnel", delayMs: 700 },
          { from: "sw1", to: "pc20", label: "untag", style: "unicast", delayMs: 1000 },
        ],
        chips: [
          { label: "Path", value: "RoAS" },
          { label: "In", value: "VLAN10" },
          { label: "Out", value: "VLAN20" },
        ],
      },
    },
  ],
};
