import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 10일차",
  title: "퍼즐 조각을 나눠 같은 지도를 그리는 OSPF",
  lede: "어제 정적 라우팅은 사람이 길을 손으로 적었다. 라우터가 많아지면 라우터끼리 Hello로 대화하며 길을 찾는다. 오늘은 Single-Area OSPFv2, Router ID, Cost, Neighbor, DR/BDR, 그리고 Lab 명령이다.",
  ospfAlt: "OSPF 기초 그림. 같은 Area 0에서 LSA 퍼즐을 나눠 LSDB를 맞추고 SPF로 최단 경로를 고른다. Router ID는 수동, 가장 높은 Loopback, 가장 높은 물리 IP 순. Cost는 100 Mbps를 인터페이스 속도로 나눈 값이고, 1G도 기본값에서는 Cost 1이다.",
  ospfCaption: "Area 0이 백본. AD 110. LSA로 LSDB를 맞춘 뒤 가장 싼 Cost가 이긴다.",
  neighborAlt: "OSPF Neighbor와 DR/BDR 그림. Hello 10초·Dead 40초, Area·마스크·타이머·인증·Stub·MTU가 같아야 FULL. Broadcast에서는 Priority 높은 쪽이 DR, 동점이면 RID가 높은 쪽. 나중에 온 높은 Priority는 기존 DR을 뺏지 못한다.",
  neighborCaption: "FULL이 목표. DROTHER끼리는 2-WAY. Priority 0은 DR 선거에 안 나간다. P2P는 DR을 뽑지 않는다.",
  cards: [
    ["Link-State", "LSA → 같은 LSDB → SPF 최단 경로."],
    ["필수 수치", "IP 89, AD 110, Hello 10 / Dead 40."],
    ["함정", "1G도 기본 Cost 1. DR은 비선점."],
  ],
  ospfTitle: "OSPF, 지도를 나눠 같은 퍼즐 맞추기",
  ospfBody:
    "각 라우터가 주변 도로 정보(LSA)를 이웃에게 준다. 같은 Area의 라우터는 100% 같은 LSDB를 갖고, 각자 Dijkstra SPF로 자기에게서 출발하는 최단 경로를 계산한다.",
  factHead: ["항목", "값", "시험 포인트"],
  factRows: [
    ["표준", "RFC 2328", "회사와 상관없이 호환"],
    ["프로토콜", "IP 89", "TCP/UDP를 쓰지 않는다"],
    ["AD / 코드", "110 / O", "테이블에 O로 올라간다"],
    ["Metric", "Cost", "작을수록 빠른 길"],
    ["Area", "Area 0", "CCNA는 Single-Area"],
  ],
  costTitle: "Cost 공식과 기준 대역폭 함정",
  costBody: "Cost = Reference Bandwidth(기본 100 Mbps) ÷ 인터페이스 대역폭. 결과가 1보다 작으면 1로 올린다.",
  costHead: ["속도", "기본 Cost (100 Mbps)", "함정", "기준 10,000 Mbps"],
  costRows: [
    ["10 Mbps", "10", "느린 길", "1000"],
    ["100 Mbps", "1", "100M도 Cost 1", "100"],
    ["1 Gbps", "1", "100M와 1G를 구분 못 함", "10"],
    ["10 Gbps", "1", "10G도 Cost 1", "1"],
  ],
  costNote: "모든 라우터에 똑같이 auto-cost reference-bandwidth 10000(단위 Mbps)을 넣어야 1G와 10G가 갈린다.",
  ridTitle: "Router ID 선출과 Process ID",
  ridBody: "OSPF 라우터는 겹치지 않는 32비트 이름표(Router ID, IPv4 모양)가 필요하다. 켜질 때 아래 순서로 고른다.",
  ridCards: [
    ["1순위", "관리자가 넣은 router-id A.B.C.D. 무조건 최우선."],
    ["2순위", "up/up인 Loopback 중 가장 높은 IP."],
    ["3순위", "up/up인 물리 인터페이스 중 가장 높은 IP."],
  ],
  ridTrap:
    "Loopback 10.1.1.1과 물리 192.168.100.1이 있으면, 숫자가 더 큰 물리 주소가 아니라 Loopback 10.1.1.1이 RID다. RID를 바꿔도 clear ip ospf process 전에는 반영되지 않는다.",
  pidNote: "router ospf 1의 Process ID는 그 라우터 안에서만 의미가 있다. R1은 1, R2는 99여도 이웃이 된다. Area 번호는 같아야 한다.",
  neighborTitle: "이웃이 되는 조건과 DR/BDR",
  neighborBody: "라우터는 멀티캐스트 224.0.0.5로 Hello를 보낸다. 아래 중 하나라도 다르면 이웃이 되지 못한다.",
  matchHead: ["맞아야 하는 것", "기본·예시", "어긋나면"],
  matchRows: [
    ["Area ID", "둘 다 Area 0", "이웃 실패"],
    ["서브넷·마스크", "같은 네트워크, 같은 /길이", "이웃 실패"],
    ["Hello / Dead", "Broadcast·P2P 기본 10 / 40초", "이웃 실패"],
    ["인증", "방식과 비밀번호", "이웃 실패"],
    ["Stub 플래그 · MTU", "같아야 함", "MTU는 ExStart/Exchange에서 멈춤"],
    ["Router ID", "서로 달라야 함", "같으면 충돌"],
  ],
  stateTitle: "이웃 상태, 핵심만",
  state: "Down → Init → 2-Way → ExStart → Exchange → Loading → FULL. DROTHER끼리는 2-WAY에서 멈추고, DR·BDR과만 FULL이 된다. FULL은 LSDB가 맞춰진 최종 목표다.",
  drTitle: "반장 DR과 부반장 BDR",
  drBody:
    "이더넷처럼 여러 라우터가 한 스위치에 붙으면, 모두와 일대일로 지도를 주고받지 않고 DR과 BDR을 한 명씩 뽑는다. DROTHER는 변경을 224.0.0.6으로 DR·BDR에게 알리고, DR이 224.0.0.5로 교실 전체에 방송한다.",
  drCards: [
    ["선출", "Priority가 높은 라우터. 기본 1, 범위 0–255. 동점이면 RID가 높은 쪽이 DR, 두 번째가 BDR."],
    ["Priority 0", "선거에 나가지 않는다. 항상 DROTHER."],
    ["비선점", "이미 DR이 있으면, 나중에 Priority 255가 와도 자리를 뺏지 못한다. DR이 죽거나 프로세스를 재시작해야 다시 뽑는다."],
    ["P2P 예외", "ip ospf network point-to-point인 1:1 링크는 DR/BDR을 뽑지 않는다."],
  ],
  trapTitle: "함정",
  trap: "STP는 작은 숫자가 이기지만 OSPF DR은 큰 Priority·RID가 이긴다. DR 선출은 비선점이다. 기본 기준 대역폭에서는 100M와 1G Cost가 같다. Process ID는 이웃과 달라도 되고, Area는 같아야 한다.",
  cliTitle: "오늘의 OSPF 명령",
  cliBody: "network+와일드카드와 인터페이스 ip ospf 두 가지 모두 Lab에 나온다. 손은 /lab의 Single-Area OSPF 기출에서 친다.",
  commands: `R1(config)# router ospf 1
R1(config-router)# router-id 1.1.1.1
R1(config-router)# network 192.168.10.0 0.0.0.255 area 0
R1(config-router)# network 10.1.1.0 0.0.0.3 area 0
R1(config)# interface g0/0
R1(config-if)# ip ospf 1 area 0
R1(config-if)# ip ospf network point-to-point
R1(config-if)# ip ospf priority 100
R1(config-if)# ip ospf cost 50
R1(config)# router ospf 1
R1(config-router)# passive-interface g0/1
R1(config-router)# auto-cost reference-bandwidth 10000
R1(config-router)# default-information originate

R1# show ip ospf neighbor
R1# show ip route ospf
R1# show ip ospf interface brief
R1# show ip ospf interface g0/0
R1# show ip protocols
R1# show ip ospf database
R1# clear ip ospf process`,
  cliCards: [
    ["와일드카드", "255.255.255.255 − 마스크. /24는 0.0.0.255, /30은 0.0.0.3."],
    ["ip ospf 1 area 0", "인터페이스에서 바로 Area 0에 넣는다."],
    ["passive-interface", "그 포트로 Hello는 막고, LAN 대역은 계속 광고한다."],
    ["default-information originate", "가진 기본 라우트를 다른 OSPF 라우터에 뿌린다. 없어도 뿌리려면 always."],
    ["show ip ospf neighbor", "RID, 상태(FULL/DR, 2WAY/DROTHER), Dead 시간."],
    ["show ip route ospf", "O와 O*E2, [110/Cost]."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드와 열두 문제는 오늘 RID, Cost, Neighbor, DR 비선점, passive-interface만 쓴다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 10",
  title: "OSPF shares puzzle pieces until every router has the same map",
  lede: "Yesterday a person wrote the static roads. When there are many routers, they say Hello and learn the roads themselves. Today: single-area OSPFv2, router ID, cost, neighbors, DR/BDR, and the lab commands.",
  ospfAlt: "OSPF basics. Routers in Area 0 share LSA puzzle pieces, build the same LSDB, and run SPF. Router ID prefers a manual ID, then the highest loopback, then the highest physical IP. Cost divides 100 Mbps by interface speed, so 1G is still cost 1 by default.",
  ospfCaption: "Area 0 is the backbone. AD 110. LSAs build the LSDB, then the lowest cost wins.",
  neighborAlt: "OSPF neighbor and DR/BDR figure. Hello 10s and Dead 40s; Area, mask, timers, auth, stub, and MTU must match for FULL. On broadcast, higher priority wins DR, then higher RID. A later higher priority does not steal the DR seat.",
  neighborCaption: "FULL is the goal. DROTHERs stay 2-WAY with each other. Priority 0 never runs for DR. Point-to-point elects no DR.",
  cards: [
    ["Link-state", "LSAs → same LSDB → SPF shortest path."],
    ["Numbers", "IP 89, AD 110, Hello 10 / Dead 40."],
    ["Traps", "1G is still cost 1 by default. DR is non-preemptive."],
  ],
  ospfTitle: "OSPF — share the map, then solve the puzzle",
  ospfBody:
    "Each router hands neighbors its local road notes (LSAs). Routers in the same area hold the same LSDB, then each runs Dijkstra SPF for the shortest path from itself.",
  factHead: ["Item", "Value", "Exam point"],
  factRows: [
    ["Standard", "RFC 2328", "Works across vendors"],
    ["Protocol", "IP 89", "Not TCP or UDP"],
    ["AD / code", "110 / O", "Shows as O in the table"],
    ["Metric", "Cost", "Smaller is the faster road"],
    ["Area", "Area 0", "CCNA is single-area"],
  ],
  costTitle: "The cost formula and the reference-bandwidth trap",
  costBody: "Cost = reference bandwidth (default 100 Mbps) / interface bandwidth. A result below 1 becomes 1.",
  costHead: ["Speed", "Default cost (100 Mbps)", "Trap", "Reference 10,000 Mbps"],
  costRows: [
    ["10 Mbps", "10", "Slow road", "1000"],
    ["100 Mbps", "1", "100M is already cost 1", "100"],
    ["1 Gbps", "1", "Cannot tell 100M from 1G", "10"],
    ["10 Gbps", "1", "10G is also cost 1", "1"],
  ],
  costNote: "Every router needs the same auto-cost reference-bandwidth 10000 (Mbps) so 1G and 10G differ.",
  ridTitle: "Router ID election and the process ID",
  ridBody: "Each OSPF router needs a unique 32-bit name tag (router ID, shaped like IPv4). At start it picks in this order.",
  ridCards: [
    ["1st", "A manual router-id A.B.C.D. Always wins."],
    ["2nd", "Highest IP among up/up loopbacks."],
    ["3rd", "Highest IP among up/up physical interfaces."],
  ],
  ridTrap:
    "If Loopback is 10.1.1.1 and a physical port is 192.168.100.1, the RID is 10.1.1.1, not the larger physical address. A changed RID waits for clear ip ospf process.",
  pidNote: "The process ID in router ospf 1 is local. R1 can use 1 and R2 can use 99 and still become neighbors. The area number must match.",
  neighborTitle: "What makes a neighbor, and DR/BDR",
  neighborBody: "Routers send Hellos to multicast 224.0.0.5. Any mismatch below blocks the neighbor.",
  matchHead: ["Must match", "Default or example", "If it differs"],
  matchRows: [
    ["Area ID", "Both Area 0", "No neighbor"],
    ["Subnet and mask", "Same network, same length", "No neighbor"],
    ["Hello / Dead", "Broadcast and P2P default 10 / 40s", "No neighbor"],
    ["Authentication", "Type and password", "No neighbor"],
    ["Stub flag and MTU", "Must match", "MTU sticks in ExStart/Exchange"],
    ["Router ID", "Must be different", "Duplicate RID conflicts"],
  ],
  stateTitle: "Neighbor states, the short list",
  state: "Down → Init → 2-Way → ExStart → Exchange → Loading → FULL. DROTHERs stop at 2-WAY with each other and go FULL only with the DR and BDR. FULL means the LSDB matches.",
  drTitle: "Class president DR and vice president BDR",
  drBody:
    "When several routers share an Ethernet switch, they elect one DR and one BDR instead of swapping maps with everyone. DROTHERs report changes to 224.0.0.6; the DR broadcasts to 224.0.0.5.",
  drCards: [
    ["Election", "Highest priority wins. Default 1, range 0–255. A tie uses the highest RID for DR and the next for BDR."],
    ["Priority 0", "Never runs. Always a DROTHER."],
    ["Non-preemptive", "If a DR already exists, a later priority 255 does not steal the seat. The DR must fail or the process must restart."],
    ["P2P exception", "A 1:1 link with ip ospf network point-to-point elects no DR/BDR."],
  ],
  trapTitle: "Trap",
  trap: "STP prefers the smaller number; OSPF DR prefers the larger priority and RID. DR election is non-preemptive. With the default reference bandwidth, 100M and 1G share cost 1. Process IDs may differ; areas must match.",
  cliTitle: "OSPF commands for today",
  cliBody: "Labs use both network-plus-wildcard and interface ip ospf. Type them in the Single-Area OSPF exam lab.",
  commands: ko.commands,
  cliCards: [
    ["Wildcard", "255.255.255.255 minus the mask. /24 is 0.0.0.255, /30 is 0.0.0.3."],
    ["ip ospf 1 area 0", "Puts the interface in Area 0 directly."],
    ["passive-interface", "Stops Hellos on that port and still advertises the LAN."],
    ["default-information originate", "Floods a default route the router already has. Add always to force it."],
    ["show ip ospf neighbor", "RID, state (FULL/DR, 2WAY/DROTHER), and dead time."],
    ["show ip route ospf", "O and O*E2, with [110/cost]."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Cards and twelve questions use only today's RID, cost, neighbor, non-preemptive DR, and passive-interface rules.",
};

export function day10Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
