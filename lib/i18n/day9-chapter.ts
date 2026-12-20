import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 9일차",
  title: "우체국 아저씨의 이정표, 직접 그린 길",
  lede: "스위치가 한 건물 안 반장이라면 라우터는 다른 동네로 편지를 보내는 우체국이다. 오늘은 라우팅 테이블, LPM·AD·Metric 3규칙, 정적·기본·플로팅 라우트, Next-Hop과 출구 인터페이스다.",
  routeAlt: "라우팅 테이블과 경로 선택 3규칙 그림. 목적지 192.168.10.45에 대해 /24가 /16보다 구체적이라 이기고, AD는 Connected 0, Static 1, OSPF 110, RIP 120이며, AD가 같을 때 Metric이 동점 깨기다. show ip route와 ping·traceroute도 적혀 있다.",
  routeCaption: "1순위 LPM, 2순위 AD(작을수록 믿음), 3순위 Metric. 테이블에는 같은 목적지의 최저 AD 하나만 올라간다.",
  staticAlt: "표준 정적 라우트, 기본 라우트, 플로팅 정적 라우트 그림. ip route 192.168.20.0 255.255.255.0 10.1.1.2가 메인 다리(AD 1), 같은 목적지에 10.1.1.6 AD 5가 비상 다리. 기본 라우트는 0.0.0.0 0.0.0.0. 이더넷은 Next-Hop IP, 점대점은 출구 인터페이스.",
  staticCaption: "S*는 기본 라우트. 맨 끝 숫자(예: 5)가 기본 AD 1보다 크면 플로팅 백업이다.",
  cards: [
    ["3규칙", "LPM → AD → Metric. 동점이면 ECMP."],
    ["AD 암기", "C 0, S 1, OSPF 110, RIP 120."],
    ["플로팅", "맨 끝 AD를 키워 숨겼다가 주 경로가 죽으면 떠오른다."],
  ],
  rulesTitle: "라우팅 테이블과 3대 규칙",
  rulesBody:
    "라우터는 내비게이션 지도처럼 라우팅 테이블을 본다. 길이 여러 개면 아래 순서로 고른다.",
  ruleHead: ["순위", "규칙", "초3 비유", "시험 포인트"],
  ruleRows: [
    ["1", "Longest Prefix Match", "자세한 주소가 이긴다", "192.168.10.45 → /29가 /24보다 구체"],
    ["2", "Administrative Distance", "누구 말을 믿을까, 숫자가 작을수록", "같은 prefix면 Static(1)이 OSPF(110)보다 먼저"],
    ["3", "Metric", "같은 프로토콜이면 통행료가 싼 길", "Metric까지 같으면 ECMP 부하 분산"],
  ],
  adTitle: "AD 테이블 — 무조건 암기",
  adHead: ["코드", "출처", "AD", "비유"],
  adRows: [
    ["C", "Connected", "0", "내가 직접 확인한 길"],
    ["S", "Static", "1", "선생님이 가르쳐 준 길"],
    ["D", "EIGRP Internal", "90", "똑똑한 우체부"],
    ["O", "OSPF", "110", "동네 순찰대"],
    ["R", "RIP", "120", "지나가는 소문"],
    ["D EX", "External EIGRP", "170", "옆 마을 우체부"],
    ["B", "iBGP", "200", "멀리서 온 소식"],
    ["—", "Unreachable", "255", "믿을 수 없음"],
  ],
  lpmTitle: "LPM이 AD보다 먼저다",
  lpm: "목적지 192.168.10.45에 Static 192.168.10.0/24(AD 1)와 OSPF 192.168.10.40/29(AD 110)가 있으면 /29가 이긴다. AD는 2순위다.",
  staticTitle: "정적 라우팅, 사람이 그려 준 길",
  staticBody: "관리자가 ip route로 길을 박아 넣는다. 세 가지 단골이 시험에 나온다.",
  staticCards: [
    ["Standard", "ip route 192.168.20.0 255.255.255.0 10.1.1.2 — 특정 목적지."],
    ["Default", "ip route 0.0.0.0 0.0.0.0 다음홉 — Gateway of Last Resort. 테이블에 S*."],
    ["Floating", "같은 목적지 + 큰 AD. 주 경로가 죽으면 테이블로 떠오른다."],
  ],
  floatTitle: "플로팅 동작",
  float:
    "ip route 192.168.20.0 255.255.255.0 10.1.1.2 (AD 1)와 ip route 192.168.20.0 255.255.255.0 10.1.1.6 5. 평소 테이블에는 AD 1만 보이고, 메인 선이 끊기면 AD 5가 설치된다.",
  hopTitle: "Next-Hop IP vs 출구 인터페이스",
  hopBody: "정적 라우트 뒤에 쓸 수 있는 방법은 두 가지다.",
  hopCards: [
    ["Next-Hop IP", "다음 라우터 IP(예: 10.1.1.2). 이더넷(멀티액세스)에서 필수 권장. ARP로 다음 홉 MAC을 찾는다."],
    ["Exit Interface", "내 포트(예: GigabitEthernet0/0)로 밀어낸다. 점대점(1:1)에만 적합. 이더넷에서 쓰면 Proxy ARP가 폭발할 수 있다."],
  ],
  trapTitle: "함정",
  trap: "AD가 더 낮아도 prefix가 짧으면 진다. 라우팅 테이블에는 같은 목적지 중 AD가 가장 낮은 경로만 올라간다. S*의 *는 기본 라우트다. 플로팅은 AD를 1보다 크게 적는다.",
  cliTitle: "오늘의 라우팅 명령",
  cliBody: "정적·기본·플로팅을 넣고 show ip route로 C, S, S*를 읽는다. 손은 /lab의 Static & Floating 기출에서 친다.",
  commands: `R1(config)# ip route 192.168.20.0 255.255.255.0 10.1.1.2
R1(config)# ip route 0.0.0.0 0.0.0.0 10.1.1.2
R1(config)# ip route 192.168.20.0 255.255.255.0 10.1.1.6 5

R1# show ip route
R1# show ip route static
R1# show ip route 192.168.20.45
R1# ping 192.168.20.1
R1# traceroute 192.168.20.1`,
  cliCards: [
    ["ip route … next-hop", "표준 정적 라우트."],
    ["ip route 0.0.0.0 0.0.0.0", "기본 라우트. 출력은 S*."],
    ["ip route … 5", "AD 5 플로팅 백업."],
    ["show ip route", "C/S/S*/O 코드와 [AD/metric]."],
    ["show ip route static", "정적만 골라 본다."],
    ["ping / traceroute", "도달과 홉 추적."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드와 열두 문제는 오늘 LPM·AD·정적·플로팅·S*만 쓴다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 9",
  title: "Post-office signs, and roads you draw by hand",
  lede: "A switch is the hall monitor of one building. A router is the post office that sends mail to another town. Today: the routing table, LPM then AD then metric, static / default / floating routes, and next-hop versus exit interface.",
  routeAlt: "A routing-table figure showing the three path rules. For 192.168.10.45 a /24 beats a /16 because it is more specific; AD values are Connected 0, Static 1, OSPF 110, RIP 120; metric breaks a same-AD tie. show ip route plus ping and traceroute are listed.",
  routeCaption: "Longest prefix first, then AD (lower is trusted), then metric. Only the lowest-AD path for a destination sits in the table.",
  staticAlt: "Standard, default, and floating static routes. ip route 192.168.20.0 via 10.1.1.2 is the main bridge (AD 1); via 10.1.1.6 with AD 5 is the backup. Default is 0.0.0.0 0.0.0.0. Ethernet prefers a next-hop IP; point-to-point can use an exit interface.",
  staticCaption: "S* means default route. A trailing number larger than AD 1 (for example 5) makes a floating backup.",
  cards: [
    ["Three rules", "LPM → AD → metric. Equal cost shares with ECMP."],
    ["AD to memorize", "C 0, S 1, OSPF 110, RIP 120."],
    ["Floating", "Raise the trailing AD so the backup hides until the main path dies."],
  ],
  rulesTitle: "The routing table and three rules",
  rulesBody: "The router reads the routing table like a GPS map. When several roads exist, it picks in this order.",
  ruleHead: ["Rank", "Rule", "Picture", "Exam point"],
  ruleRows: [
    ["1", "Longest Prefix Match", "The more specific sign wins", "192.168.10.45 → /29 beats /24"],
    ["2", "Administrative Distance", "Whom do I trust? Smaller is better", "Same prefix: Static (1) beats OSPF (110)"],
    ["3", "Metric", "Same protocol: cheaper toll wins", "Equal metric → ECMP load share"],
  ],
  adTitle: "AD table — memorize this",
  adHead: ["Code", "Source", "AD", "Picture"],
  adRows: [
    ["C", "Connected", "0", "I walked it myself"],
    ["S", "Static", "1", "The teacher pointed the way"],
    ["D", "EIGRP Internal", "90", "A clever courier"],
    ["O", "OSPF", "110", "The neighborhood patrol"],
    ["R", "RIP", "120", "A rumor on the street"],
    ["D EX", "External EIGRP", "170", "A courier from the next town"],
    ["B", "iBGP", "200", "News from far away"],
    ["—", "Unreachable", "255", "Do not trust"],
  ],
  lpmTitle: "LPM beats AD",
  lpm: "For 192.168.10.45, Static 192.168.10.0/24 (AD 1) and OSPF 192.168.10.40/29 (AD 110): the /29 wins. AD is only the second rule.",
  staticTitle: "Static routing — a road drawn by a person",
  staticBody: "An admin nails a path in with ip route. Three exam favorites follow.",
  staticCards: [
    ["Standard", "ip route 192.168.20.0 255.255.255.0 10.1.1.2 — one destination net."],
    ["Default", "ip route 0.0.0.0 0.0.0.0 next-hop — gateway of last resort. Table shows S*."],
    ["Floating", "Same destination plus a higher AD. It surfaces when the main path dies."],
  ],
  floatTitle: "How floating works",
  float:
    "ip route 192.168.20.0 255.255.255.0 10.1.1.2 (AD 1) and ip route 192.168.20.0 255.255.255.0 10.1.1.6 5. Only AD 1 is in the table until the main link fails; then AD 5 installs.",
  hopTitle: "Next-hop IP versus exit interface",
  hopBody: "After the destination you may point two ways.",
  hopCards: [
    ["Next-hop IP", "The next router's IP (for example 10.1.1.2). Required on Ethernet multi-access. ARP finds that hop's MAC."],
    ["Exit interface", "Push out my port (for example GigabitEthernet0/0). Fits point-to-point. On Ethernet it can flood Proxy ARP."],
  ],
  trapTitle: "Trap",
  trap: "A lower AD still loses if the prefix is shorter. The table keeps only the lowest AD for the same destination. The * in S* is the default route. A floating route uses a trailing AD greater than 1.",
  cliTitle: "Routing commands for today",
  cliBody: "Add static, default, and floating routes, then read C, S, and S* with show ip route. Type them in the Static & Floating exam lab.",
  commands: ko.commands,
  cliCards: [
    ["ip route … next-hop", "Standard static route."],
    ["ip route 0.0.0.0 0.0.0.0", "Default route. Output shows S*."],
    ["ip route … 5", "Floating backup with AD 5."],
    ["show ip route", "Codes C/S/S*/O and [AD/metric]."],
    ["show ip route static", "Static routes only."],
    ["ping / traceroute", "Reachability and hop trace."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Cards and twelve questions use only today's LPM, AD, static, floating, and S* rules.",
};

export function day9Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
