import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "preempt",
    prompt: "HSRP Active(Priority 110)가 죽었다가 다시 살아났다. standby preempt가 없다. 누가 Active인가?",
    choices: [
      "다시 살아난 Priority 110 라우터",
      "그동안 Active가 된 Standby가 계속 Active",
      "둘 다 Active",
      "HSRP가 꺼진다",
    ],
    answer: 1,
    why: "HSRP 선점은 기본으로 꺼져 있다. preempt가 없으면 돌아온 라우터가 자리를 뺏지 못한다.",
  },
  {
    id: "priority",
    prompt: "HSRP 기본 Priority와 Active가 되는 규칙은?",
    choices: ["기본 1, 낮은 숫자가 Active", "기본 100, 높은 숫자가 Active", "기본 32768, 낮은 MAC", "기본 110, 무조건 IP"],
    answer: 1,
    why: "HSRP Priority 기본값은 100이고, 숫자가 클수록 Active다.",
  },
  {
    id: "hsrp-mac",
    prompt: "HSRP v1 가상 MAC과 Hello 멀티캐스트는?",
    choices: [
      "0000.5e00.01XX / 224.0.0.18",
      "0000.0c07.acXX / 224.0.0.2",
      "0000.0c9f.fXXX / 224.0.0.102",
      "FFFF.FFFF.FFFF / 255.255.255.255",
    ],
    answer: 1,
    why: "v1은 0000.0c07.acXX와 224.0.0.2. v2는 0000.0c9f.fXXX와 224.0.0.102.",
  },
  {
    id: "hello-hold",
    prompt: "HSRP 기본 Hello와 Hold는?",
    choices: ["1초 / 3초", "3초 / 10초", "10초 / 40초", "5초 / 15초"],
    answer: 1,
    why: "HSRP 기본 Hello 3초, Hold 10초다. OSPF 10/40과 섞지 않는다.",
  },
  {
    id: "vrrp",
    prompt: "VRRP의 역할 이름과 기본 선점은?",
    choices: ["Active/Standby, 선점 꺼짐", "Master/Backup, 선점 켜짐", "AVG/AVF, 부하 분산", "DR/BDR, 비선점"],
    answer: 1,
    why: "VRRP는 국제 표준이고 Master/Backup, 선점이 기본으로 켜져 있다.",
  },
  {
    id: "glbp",
    prompt: "게이트웨이 부하 분산을 하는 FHRP는?",
    choices: ["HSRP", "VRRP", "GLBP", "OSPF"],
    answer: 2,
    why: "GLBP만 AVG/AVF로 여러 게이트웨이가 동시에 전달한다. AVF는 최대 4대.",
  },
  {
    id: "dhcp-ports",
    prompt: "DHCP 서버와 클라이언트의 UDP 포트는?",
    choices: ["67 / 68", "68 / 67", "53 / 53", "BOOTP 없이 TCP 67"],
    answer: 0,
    why: "서버 UDP 67, 클라이언트 UDP 68이다.",
  },
  {
    id: "dora",
    prompt: "DHCP 네 단계 순서는?",
    choices: ["Offer → Discover → Ack → Request", "Discover → Offer → Request → Ack", "Request → Ack → Discover → Offer", "Discover → Request → Offer → Ack"],
    answer: 1,
    why: "DORA: Discover, Offer, Request, Acknowledge.",
  },
  {
    id: "discover",
    prompt: "DHCP Discover의 출발지 IP와 목적지 IP는?",
    choices: ["192.168.1.10 → 서버", "0.0.0.0 → 255.255.255.255", "255.255.255.255 → 0.0.0.0", "게이트웨이 → 서버"],
    answer: 1,
    why: "아직 주소가 없으니 출발지는 0.0.0.0, 목적지는 브로드캐스트다.",
  },
  {
    id: "helper",
    prompt: "DHCP 서버가 다른 서브넷에 있다. ip helper-address는 어디에 넣나?",
    choices: [
      "DHCP 서버 인터페이스",
      "PC가 붙은 클라이언트 쪽 인터페이스",
      "모든 인터페이스",
      "루프백만",
    ],
    answer: 1,
    why: "헬퍼는 클라이언트 게이트웨이 포트에서 브로드캐스트를 유니캐스트로 바꾼다.",
  },
  {
    id: "pat",
    prompt: "공인 IP 하나로 여러 사설 PC가 동시에 인터넷을 쓰게 하는 방식은?",
    choices: ["Static NAT", "Dynamic NAT", "PAT / Overload", "HSRP"],
    answer: 2,
    why: "PAT는 포트 번호로 흐름을 구분한다. overload 키워드가 붙는다.",
  },
  {
    id: "inside-local",
    prompt: "LAN PC 192.168.1.10이 NAT 뒤 공인 203.0.113.1로 나간다. Inside Local과 Inside Global은?",
    choices: [
      "Inside Local 203.0.113.1, Inside Global 192.168.1.10",
      "Inside Local 192.168.1.10, Inside Global 203.0.113.1",
      "둘 다 8.8.8.8",
      "Outside Local이 192.168.1.10",
    ],
    answer: 1,
    why: "Inside Local은 안쪽 사설, Inside Global은 그 PC의 공인 주소다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "preempt",
    prompt: "HSRP Active (priority 110) dies and later returns. standby preempt is not set. Who is Active?",
    choices: [
      "The returned priority 110 router",
      "The former Standby that became Active stays Active",
      "Both are Active",
      "HSRP shuts down",
    ],
    answer: 1,
    why: "HSRP preemption is off by default. Without preempt, the returning router does not take the seat.",
  },
  {
    id: "priority",
    prompt: "HSRP default priority and the Active rule?",
    choices: ["Default 1, lower number is Active", "Default 100, higher number is Active", "Default 32768, lower MAC", "Default 110, always the IP"],
    answer: 1,
    why: "HSRP priority defaults to 100. The higher number becomes Active.",
  },
  {
    id: "hsrp-mac",
    prompt: "HSRP v1 virtual MAC and Hello multicast?",
    choices: [
      "0000.5e00.01XX / 224.0.0.18",
      "0000.0c07.acXX / 224.0.0.2",
      "0000.0c9f.fXXX / 224.0.0.102",
      "FFFF.FFFF.FFFF / 255.255.255.255",
    ],
    answer: 1,
    why: "v1 uses 0000.0c07.acXX and 224.0.0.2. v2 uses 0000.0c9f.fXXX and 224.0.0.102.",
  },
  {
    id: "hello-hold",
    prompt: "Default HSRP Hello and Hold?",
    choices: ["1s / 3s", "3s / 10s", "10s / 40s", "5s / 15s"],
    answer: 1,
    why: "HSRP defaults are Hello 3s and Hold 10s. Do not mix them with OSPF 10/40.",
  },
  {
    id: "vrrp",
    prompt: "VRRP role names and default preemption?",
    choices: ["Active/Standby, preempt off", "Master/Backup, preempt on", "AVG/AVF, load balancing", "DR/BDR, non-preemptive"],
    answer: 1,
    why: "VRRP is the open standard. Roles are Master/Backup, and preemption is on by default.",
  },
  {
    id: "glbp",
    prompt: "Which FHRP load-balances the gateway?",
    choices: ["HSRP", "VRRP", "GLBP", "OSPF"],
    answer: 2,
    why: "Only GLBP uses AVG/AVF so several gateways forward at once. Up to 4 AVFs.",
  },
  {
    id: "dhcp-ports",
    prompt: "DHCP server and client UDP ports?",
    choices: ["67 / 68", "68 / 67", "53 / 53", "TCP 67 with no BOOTP"],
    answer: 0,
    why: "Server UDP 67, client UDP 68.",
  },
  {
    id: "dora",
    prompt: "Order of the four DHCP steps?",
    choices: ["Offer → Discover → Ack → Request", "Discover → Offer → Request → Ack", "Request → Ack → Discover → Offer", "Discover → Request → Offer → Ack"],
    answer: 1,
    why: "DORA: Discover, Offer, Request, Acknowledge.",
  },
  {
    id: "discover",
    prompt: "Source and destination IP of a DHCP Discover?",
    choices: ["192.168.1.10 → server", "0.0.0.0 → 255.255.255.255", "255.255.255.255 → 0.0.0.0", "Gateway → server"],
    answer: 1,
    why: "The client has no address yet, so source is 0.0.0.0 and destination is broadcast.",
  },
  {
    id: "helper",
    prompt: "The DHCP server is on another subnet. Where does ip helper-address go?",
    choices: [
      "The DHCP server interface",
      "The client-facing interface attached to the PCs",
      "Every interface",
      "Loopback only",
    ],
    answer: 1,
    why: "The helper on the client gateway port turns the broadcast into a unicast.",
  },
  {
    id: "pat",
    prompt: "Which method lets many private PCs share one public IP at the same time?",
    choices: ["Static NAT", "Dynamic NAT", "PAT / Overload", "HSRP"],
    answer: 2,
    why: "PAT tells flows apart by port. The keyword is overload.",
  },
  {
    id: "inside-local",
    prompt: "LAN PC 192.168.1.10 leaves NAT as public 203.0.113.1. Inside Local and Inside Global?",
    choices: [
      "Inside Local 203.0.113.1, Inside Global 192.168.1.10",
      "Inside Local 192.168.1.10, Inside Global 203.0.113.1",
      "Both are 8.8.8.8",
      "Outside Local is 192.168.1.10",
    ],
    answer: 1,
    why: "Inside Local is the inside private address. Inside Global is that PC's public address.",
  },
];

export const cards = [
  { front: "FHRP 한 줄", back: "가상 IP와 가상 MAC을 나눠 대문이 죽어도 PC는 같은 게이트웨이를 본다." },
  { front: "HSRP 수치", back: "Priority 기본 100, 큰 숫자가 Active. Hello 3초, Hold 10초. UDP 1985." },
  { front: "HSRP 선점", back: "기본 꺼짐. preempt가 없으면 돌아온 Active가 자리를 못 찾는다. VRRP는 기본 켜짐." },
  { front: "HSRP MAC", back: "v1 0000.0c07.acXX · 224.0.0.2. v2 0000.0c9f.fXXX · 224.0.0.102." },
  { front: "DORA", back: "Discover → Offer → Request → Ack. 서버 67, 클라이언트 68." },
  { front: "helper-address", back: "클라이언트 인터페이스. 브로드캐스트를 DHCP 서버로 유니캐스트." },
  { front: "NAT 세 방식", back: "Static 1:1, Dynamic 풀, PAT는 공인 1개 + 포트. 집·회사는 PAT." },
  { front: "NAT 네 주소", back: "Inside Local 사설, Inside Global 그 PC의 공인. Outside는 보통 같은 외부 공인." },
];

const enCards = [
  { front: "FHRP in one line", back: "Share a virtual IP and virtual MAC so PCs keep the same gateway when a router dies." },
  { front: "HSRP numbers", back: "Default priority 100, higher is Active. Hello 3s, Hold 10s. UDP 1985." },
  { front: "HSRP preempt", back: "Off by default. Without preempt a returning Active does not take the seat. VRRP preempt is on." },
  { front: "HSRP MAC", back: "v1 0000.0c07.acXX · 224.0.0.2. v2 0000.0c9f.fXXX · 224.0.0.102." },
  { front: "DORA", back: "Discover → Offer → Request → Ack. Server 67, client 68." },
  { front: "helper-address", back: "Client interface. Turns the broadcast into a unicast toward the DHCP server." },
  { front: "Three NAT types", back: "Static 1:1, Dynamic pool, PAT one public IP plus ports. Homes use PAT." },
  { front: "Four NAT names", back: "Inside Local is private; Inside Global is that PC's public. Outside is usually the same remote public." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
