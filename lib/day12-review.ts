export type ReviewQuestion = {
  id: string;
  prompt: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: { ko: string; en: string };
};

export const reviewLines = {
  ko: [
    "L3 스위치 물리 포트에 IP를 넣으려면 먼저 no switchport. SVI 사이 라우팅은 전역 ip routing.",
    "구형 STP 802.1D 간접 장애: Max Age 20 + Listening 15 + Learning 15 = 50초.",
    "이웃의 관리 IP, OS, 포트 능력은 show lldp neighbors detail. 요약 show lldp neighbors로는 부족하다.",
    "BSS는 AP 하나, BSSID는 그 AP의 무선 MAC, ESS는 같은 SSID로 로밍하는 AP 묶음.",
    "IPv6 정적 라우트에서 Next-Hop이 Link-Local(FE80::)이면 출구 인터페이스를 같이 적는다.",
    "TCP 연결은 SYN → SYN-ACK → ACK.",
    "유효 호스트 500대는 2^9=512가 필요해 /23. /22는 1022로 넓다.",
    "EUI-64는 MAC 가운데 FF:FE를 넣고 첫 바이트 U/L 비트를 뒤집는다. 00→02, 08→0A.",
    "1:1 링크에서 OSPF DR/BDR을 없애려면 ip ospf network point-to-point.",
    "Static NAT 1:1은 ip nat inside source static <사설> <공인>.",
  ],
  en: [
    "A routed L3 switch port needs no switchport before the IP. SVI routing needs global ip routing.",
    "Classic 802.1D indirect failure: Max Age 20 + Listening 15 + Learning 15 = 50 seconds.",
    "Management IP, OS, and port capabilities need show lldp neighbors detail, not the summary.",
    "BSS is one AP, BSSID is that AP's wireless MAC, and ESS is the same SSID across APs for roaming.",
    "An IPv6 static route whose next hop is link-local (FE80::) must name the exit interface too.",
    "TCP setup is SYN, then SYN-ACK, then ACK.",
    "500 usable hosts need 512 addresses, so /23. /22 has 1022 and is wider than needed.",
    "EUI-64 inserts FF:FE in the MAC and flips the U/L bit. 00 becomes 02, and 08 becomes 0A.",
    "Skip DR/BDR on a 1:1 link with ip ospf network point-to-point.",
    "Static NAT 1:1 is ip nat inside source static <private> <public>.",
  ],
};

export const reviewQuestions: ReviewQuestion[] = [
  {
    id: "no-switchport",
    prompt:
      "An engineer is configuring GigabitEthernet0/1 on a Cisco Catalyst Layer 3 switch to connect directly to an upstream edge router. The engineer attempts to assign an IP address using ip address 10.1.1.1 255.255.255.252, but the switch rejects the command. Which command must be configured on interface Gi0/1 first?",
    choices: ["ip routing", "no switchport", "switchport mode trunk", "no shutdown"],
    answer: 1,
    why: {
      ko: "물리 포트를 라우티드 포트로 바꾸려면 no switchport가 먼저다. ip routing은 SVI 사이 라우팅용이고, trunk는 IP를 받지 않는다.",
      en: "A physical port becomes a routed port only after no switchport. ip routing is for SVIs, and a trunk does not take that IP.",
    },
  },
  {
    id: "stp-50",
    prompt:
      "A network running classic IEEE 802.1D STP with default timers experiences an indirect link failure. A blocked port must transition to Forwarding. What is the total convergence time typically required?",
    choices: ["15 seconds", "20 seconds", "30 seconds", "50 seconds"],
    answer: 3,
    why: {
      ko: "간접 장애는 Max Age 20초에 Listening 15초와 Learning 15초를 더해 50초다.",
      en: "An indirect failure waits Max Age 20 plus Listening 15 plus Learning 15, which is 50 seconds.",
    },
  },
  {
    id: "lldp-detail",
    prompt:
      "LLDP is enabled toward a non-Cisco neighbor. Which command shows the neighbor's management IPv4/IPv6 address, OS version, and port capabilities?",
    choices: ["show lldp neighbors", "show lldp interface", "show lldp neighbors detail", "show cdp neighbors detail"],
    answer: 2,
    why: {
      ko: "요약은 이름과 포트만 보여 준다. 관리 주소와 OS, 능력은 detail이다. CDP detail은 시스코 이웃용이다.",
      en: "The summary shows the name and port. Address, OS, and capabilities are on detail. CDP detail is for a Cisco neighbor.",
    },
  },
  {
    id: "ess",
    prompt:
      "Ten lightweight APs, one WLC, and one SSID let users roam the campus without disconnecting. Which term is this deployment?",
    choices: ["Basic Service Set (BSS)", "Extended Service Set (ESS)", "Basic Service Set Identifier (BSSID)", "Independent Basic Service Set (IBSS)"],
    answer: 1,
    why: {
      ko: "같은 SSID로 이어진 AP 묶음이 ESS다. BSS는 AP 하나, BSSID는 그 AP의 무선 MAC, IBSS는 AP 없는 애드혹이다.",
      en: "Several APs sharing one SSID are an ESS. A BSS is one AP, a BSSID is that AP's wireless MAC, and an IBSS has no AP.",
    },
  },
  {
    id: "ipv6-ll",
    prompt:
      "R1 needs an IPv6 static route to 2001:DB8:20::/64. The neighbor link-local address is FE80::2 on GigabitEthernet0/0. Which command is correct?",
    choices: [
      "ip route 2001:DB8:20::/64 FE80::2",
      "ipv6 route 2001:DB8:20::/64 FE80::2",
      "ipv6 route 2001:DB8:20::/64 gigabitethernet0/0 FE80::2",
      "ipv6 route 2001:DB8:20::/64 gigabitethernet0/0",
    ],
    answer: 2,
    why: {
      ko: "IPv6 정적은 ipv6 route다. Link-Local next hop은 출구 인터페이스 없이는 어느 링크로 나갈지 모른다.",
      en: "The command is ipv6 route. A link-local next hop is not unique until the exit interface is named.",
    },
  },
];
