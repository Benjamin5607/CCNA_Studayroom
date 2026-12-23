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
    "10.40.25.200/23의 Network ID는 10.40.24.0, Broadcast는 10.40.25.255. /23은 3번째 옥텟이 2씩 는다.",
    "show ip interface brief에서 down/down은 Layer 1, up/down은 Layer 2다.",
    "트렁크에 VLAN을 더할 때는 switchport trunk allowed vlan add. add가 없으면 기존 목록을 덮어쓴다. Root Guard는 root-inconsistent.",
    "WPA2 데이터 암호화는 AES + CCMP. CAPWAP은 Control만 DTLS가 기본이고 Data는 기본 비암호화다.",
    "바뀐 OSPF Router ID는 clear ip ospf process로 반영한다. NTP Stratum 16은 미동기화, Stratum 0은 원자시계·GPS. 초과 트래픽을 버퍼에 담는 QoS는 Shaping.",
  ],
  en: [
    "A routed L3 switch port needs no switchport before the IP. SVI routing needs global ip routing.",
    "Classic 802.1D indirect failure: Max Age 20 + Listening 15 + Learning 15 = 50 seconds.",
    "Management IP, OS, and port capabilities need show lldp neighbors detail, not the summary.",
    "BSS is one AP, BSSID is that AP's wireless MAC, and ESS is the same SSID across APs for roaming.",
    "An IPv6 static route whose next hop is link-local (FE80::) must name the exit interface too.",
    "10.40.25.200/23 has network 10.40.24.0 and broadcast 10.40.25.255. A /23 steps the third octet by 2.",
    "On show ip interface brief, down/down is Layer 1 and up/down is Layer 2.",
    "Add a VLAN to a trunk with switchport trunk allowed vlan add. Without add, the old list is replaced. Root Guard makes the port root-inconsistent.",
    "WPA2 data encryption is AES + CCMP. CAPWAP encrypts the control tunnel with DTLS by default; the data tunnel is clear by default.",
    "Apply a changed OSPF router ID with clear ip ospf process. NTP stratum 16 is unsynchronized; stratum 0 is an atomic clock or GPS. QoS that buffers excess traffic is shaping.",
  ],
};

export const reviewQuestions: ReviewQuestion[] = [
  {
    id: "slash23",
    prompt: "Host 10.40.25.200/23 belongs to which network and broadcast address?",
    choices: ["10.40.25.0 and 10.40.25.255", "10.40.24.0 and 10.40.25.255", "10.40.24.0 and 10.40.24.255", "10.40.22.0 and 10.40.23.255"],
    answer: 1,
    why: {
      ko: "/23은 3번째 옥텟이 2씩 늘고 짝수에서 시작한다. 24–25 블록의 시작은 10.40.24.0, 끝은 10.40.25.255다.",
      en: "A /23 steps the third octet by 2 and starts on an even number. The 24–25 block runs from 10.40.24.0 to 10.40.25.255.",
    },
  },
  {
    id: "if-state",
    prompt: "show ip interface brief shows GigabitEthernet0/1 as down/down. Which layer is the first place to check?",
    choices: ["Layer 2 protocol only", "Layer 1, such as a cable or power", "OSPF neighbor state", "The default gateway"],
    answer: 1,
    why: {
      ko: "down/down은 물리 계층이다. up/down이 2계층 프로토콜 문제다.",
      en: "down/down is the physical layer. up/down is a Layer 2 protocol problem.",
    },
  },
  {
    id: "trunk-add",
    prompt: "A trunk already allows VLANs 10 and 20. Which command adds VLAN 40 without dropping the others?",
    choices: [
      "switchport trunk allowed vlan 40",
      "switchport trunk allowed vlan add 40",
      "switchport access vlan 40",
      "switchport trunk native vlan 40",
    ],
    answer: 1,
    why: {
      ko: "add가 없으면 허용 목록이 40만 남고 기존 VLAN이 끊긴다.",
      en: "Without add, the allowed list becomes only 40 and the earlier VLANs drop.",
    },
  },
  {
    id: "wpa2",
    prompt: "Which encryption and integrity pair is the WPA2 standard?",
    choices: ["TKIP and MIC", "RC4 and CRC-32", "AES and CCMP", "WEP and a static key"],
    answer: 2,
    why: {
      ko: "WPA2는 AES와 CCMP다. TKIP는 구형 WPA다.",
      en: "WPA2 uses AES and CCMP. TKIP belongs to older WPA.",
    },
  },
  {
    id: "ospf-rid",
    prompt: "An engineer changes the OSPF router ID and wants it to take effect without reloading. Which command does that?",
    choices: ["clear ip ospf process", "reload", "clear ip route *", "show ip ospf neighbor"],
    answer: 0,
    why: {
      ko: "재부팅 없이 Router ID를 반영하려면 clear ip ospf process다. 이웃이 잠시 끊긴다.",
      en: "clear ip ospf process applies the new router ID without a reload. Neighbors drop briefly.",
    },
  },
];
