import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  title: { ko: "IPv6 이웃 실험실", en: "IPv6 neighbor lab" },
  subtitle: {
    ko: "PC1—R1—PC2. unicast-routing이 켜져야 RA가 나간다.",
    en: "PC1—R1—PC2. RA only flows after unicast-routing is on.",
  },
  nodes: [
    { id: "pc1", label: "PC1", role: "2001:db8:1::10", kind: "pc", x: 14, y: 40 },
    { id: "r1", label: "R1", role: "::1 / RA", kind: "router", x: 50, y: 40, tone: "ok" },
    { id: "pc2", label: "PC2", role: "2001:db8:1::2", kind: "pc", x: 86, y: 40 },
  ],
  links: [
    { from: "pc1", to: "r1", label: "g0/0", tone: "ok" },
    { from: "r1", to: "pc2", label: "g0/1", tone: "ok" },
  ],
  chips: [
    { label: "Prefix", value: "2001:db8:1::/64" },
    { label: "Routing", value: "off→on" },
  ],
};

export const day4Ipv6Lab: CliLabSpec = {
  id: "day4-ipv6",
  prompt: "R1#",
  title: {
    ko: "4일차 코드랩 — IPv6 라우팅·NDP·핑",
    en: "Day 4 Code Lab — IPv6 routing, NDP, ping",
  },
  intro: {
    ko: "ipv6 unicast-routing으로 RA를 켠 뒤, 인터페이스·이웃·경로를 보고 ::2로 핑한다.",
    en: "Turn on RA with ipv6 unicast-routing, then inspect interfaces, neighbors, routes, and ping ::2.",
  },
  starter: [
    "ipv6 unicast-routing",
    "show ipv6 interface brief",
    "show ipv6 neighbors",
    "show ipv6 route",
    "ping 2001:db8:1::2",
  ],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input. 시작 버튼의 명령만 연습한다.",
    en: "% Invalid input. Practice the starter buttons.",
  },
  commands: [
    {
      match: /^ipv6 unicast-routing$/i,
      aliases: ["ipv6 unicast-routing"],
      hint: { ko: "전역 IPv6 전달·RA", en: "Global IPv6 forward & RA" },
      output: {
        ko: `R1(config)# ipv6 unicast-routing
R1(config)#
* ICMPv6 RA will now be sent on interfaces with ipv6 address
* IPv6 forwarding between interfaces is enabled

Without this line: no RA, no routing between IPv6 interfaces.`,
        en: `R1(config)# ipv6 unicast-routing
R1(config)#
* ICMPv6 RA will now be sent on interfaces with ipv6 address
* IPv6 forwarding between interfaces is enabled

Without this line: no RA, no routing between IPv6 interfaces.`,
      },
      visual: {
        title: { ko: "RA가 프리픽스를 알린다", en: "RA announces the prefix" },
        subtitle: {
          ko: "unicast-routing ON → ICMPv6 RA(type 134)가 PC로 퍼진다.",
          en: "unicast-routing ON → ICMPv6 RA (type 134) fans out to PCs.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "hears RA", kind: "pc", x: 14, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "RA source", kind: "router", x: 50, y: 40, tone: "active" },
          { id: "pc2", label: "PC2", role: "hears RA", kind: "pc", x: 86, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc1", to: "r1", label: "RA →", tone: "ok" },
          { from: "r1", to: "pc2", label: "→ RA", tone: "ok" },
        ],
        packets: [
          { from: "r1", to: "pc1", label: "RA 134", style: "control" },
          { from: "r1", to: "pc2", label: "RA 134", style: "control", delayMs: 250 },
        ],
        chips: [
          { label: "Cmd", value: "unicast-routing" },
          { label: "RA", value: "ON" },
          { label: "Prefix", value: "/64" },
        ],
      },
    },
    {
      match: /^show ipv6 (?:int(?:erface)? )?brief$/i,
      aliases: ["show ipv6 interface brief", "show ipv6 int brief"],
      hint: { ko: "IPv6 주소 요약", en: "IPv6 address summary" },
      output: {
        ko: `Interface           Status    Protocol IPv6 Address
GigabitEthernet0/0  up        up       FE80::1
                                       2001:DB8:1::1
GigabitEthernet0/1  up        up       FE80::2
                                       2001:DB8:1::1
Loopback0           up        up       FE80::A
                                       2001:DB8:FFFF::1`,
        en: `Interface           Status    Protocol IPv6 Address
GigabitEthernet0/0  up        up       FE80::1
                                       2001:DB8:1::1
GigabitEthernet0/1  up        up       FE80::2
                                       2001:DB8:1::1
Loopback0           up        up       FE80::A
                                       2001:DB8:FFFF::1`,
      },
      visual: {
        ...idle,
        title: { ko: "Link-Local + Global", en: "Link-Local + Global" },
        subtitle: {
          ko: "FE80은 같은 링크, 2001:db8은 전역 유니캐스트.",
          en: "FE80 stays on-link; 2001:db8 is global unicast.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "::10", kind: "pc", x: 14, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "::1 + FE80", kind: "router", x: 50, y: 40, tone: "active" },
          { id: "pc2", label: "PC2", role: "::2", kind: "pc", x: 86, y: 40, tone: "ok" },
        ],
        chips: [
          { label: "g0/0", value: "up/up" },
          { label: "GUA", value: "2001:db8:1::1" },
          { label: "LL", value: "FE80::1" },
        ],
      },
    },
    {
      match: /^show ipv6 neighbors?$/i,
      aliases: ["show ipv6 neighbors", "show ipv6 neighbor"],
      hint: { ko: "NS/NA 이웃 캐시", en: "NS/NA neighbor cache" },
      output: {
        ko: `IPv6 Address                              Age Link-layer Addr State Interface
2001:DB8:1::10                              1 000c.29aa.1111  REACH Gi0/0
FE80::10                                    1 000c.29aa.1111  REACH Gi0/0
2001:DB8:1::2                               0 000c.29bb.2222  REACH Gi0/1
FE80::2                                     0 000c.29bb.2222  REACH Gi0/1

NS (135) asks → NA (136) answers — IPv6's ARP`,
        en: `IPv6 Address                              Age Link-layer Addr State Interface
2001:DB8:1::10                              1 000c.29aa.1111  REACH Gi0/0
FE80::10                                    1 000c.29aa.1111  REACH Gi0/0
2001:DB8:1::2                               0 000c.29bb.2222  REACH Gi0/1
FE80::2                                     0 000c.29bb.2222  REACH Gi0/1

NS (135) asks → NA (136) answers — IPv6's ARP`,
      },
      visual: {
        title: { ko: "NS 질문 → NA 답", en: "NS ask → NA answer" },
        subtitle: {
          ko: "R1이 PC2의 MAC을 NS로 묻고 NA로 받는다.",
          en: "R1 asks for PC2's MAC with NS and learns it from NA.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "REACH", kind: "pc", x: 14, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "NS sender", kind: "router", x: 50, y: 40, tone: "active" },
          { id: "pc2", label: "PC2", role: "NA reply", kind: "pc", x: 86, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc1", to: "r1", label: "cached", tone: "ok" },
          { from: "r1", to: "pc2", label: "NS/NA", tone: "ok" },
        ],
        packets: [
          { from: "r1", to: "pc2", label: "NS 135", style: "control" },
          { from: "pc2", to: "r1", label: "NA 136", style: "unicast", delayMs: 500 },
        ],
        chips: [
          { label: "::2", value: "REACH" },
          { label: "MAC", value: "000c.29bb.2222" },
        ],
      },
    },
    {
      match: /^show ipv6 route$/i,
      aliases: ["show ipv6 route"],
      hint: { ko: "IPv6 라우팅 테이블", en: "IPv6 routing table" },
      output: {
        ko: `IPv6 Routing Table - default - 4 entries
Codes: C - Connected, L - Local, S - Static, O - OSPF

C   2001:DB8:1::/64 [0/0]
     via GigabitEthernet0/0, directly connected
L   2001:DB8:1::1/128 [0/0]
     via GigabitEthernet0/0, receive
C   2001:DB8:2::/64 [0/0]
     via GigabitEthernet0/1, directly connected
L   FE80::/10 [0/0]
     via Null0, receive`,
        en: `IPv6 Routing Table - default - 4 entries
Codes: C - Connected, L - Local, S - Static, O - OSPF

C   2001:DB8:1::/64 [0/0]
     via GigabitEthernet0/0, directly connected
L   2001:DB8:1::1/128 [0/0]
     via GigabitEthernet0/0, receive
C   2001:DB8:2::/64 [0/0]
     via GigabitEthernet0/1, directly connected
L   FE80::/10 [0/0]
     via Null0, receive`,
      },
      visual: {
        title: { ko: "C·L 경로", en: "C and L routes" },
        subtitle: {
          ko: "Connected /64와 Local /128이 테이블에 앉는다.",
          en: "Connected /64 and Local /128 sit in the table.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "db8:1", kind: "pc", x: 14, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "C + L", kind: "router", x: 50, y: 40, tone: "active" },
          { id: "pc2", label: "PC2", role: "db8:1", kind: "pc", x: 86, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc1", to: "r1", label: "C /64", tone: "ok" },
          { from: "r1", to: "pc2", label: "C /64", tone: "ok" },
        ],
        packets: [
          { from: "r1", to: "pc1", label: "C", style: "control" },
          { from: "r1", to: "pc2", label: "C", style: "control", delayMs: 280 },
        ],
        chips: [
          { label: "C", value: "2001:db8:1::/64" },
          { label: "L", value: "::1/128" },
        ],
      },
    },
    {
      match: /^ping\s+2001:db8:1::2$/i,
      aliases: ["ping 2001:db8:1::2"],
      hint: { ko: "IPv6 핑", en: "IPv6 ping" },
      output: {
        ko: `Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 2001:DB8:1::2, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms`,
        en: `Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 2001:DB8:1::2, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms`,
      },
      visual: {
        title: { ko: "IPv6 핑 왕복", en: "IPv6 ping round trip" },
        subtitle: {
          ko: "NDP로 MAC을 안 뒤 ICMPv6 echo가 PC2까지 간다.",
          en: "After NDP knows the MAC, ICMPv6 echo reaches PC2.",
        },
        nodes: [
          { id: "pc1", label: "PC1", role: "echo src", kind: "pc", x: 14, y: 40, tone: "active" },
          { id: "r1", label: "R1", role: "forward", kind: "router", x: 50, y: 40, tone: "active" },
          { id: "pc2", label: "PC2", role: "::2", kind: "pc", x: 86, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc1", to: "r1", label: "echo", tone: "ok" },
          { from: "r1", to: "pc2", label: "echo→reply", tone: "ok" },
        ],
        packets: [
          { from: "pc1", to: "r1", label: "ICMPv6", style: "unicast" },
          { from: "r1", to: "pc2", label: "echo", style: "unicast", delayMs: 400 },
          { from: "pc2", to: "r1", label: "reply", style: "unicast", delayMs: 800 },
          { from: "r1", to: "pc1", label: "!!!!!", style: "unicast", delayMs: 1100 },
        ],
        chips: [
          { label: "Target", value: "2001:db8:1::2" },
          { label: "Result", value: "5/5" },
        ],
      },
    },
  ],
};
