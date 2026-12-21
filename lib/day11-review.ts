export type ReviewQuestion = {
  id: string;
  prompt: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: { ko: string; en: string };
};

export const reviewLines = {
  ko: [
    "Inter-VLAN: RoAS 서브인터페이스는 encapsulation dot1q <VLAN> 뒤에 IP. L3 스위치 SVI는 전역 ip routing이 필요하다.",
    "DTP: 양쪽이 모두 dynamic auto이면 서로 기다려 Access로 남는다.",
    "STP: Priority가 같으면 MAC이 낮은 스위치가 Root. Root의 모든 활성 포트는 Designated다.",
    "BPDU Guard: PortFast 포트에 BPDU가 오면 Blocking이 아니라 err-disabled다.",
    "IPv6 축약: ::는 주소 전체에서 한 번. 복원할 때는 앞뒤 헥스텟을 빼고 8칸이 되게 0000을 채운다.",
    "EUI-64: MAC 한가운데 FF:FE(FE:FF 아님). 첫 바이트의 U/L 비트를 뒤집는다. 00 → 02.",
    "서브네팅: /27 블록 32, /28 블록 16. Class B 사설은 172.16.0.0–172.31.255.255. 172.32는 공인.",
    "PoE: 802.3af 최대 15.4W, 802.3at 최대 30W. 25W 장비는 at가 필요하다.",
    "EtherChannel: LACP active+passive 성공, passive+passive 실패. PAgP desirable+auto 성공. Speed·Duplex·VLAN·Native가 다르면 안 묶인다.",
    "경로 선택: AD보다 Longest Prefix Match가 먼저. OSPF DR/BDR은 비선점이라 나중에 온 높은 Priority가 기존 DR을 못 바꾼다.",
  ],
  en: [
    "Inter-VLAN: a RoAS subinterface needs encapsulation dot1q <VLAN> before the IP. An L3 switch SVI needs global ip routing.",
    "DTP: dynamic auto on both ends waits forever and stays Access.",
    "STP: equal priority elects the lowest MAC as Root. Every active Root port is Designated.",
    "BPDU Guard: a BPDU on a PortFast port goes err-disabled, not merely Blocking.",
    "IPv6 shortening: :: once per address. Restore by filling 0000 until there are exactly 8 hextets.",
    "EUI-64: insert FF:FE in the middle of the MAC (not FE:FF) and flip the U/L bit of the first byte. 00 → 02.",
    "Subnetting: a /27 block is 32, a /28 block is 16. Class B private is 172.16.0.0–172.31.255.255. 172.32 is public.",
    "PoE: 802.3af up to 15.4W, 802.3at up to 30W. A 25W device needs at.",
    "EtherChannel: LACP active+passive succeeds, passive+passive fails. PAgP desirable+auto succeeds. Speed, duplex, VLAN, or native VLAN mismatch will not bundle.",
    "Path selection: Longest Prefix Match beats AD. OSPF DR/BDR is non-preemptive, so a later higher priority does not replace the current DR.",
  ],
};

export const reviewQuestions: ReviewQuestion[] = [
  {
    id: "svi-routing",
    prompt:
      "A network engineer configures a Layer 3 switch to perform inter-VLAN routing between VLAN 10 and VLAN 20. Both interface vlan 10 and interface vlan 20 are configured with valid IP addresses and are in the up/up state, yet hosts in VLAN 10 cannot ping hosts in VLAN 20. Which global configuration command is most likely missing?",
    choices: ["encapsulation dot1q 10", "ip routing", "switchport mode trunk", "ip default-gateway"],
    answer: 1,
    why: {
      ko: "SVI가 up이어도 L3 스위치는 전역 ip routing이 없으면 VLAN 사이를 넘기지 않는다. encapsulation은 RoAS, ip default-gateway는 L2 스위치용이다.",
      en: "SVIs can be up while a Layer 3 switch still will not route between VLANs without global ip routing. encapsulation is for RoAS; ip default-gateway is for a Layer 2 switch.",
    },
  },
  {
    id: "stp-root",
    prompt:
      "Two Cisco switches, SW1 and SW2, are connected via GigabitEthernet0/1 on both ends. Both switches have default STP priority (32768). SW1 has a base MAC address of 000C.29A1.1122, and SW2 has a base MAC address of 000C.290F.9988. Which statement accurately describes the STP election result?",
    choices: [
      "SW1 becomes the Root Bridge, and its G0/1 port becomes a Root Port.",
      "SW1 becomes the Root Bridge, and its G0/1 port becomes a Designated Port.",
      "SW2 becomes the Root Bridge, and its G0/1 port becomes a Designated Port.",
      "SW2 becomes the Root Bridge, and its G0/1 port becomes a Root Port.",
    ],
    answer: 2,
    why: {
      ko: "Priority가 같으면 MAC이 낮은 SW2(000C.290F…)가 Root다. Root의 모든 활성 포트는 Designated이므로 SW2 G0/1은 DP다.",
      en: "With equal priority, SW2 has the lower MAC (000C.290F…) and becomes Root. Every active Root port is Designated, so SW2 G0/1 is a DP.",
    },
  },
  {
    id: "eui64",
    prompt:
      "A router interface with a MAC address of 001B.442C.5D6E is configured to automatically generate an IPv6 link-local address using the EUI-64 format. What is the resulting interface ID (last 64 bits)?",
    choices: [
      "021B:44FF:FE2C:5D6E",
      "021B:44FE:FF2C:5D6E",
      "001B:44FF:FE2C:5D6E",
      "011B:44FF:FE2C:5D6E",
    ],
    answer: 0,
    why: {
      ko: "가운데에 FF:FE를 넣고 첫 바이트 00을 02로 뒤집는다. FE:FF이거나 U/L을 안 뒤집으면 오답이다.",
      en: "Insert FF:FE in the middle and flip the first byte 00 to 02. FE:FF, or leaving the U/L bit alone, is wrong.",
    },
  },
  {
    id: "slash27",
    prompt: "What is the broadcast address for the subnet that contains the host IP address 172.16.45.70/27?",
    choices: ["172.16.45.79", "172.16.45.95", "172.16.45.127", "172.16.45.63"],
    answer: 1,
    why: {
      ko: "/27 블록은 32. 64–95 구간에 70이 들어가고, 브로드캐스트는 95다.",
      en: "A /27 block is 32. Host 70 sits in 64–95, so the broadcast is 95.",
    },
  },
  {
    id: "lpm",
    prompt:
      "A router's routing table contains the following entries:\nS 10.20.30.0/24 [1/0] via 192.168.1.1\nO 10.20.30.32/27 [110/20] via 192.168.2.1\nD 10.20.30.0/25 [90/3072] via 192.168.3.1\nTo which next-hop IP address will the router forward a packet destined for 10.20.30.45?",
    choices: ["192.168.1.1", "192.168.2.1", "192.168.3.1", "The packet will be load-balanced across all three next hops."],
    answer: 1,
    why: {
      ko: "10.20.30.45는 /24, /25, /27에 모두 들어간다. 가장 긴 /27이 이기고 next-hop은 192.168.2.1이다. AD는 LPM 다음이다.",
      en: "10.20.30.45 matches the /24, /25, and /27. The longest prefix, /27, wins, so the next hop is 192.168.2.1. AD is used only after LPM.",
    },
  },
];
