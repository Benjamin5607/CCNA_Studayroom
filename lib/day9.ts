import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "lpm",
    prompt: "라우팅 테이블에 192.168.10.0/24 (Static, AD 1)와 192.168.10.40/29 (OSPF, AD 110)가 있다. 목적지 192.168.10.45는?",
    choices: ["Static /24. AD가 더 낮다", "OSPF /29. 더 구체적인 LPM이 이긴다", "둘 다 버리고 기본 라우트", "RIP가 항상 이긴다"],
    answer: 1,
    why: "1순위는 Longest Prefix Match다. AD는 prefix 길이가 같을 때만 본다.",
  },
  {
    id: "float-ad",
    prompt: "ip route 10.10.10.0 255.255.255.0 172.16.1.2 뒤에 플로팅이 되려면?",
    choices: ["AD 1을 그대로 둔다", "기본 AD(1)보다 큰 값(예: 5)을 맨 끝에 붙인다", "OSPF area 0", "shutdown"],
    answer: 1,
    why: "맨 끝 숫자가 AD다. 1보다 크면 주 경로가 죽을 때까지 숨는다.",
  },
  {
    id: "s-star",
    prompt: "show ip route에 S* 0.0.0.0/0 [1/0] via 10.1.1.2가 있다. *의 뜻은?",
    choices: ["OSPF 기본값", "Default Route (Gateway of Last Resort)", "인터페이스 down", "AD가 255"],
    answer: 1,
    why: "S 옆 *는 기본 라우트, Gateway of Last Resort다.",
  },
  {
    id: "ad-ospf",
    prompt: "OSPF의 Administrative Distance는?",
    choices: ["1", "90", "110", "120"],
    answer: 2,
    why: "OSPF AD는 110, RIP는 120, Static은 1이다.",
  },
  {
    id: "ad-static",
    prompt: "Static 라우트의 기본 AD는?",
    choices: ["0", "1", "110", "255"],
    answer: 1,
    why: "Static 기본 AD는 1. Connected는 0.",
  },
  {
    id: "ad-connected",
    prompt: "직접 연결된 Connected의 AD는?",
    choices: ["0", "1", "90", "110"],
    answer: 0,
    why: "직접 연결은 AD 0으로 가장 믿는다.",
  },
  {
    id: "table-one",
    prompt: "같은 목적지를 OSPF(AD 110)와 RIP(AD 120)가 알려 주면 라우팅 테이블에는?",
    choices: ["둘 다 올린다", "OSPF만 올린다", "RIP만 올린다", "Connected만"],
    answer: 1,
    why: "같은 prefix면 AD가 낮은 경로 하나만 테이블에 등록된다.",
  },
  {
    id: "default-cmd",
    prompt: "기본 라우트 명령으로 맞는 것은?",
    choices: ["ip route 192.168.20.0 255.255.255.0 10.1.1.2", "ip route 0.0.0.0 0.0.0.0 10.1.1.2", "router ospf 1", "ip address 0.0.0.0"],
    answer: 1,
    why: "0.0.0.0 0.0.0.0이 모든 모르는 목적지다.",
  },
  {
    id: "nexthop",
    prompt: "이더넷 멀티액세스에서 정적 라우트에 권장하는 것은?",
    choices: ["출구 인터페이스만", "Next-Hop IP", "MAC 브로드캐스트만", "VLAN 1"],
    answer: 1,
    why: "이더넷에서는 next-hop IP로 ARP해 다음 라우터 MAC을 찾는 편이 안전하다.",
  },
  {
    id: "exit-if",
    prompt: "출구 인터페이스만 적은 정적 라우트가 잘 맞는 링크는?",
    choices: ["이더넷 멀티액세스", "Point-to-Point 1:1", "Wi-Fi 메시만", "허브"],
    answer: 1,
    why: "1:1이면 다음 홉이 하나라 출구만으로 충분하다. 이더넷은 Proxy ARP 부담.",
  },
  {
    id: "metric",
    prompt: "AD와 prefix가 같은 OSPF 경로가 둘이면 무엇을 보나?",
    choices: ["호스트 이름", "Metric (비용이 낮은 쪽)", "항상 ECMP 없이 하나만", "RIP AD"],
    answer: 1,
    why: "3순위 Metric. Metric까지 같으면 ECMP로 나눈다.",
  },
  {
    id: "show-static",
    prompt: "정적 라우트만 골라 보는 명령은?",
    choices: ["show mac address-table", "show ip route static", "show vlan brief", "show cdp neighbors"],
    answer: 1,
    why: "show ip route static이 정적만 보여 준다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "lpm",
    prompt: "The table has 192.168.10.0/24 (Static, AD 1) and 192.168.10.40/29 (OSPF, AD 110). Packet to 192.168.10.45 uses?",
    choices: ["Static /24 because AD is lower", "OSPF /29 because the longer prefix wins", "Drop both and use default", "RIP always wins"],
    answer: 1,
    why: "Rule 1 is Longest Prefix Match. AD is checked only when prefix length ties.",
  },
  {
    id: "float-ad",
    prompt: "To make ip route 10.10.10.0 255.255.255.0 172.16.1.2 a floating static, add?",
    choices: ["Leave AD 1", "A trailing value larger than 1, for example 5", "OSPF area 0", "shutdown"],
    answer: 1,
    why: "The trailing number is AD. Greater than 1 hides the route until the primary dies.",
  },
  {
    id: "s-star",
    prompt: "show ip route shows S* 0.0.0.0/0 [1/0] via 10.1.1.2. What is the *?",
    choices: ["OSPF default", "Default route (gateway of last resort)", "Interface down", "AD 255"],
    answer: 1,
    why: "S with a star is the default route.",
  },
  {
    id: "ad-ospf",
    prompt: "OSPF administrative distance is?",
    choices: ["1", "90", "110", "120"],
    answer: 2,
    why: "OSPF AD is 110; RIP is 120; static is 1.",
  },
  {
    id: "ad-static",
    prompt: "Default AD of a static route?",
    choices: ["0", "1", "110", "255"],
    answer: 1,
    why: "Static default AD is 1. Connected is 0.",
  },
  {
    id: "ad-connected",
    prompt: "AD of a Connected route?",
    choices: ["0", "1", "90", "110"],
    answer: 0,
    why: "Directly connected is AD 0, the most trusted.",
  },
  {
    id: "table-one",
    prompt: "OSPF (AD 110) and RIP (AD 120) both advertise the same prefix. The table keeps?",
    choices: ["Both", "OSPF only", "RIP only", "Connected only"],
    answer: 1,
    why: "For the same prefix only the lowest AD is installed.",
  },
  {
    id: "default-cmd",
    prompt: "Which command is a default route?",
    choices: ["ip route 192.168.20.0 255.255.255.0 10.1.1.2", "ip route 0.0.0.0 0.0.0.0 10.1.1.2", "router ospf 1", "ip address 0.0.0.0"],
    answer: 1,
    why: "0.0.0.0 0.0.0.0 matches any unknown destination.",
  },
  {
    id: "nexthop",
    prompt: "On Ethernet multi-access, a static route should prefer?",
    choices: ["Exit interface only", "A next-hop IP", "Broadcast MAC only", "VLAN 1"],
    answer: 1,
    why: "A next-hop IP lets ARP find the next router's MAC.",
  },
  {
    id: "exit-if",
    prompt: "An exit-interface-only static route fits which link?",
    choices: ["Ethernet multi-access", "Point-to-point", "Wi-Fi mesh only", "A hub"],
    answer: 1,
    why: "1:1 has one neighbor. Ethernet can explode Proxy ARP.",
  },
  {
    id: "metric",
    prompt: "Two OSPF paths with the same prefix and AD. What breaks the tie?",
    choices: ["Hostname", "Metric (lower cost)", "Always one path, never ECMP", "RIP AD"],
    answer: 1,
    why: "Rule 3 is metric. Equal metric uses ECMP.",
  },
  {
    id: "show-static",
    prompt: "Command that lists only static routes?",
    choices: ["show mac address-table", "show ip route static", "show vlan brief", "show cdp neighbors"],
    answer: 1,
    why: "show ip route static filters to statics.",
  },
];

export const cards = [
  { front: "경로 선택 순서", back: "LPM → AD → Metric. 같으면 ECMP." },
  { front: "LPM", back: "더 긴(구체적인) prefix가 이긴다. AD보다 먼저." },
  { front: "AD 암기", back: "C 0, S 1, EIGRP 90, OSPF 110, RIP 120." },
  { front: "기본 라우트", back: "ip route 0.0.0.0 0.0.0.0 다음홉. 테이블에 S*." },
  { front: "플로팅", back: "맨 끝 AD를 1보다 크게. 주 경로가 죽으면 떠오른다." },
  { front: "Next-Hop", back: "이더넷은 next-hop IP. 점대점은 출구 인터페이스도 가능." },
  { front: "테이블 규칙", back: "같은 prefix면 최저 AD 하나만 설치." },
  { front: "확인 명령", back: "show ip route / static / 목적지IP, ping, traceroute." },
];

const enCards = [
  { front: "Path pick order", back: "LPM → AD → metric. Ties share with ECMP." },
  { front: "LPM", back: "Longer (more specific) prefix wins. Before AD." },
  { front: "AD to memorize", back: "C 0, S 1, EIGRP 90, OSPF 110, RIP 120." },
  { front: "Default route", back: "ip route 0.0.0.0 0.0.0.0 next-hop. Table shows S*." },
  { front: "Floating", back: "Trailing AD greater than 1. Surfaces when the main path dies." },
  { front: "Next hop", back: "Ethernet wants a next-hop IP. Point-to-point can use the exit interface." },
  { front: "Table rule", back: "Same prefix: only the lowest AD is installed." },
  { front: "Check commands", back: "show ip route / static / dest IP, ping, traceroute." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
