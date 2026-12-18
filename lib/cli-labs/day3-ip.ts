import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  title: { ko: "IPv4 경로 실험실", en: "IPv4 path lab" },
  subtitle: {
    ko: "PC—SW—R1—클라우드(8.8.8.8). 인터페이스와 핑·트레이스를 본다.",
    en: "PC—SW—R1—cloud (8.8.8.8). Watch interfaces, ping, and traceroute.",
  },
  nodes: [
    { id: "pc", label: "PC1", role: "192.168.10.10", kind: "pc", x: 12, y: 40 },
    { id: "sw", label: "SW1", role: "L2", kind: "switch", x: 36, y: 40, tone: "ok" },
    { id: "r1", label: "R1", role: "GW .1", kind: "router", x: 62, y: 40, tone: "ok" },
    { id: "cloud", label: "8.8.8.8", role: "Internet", kind: "cloud", x: 88, y: 40 },
  ],
  links: [
    { from: "pc", to: "sw", label: "LAN", tone: "ok" },
    { from: "sw", to: "r1", label: "g0/0", tone: "ok" },
    { from: "r1", to: "cloud", label: "g0/1", tone: "ok" },
  ],
  chips: [
    { label: "LAN", value: "192.168.10.0/24" },
    { label: "WAN", value: "203.0.113.0/30" },
  ],
};

export const day3IpLab: CliLabSpec = {
  id: "day3-ip",
  prompt: "R1#",
  title: {
    ko: "3일차 코드랩 — 인터페이스·경로·핑·트레이스",
    en: "Day 3 Code Lab — interfaces, routes, ping, traceroute",
  },
  intro: {
    ko: "brief와 connected 경로를 확인한 뒤 ping·traceroute로 패킷이 홉을 넘는 모습을 본다. no shutdown으로 up/up도 연습한다.",
    en: "Check brief and connected routes, then watch ping and traceroute hop. Practice up/up with no shutdown.",
  },
  starter: [
    "show ip interface brief",
    "show ip route connected",
    "ping 192.168.10.2",
    "traceroute 8.8.8.8",
    "interface g0/0 no shutdown",
  ],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input. 시작 버튼의 명령만 연습한다.",
    en: "% Invalid input. Practice the starter buttons.",
  },
  commands: [
    {
      match: /^show ip (?:int(?:erface)? )?brief$/i,
      aliases: ["show ip interface brief", "show ip int brief"],
      hint: { ko: "인터페이스 요약", en: "Interface summary" },
      output: {
        ko: `Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.10.1    YES NVRAM  up                    up
GigabitEthernet0/1     203.0.113.1     YES NVRAM  up                    up
Loopback0              10.255.0.1      YES NVRAM  up                    up
GigabitEthernet0/2     unassigned      YES unset  administratively down down`,
        en: `Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.10.1    YES NVRAM  up                    up
GigabitEthernet0/1     203.0.113.1     YES NVRAM  up                    up
Loopback0              10.255.0.1      YES NVRAM  up                    up
GigabitEthernet0/2     unassigned      YES unset  administratively down down`,
      },
      visual: {
        title: { ko: "up/up vs administratively down", en: "up/up vs administratively down" },
        subtitle: {
          ko: "g0/0·g0/1은 살아 있고 g0/2는 관리자가 끈 상태다.",
          en: "g0/0 and g0/1 are live; g0/2 is admin-down.",
        },
        nodes: [
          { id: "pc", label: "PC1", role: ".10", kind: "pc", x: 12, y: 40, tone: "ok" },
          { id: "sw", label: "SW1", role: "L2", kind: "switch", x: 36, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "g0/0·g0/1 up", kind: "router", x: 62, y: 40, tone: "active" },
          { id: "cloud", label: "8.8.8.8", role: "via g0/1", kind: "cloud", x: 88, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc", to: "sw", tone: "ok" },
          { from: "sw", to: "r1", label: "g0/0 up", tone: "ok" },
          { from: "r1", to: "cloud", label: "g0/1 up", tone: "ok" },
        ],
        chips: [
          { label: "g0/0", value: "up/up" },
          { label: "g0/1", value: "up/up" },
          { label: "g0/2", value: "admin down" },
        ],
      },
    },
    {
      match: /^show ip route(?: connected)?$/i,
      aliases: ["show ip route connected", "show ip route"],
      hint: { ko: "연결된 네트워크", en: "Connected networks" },
      output: {
        ko: `Codes: C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF

Gateway of last resort is not set

C        192.168.10.0/24 is directly connected, GigabitEthernet0/0
C        203.0.113.0/30 is directly connected, GigabitEthernet0/1
C        10.255.0.1/32 is directly connected, Loopback0`,
        en: `Codes: C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF

Gateway of last resort is not set

C        192.168.10.0/24 is directly connected, GigabitEthernet0/0
C        203.0.113.0/30 is directly connected, GigabitEthernet0/1
C        10.255.0.1/32 is directly connected, Loopback0`,
      },
      visual: {
        title: { ko: "C = 직접 연결", en: "C = directly connected" },
        subtitle: {
          ko: "라우터는 붙어 있는 서브넷만 C로 안다.",
          en: "The router only knows attached subnets as C.",
        },
        nodes: [
          { id: "pc", label: "PC1", role: "10/24", kind: "pc", x: 12, y: 40, tone: "ok" },
          { id: "sw", label: "SW1", role: "same LAN", kind: "switch", x: 36, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "two C nets", kind: "router", x: 62, y: 40, tone: "active" },
          { id: "cloud", label: "WAN", role: "113.0/30", kind: "cloud", x: 88, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc", to: "sw", label: "10/24", tone: "ok" },
          { from: "sw", to: "r1", label: "C g0/0", tone: "ok" },
          { from: "r1", to: "cloud", label: "C g0/1", tone: "ok" },
        ],
        packets: [
          { from: "r1", to: "sw", label: "C LAN", style: "control" },
          { from: "r1", to: "cloud", label: "C WAN", style: "control", delayMs: 300 },
        ],
        chips: [
          { label: "C", value: "192.168.10.0/24" },
          { label: "C", value: "203.0.113.0/30" },
        ],
      },
    },
    {
      match: /^ping\s+192\.168\.10\.2$/i,
      aliases: ["ping 192.168.10.2"],
      hint: { ko: "같은 LAN 핑", en: "Same-LAN ping" },
      output: {
        ko: `Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 192.168.10.2, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/4 ms`,
        en: `Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 192.168.10.2, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/4 ms`,
      },
      visual: {
        title: { ko: "핑 = ICMP 왕복", en: "Ping = ICMP round trip" },
        subtitle: {
          ko: "같은 서브넷이면 스위치만 지나 유니캐스트로 왕복한다.",
          en: "Same subnet: unicast echo and reply across the switch only.",
        },
        nodes: [
          { id: "pc", label: "PC1", role: ".10 echo", kind: "pc", x: 12, y: 40, tone: "active" },
          { id: "sw", label: "SW1", role: "L2 forward", kind: "switch", x: 36, y: 40, tone: "active" },
          { id: "r1", label: "R1", role: ".1 (quiet)", kind: "router", x: 62, y: 40, tone: "mute" },
          { id: "pc2", label: "PC2", role: ".2 reply", kind: "pc", x: 36, y: 72, tone: "ok" },
          { id: "cloud", label: "8.8.8.8", role: "—", kind: "cloud", x: 88, y: 40, tone: "mute" },
        ],
        links: [
          { from: "pc", to: "sw", label: "echo", tone: "ok" },
          { from: "sw", to: "pc2", label: "same VLAN", tone: "ok" },
          { from: "sw", to: "r1", tone: "mute" },
          { from: "r1", to: "cloud", tone: "mute" },
        ],
        packets: [
          { from: "pc", to: "sw", label: "ICMP echo", style: "unicast" },
          { from: "sw", to: "pc2", label: "echo", style: "unicast", delayMs: 350 },
          { from: "pc2", to: "sw", label: "reply", style: "unicast", delayMs: 700 },
          { from: "sw", to: "pc", label: "!!!!!", style: "unicast", delayMs: 1000 },
        ],
        chips: [
          { label: "Target", value: "192.168.10.2" },
          { label: "Result", value: "5/5" },
        ],
      },
    },
    {
      match: /^traceroute\s+8\.8\.8\.8$/i,
      aliases: ["traceroute 8.8.8.8", "tracert 8.8.8.8"],
      hint: { ko: "홉마다 TTL", en: "TTL per hop" },
      output: {
        ko: `Type escape sequence to abort.
Tracing the route to 8.8.8.8
VRF info: (vrf in name/id, vrf out name/id)
  1 192.168.10.1 1 msec 1 msec 1 msec
  2 203.0.113.2 4 msec 3 msec 4 msec
  3 8.8.8.8 12 msec 11 msec 12 msec`,
        en: `Type escape sequence to abort.
Tracing the route to 8.8.8.8
VRF info: (vrf in name/id, vrf out name/id)
  1 192.168.10.1 1 msec 1 msec 1 msec
  2 203.0.113.2 4 msec 3 msec 4 msec
  3 8.8.8.8 12 msec 11 msec 12 msec`,
      },
      visual: {
        title: { ko: "트레이스 = 홉 패킷", en: "Traceroute = hop packets" },
        subtitle: {
          ko: "TTL 1 → R1, TTL 2 → WAN, TTL 3 → 8.8.8.8.",
          en: "TTL 1 → R1, TTL 2 → WAN edge, TTL 3 → 8.8.8.8.",
        },
        nodes: [
          { id: "pc", label: "PC1", role: "probe", kind: "pc", x: 12, y: 40, tone: "active" },
          { id: "sw", label: "SW1", role: "hop path", kind: "switch", x: 36, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "hop 1", kind: "router", x: 62, y: 40, tone: "active" },
          { id: "cloud", label: "8.8.8.8", role: "hop 3", kind: "cloud", x: 88, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc", to: "sw", label: "TTL↑", tone: "ok" },
          { from: "sw", to: "r1", label: "hop 1", tone: "ok" },
          { from: "r1", to: "cloud", label: "hop 2→3", tone: "ok" },
        ],
        packets: [
          { from: "pc", to: "sw", label: "TTL 1", style: "unicast" },
          { from: "sw", to: "r1", label: "hop 1", style: "unicast", delayMs: 300 },
          { from: "r1", to: "pc", label: "time-exceeded", style: "control", delayMs: 550 },
          { from: "pc", to: "sw", label: "TTL 2", style: "unicast", delayMs: 900 },
          { from: "sw", to: "r1", label: "→WAN", style: "unicast", delayMs: 1100 },
          { from: "r1", to: "cloud", label: "hop 3", style: "unicast", delayMs: 1400 },
        ],
        chips: [
          { label: "Hop 1", value: "192.168.10.1" },
          { label: "Hop 3", value: "8.8.8.8" },
        ],
      },
    },
    {
      match: /^(?:interface\s+g0\/0\s+)?no\s+shutdown$|^interface\s+g0\/0\s+no\s+shutdown$/i,
      aliases: ["interface g0/0 no shutdown", "no shutdown"],
      hint: { ko: "관리 down 해제", en: "Clear admin-down" },
      output: {
        ko: `R1(config)# interface GigabitEthernet0/0
R1(config-if)# no shutdown
R1(config-if)#
%LINK-3-UPDOWN: Interface GigabitEthernet0/0, changed state to up
%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0, changed state to up

GigabitEthernet0/0 is up, line protocol is up`,
        en: `R1(config)# interface GigabitEthernet0/0
R1(config-if)# no shutdown
R1(config-if)#
%LINK-3-UPDOWN: Interface GigabitEthernet0/0, changed state to up
%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0, changed state to up

GigabitEthernet0/0 is up, line protocol is up`,
      },
      visual: {
        title: { ko: "no shutdown → up/up", en: "no shutdown → up/up" },
        subtitle: {
          ko: "administratively down이 풀리면 링크와 프로토콜이 살아난다.",
          en: "Clearing admin-down brings link and line protocol up.",
        },
        nodes: [
          { id: "pc", label: "PC1", role: "LAN awake", kind: "pc", x: 12, y: 40, tone: "ok" },
          { id: "sw", label: "SW1", role: "link up", kind: "switch", x: 36, y: 40, tone: "ok" },
          { id: "r1", label: "R1", role: "g0/0 UP", kind: "router", x: 62, y: 40, tone: "active" },
          { id: "cloud", label: "8.8.8.8", role: "reachable", kind: "cloud", x: 88, y: 40, tone: "ok" },
        ],
        links: [
          { from: "pc", to: "sw", tone: "ok" },
          { from: "sw", to: "r1", label: "was down→up", tone: "ok" },
          { from: "r1", to: "cloud", tone: "ok" },
        ],
        packets: [
          { from: "sw", to: "r1", label: "link up", style: "control" },
          { from: "r1", to: "sw", label: "line proto", style: "control", delayMs: 400 },
        ],
        chips: [
          { label: "Before", value: "admin down" },
          { label: "After", value: "up/up" },
        ],
      },
    },
  ],
};
