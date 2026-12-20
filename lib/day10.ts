import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "rid-loop",
    prompt: "수동 router-id가 없고 Loopback0 10.1.1.1/32 up, Gi0/0 192.168.100.1/24 up이다. Router ID는?",
    choices: ["192.168.100.1. 숫자가 더 크다", "10.1.1.1. Loopback이 물리보다 먼저다", "0.0.0.0", "프로세스 ID 1"],
    answer: 1,
    why: "수동 ID가 없으면 up Loopback 중 최고 IP가 물리 IP보다 우선한다.",
  },
  {
    id: "dr-preempt",
    prompt: "R1(Priority 1)이 이미 DR이다. R2 Priority를 200으로 올리고 clear ip ospf process는 안 했다. R2가 바로 DR이 되나?",
    choices: ["된다. Priority가 더 높으니까", "안 된다. DR 선출은 비선점이다", "BDR만 바뀐다", "OSPF가 꺼진다"],
    answer: 1,
    why: "기존 DR이 살아 있으면 더 높은 Priority가 나중에 와도 자리를 뺏지 않는다.",
  },
  {
    id: "passive",
    prompt: "PC LAN g0/1로 Hello는 막고, 그 LAN 대역은 계속 광고하려면?",
    choices: ["shutdown g0/1", "passive-interface g0/1", "no router ospf 1", "ip ospf priority 0"],
    answer: 1,
    why: "passive-interface는 Hello만 막고 네트워크 광고는 유지한다.",
  },
  {
    id: "ad-ospf",
    prompt: "OSPF의 AD와 라우팅 테이블 코드는?",
    choices: ["1 / S", "90 / D", "110 / O", "120 / R"],
    answer: 2,
    why: "OSPF AD는 110, 코드는 O다.",
  },
  {
    id: "proto",
    prompt: "OSPF가 IP 위에서 쓰는 프로토콜 번호는?",
    choices: ["6", "17", "89", "179"],
    answer: 2,
    why: "OSPF는 IP Protocol 89다. TCP 6, UDP 17이 아니다.",
  },
  {
    id: "cost-gig",
    prompt: "기준 대역폭이 기본 100 Mbps일 때 GigabitEthernet의 OSPF Cost는?",
    choices: ["0.1", "1", "10", "100"],
    answer: 1,
    why: "100/1000=0.1이지만 1보다 작으면 1로 올린다. 그래서 100M와 같다.",
  },
  {
    id: "ref-bw",
    prompt: "1G와 10G Cost를 구분하려면 모든 라우터에 넣을 명령은?",
    choices: ["ip ospf cost 1", "auto-cost reference-bandwidth 10000", "bandwidth 100", "router-id 1.1.1.1"],
    answer: 1,
    why: "기준을 10000 Mbps로 올리면 1G는 10, 10G는 1이 된다.",
  },
  {
    id: "hello",
    prompt: "Broadcast와 Point-to-Point의 기본 Hello와 Dead는?",
    choices: ["5 / 15", "10 / 40", "30 / 120", "40 / 10"],
    answer: 1,
    why: "기본 Hello 10초, Dead는 그 4배인 40초다.",
  },
  {
    id: "pid",
    prompt: "R1은 router ospf 1, R2는 router ospf 99이고 Area는 둘 다 0이다. 이웃이 되나?",
    choices: ["안 된다. Process ID가 달라서", "된다. Process ID는 로컬 번호다", "DR만 된다", "RID가 같아서만 된다"],
    answer: 1,
    why: "Process ID는 로컬이다. Area가 같으면 이웃이 될 수 있다.",
  },
  {
    id: "prio0",
    prompt: "인터페이스 OSPF Priority를 0으로 두면?",
    choices: ["항상 DR이 된다", "DR/BDR 선거에 나가지 않고 DROTHER로 남는다", "OSPF가 꺼진다", "Cost가 0이 된다"],
    answer: 1,
    why: "Priority 0은 선거 불참, 항상 DROTHER다.",
  },
  {
    id: "p2p",
    prompt: "Point-to-Point OSPF 링크에서 DR/BDR은?",
    choices: ["항상 뽑는다", "뽑지 않는다", "BDR만 뽑는다", "Priority 0일 때만 뽑는다"],
    answer: 1,
    why: "1:1이면 반장이 필요 없다.",
  },
  {
    id: "full",
    prompt: "LSDB가 완전히 맞춰진 OSPF 이웃의 목표 상태는?",
    choices: ["Init", "2-Way", "ExStart", "FULL"],
    answer: 3,
    why: "FULL이 데이터베이스 동기화 완료다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "rid-loop",
    prompt: "No manual router-id. Loopback0 is 10.1.1.1/32 up, Gi0/0 is 192.168.100.1/24 up. Router ID?",
    choices: ["192.168.100.1, the larger number", "10.1.1.1, loopback beats a physical IP", "0.0.0.0", "Process ID 1"],
    answer: 1,
    why: "With no manual ID, the highest up loopback beats any physical IP.",
  },
  {
    id: "dr-preempt",
    prompt: "R1 (priority 1) is already DR. R2 priority is raised to 200 and clear ip ospf process is not run. Does R2 become DR now?",
    choices: ["Yes, higher priority wins immediately", "No. DR election is non-preemptive", "Only the BDR changes", "OSPF shuts down"],
    answer: 1,
    why: "While the current DR lives, a later higher priority does not steal the seat.",
  },
  {
    id: "passive",
    prompt: "Stop Hellos on PC LAN g0/1 but keep advertising that LAN. Command?",
    choices: ["shutdown g0/1", "passive-interface g0/1", "no router ospf 1", "ip ospf priority 0"],
    answer: 1,
    why: "passive-interface stops Hellos and still advertises the network.",
  },
  {
    id: "ad-ospf",
    prompt: "OSPF AD and routing-table code?",
    choices: ["1 / S", "90 / D", "110 / O", "120 / R"],
    answer: 2,
    why: "OSPF AD is 110 and the code is O.",
  },
  {
    id: "proto",
    prompt: "Which IP protocol number does OSPF use?",
    choices: ["6", "17", "89", "179"],
    answer: 2,
    why: "OSPF is IP protocol 89, not TCP 6 or UDP 17.",
  },
  {
    id: "cost-gig",
    prompt: "With the default 100 Mbps reference, OSPF cost of GigabitEthernet?",
    choices: ["0.1", "1", "10", "100"],
    answer: 1,
    why: "100/1000 is 0.1, and anything below 1 becomes 1. Same as 100M.",
  },
  {
    id: "ref-bw",
    prompt: "To tell 1G from 10G, which command must every router get?",
    choices: ["ip ospf cost 1", "auto-cost reference-bandwidth 10000", "bandwidth 100", "router-id 1.1.1.1"],
    answer: 1,
    why: "Raising the reference to 10000 Mbps makes 1G cost 10 and 10G cost 1.",
  },
  {
    id: "hello",
    prompt: "Default Hello and Dead on broadcast and point-to-point?",
    choices: ["5 / 15", "10 / 40", "30 / 120", "40 / 10"],
    answer: 1,
    why: "Default Hello is 10 seconds; Dead is four times that, 40 seconds.",
  },
  {
    id: "pid",
    prompt: "R1 uses router ospf 1 and R2 uses router ospf 99. Both are Area 0. Can they be neighbors?",
    choices: ["No, process IDs differ", "Yes. Process ID is local", "Only as DR", "Only if RIDs match"],
    answer: 1,
    why: "Process ID is local. Matching areas can still form a neighbor.",
  },
  {
    id: "prio0",
    prompt: "What does OSPF priority 0 on an interface do?",
    choices: ["Always becomes DR", "Never runs for DR/BDR and stays DROTHER", "Turns OSPF off", "Sets cost to 0"],
    answer: 1,
    why: "Priority 0 never joins the election and stays DROTHER.",
  },
  {
    id: "p2p",
    prompt: "On a point-to-point OSPF link, DR/BDR?",
    choices: ["Always elected", "Not elected", "Only BDR", "Only if priority is 0"],
    answer: 1,
    why: "A 1:1 link does not need a class president.",
  },
  {
    id: "full",
    prompt: "Which OSPF neighbor state means the LSDB is fully matched?",
    choices: ["Init", "2-Way", "ExStart", "FULL"],
    answer: 3,
    why: "FULL is the finished database sync.",
  },
];

export const cards = [
  { front: "OSPF 한 줄", back: "LSA로 같은 LSDB를 만들고 SPF로 최단 Cost를 고른다. AD 110, 코드 O, IP 89." },
  { front: "Cost", back: "기본 100 Mbps ÷ 속도. 1 미만은 1. 1G와 10G도 기본값이면 Cost 1." },
  { front: "기준 대역폭", back: "auto-cost reference-bandwidth 10000. 모든 라우터가 같아야 한다." },
  { front: "Router ID", back: "수동 → 최고 Loopback → 최고 물리 IP. 변경은 clear ip ospf process." },
  { front: "Process ID", back: "로컬 번호. 이웃과 달라도 된다. Area는 같아야 한다." },
  { front: "Hello / Dead", back: "Broadcast·P2P 기본 10초 / 40초. Hello는 224.0.0.5." },
  { front: "DR 선출", back: "높은 Priority, 동점이면 높은 RID. Priority 0은 불참. 비선점." },
  { front: "passive-interface", back: "Hello만 막고 그 LAN은 계속 광고한다." },
];

const enCards = [
  { front: "OSPF in one line", back: "LSAs build the same LSDB; SPF picks the lowest cost. AD 110, code O, IP 89." },
  { front: "Cost", back: "Default 100 Mbps / speed. Below 1 becomes 1. 1G and 10G are both cost 1 by default." },
  { front: "Reference bandwidth", back: "auto-cost reference-bandwidth 10000. Every router must match." },
  { front: "Router ID", back: "Manual → highest loopback → highest physical IP. A change needs clear ip ospf process." },
  { front: "Process ID", back: "Local number. Neighbors may differ. Area must match." },
  { front: "Hello / Dead", back: "Broadcast and P2P default 10s / 40s. Hellos use 224.0.0.5." },
  { front: "DR election", back: "Highest priority, then highest RID. Priority 0 never runs. Non-preemptive." },
  { front: "passive-interface", back: "Stops Hellos and still advertises that LAN." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
