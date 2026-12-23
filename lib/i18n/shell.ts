import type { Locale } from "@/lib/locale";

export type Section = { id: string; label: string };

export type ShellCopy = {
  language: string;
  skip: string;
  daysNav: string;
  toc: string;
  progress: string;
  sectionCount: (seen: number, total: number) => string;
  clear: string;
  worksheet: string;
  lab: string;
  print: string;
  printPick: string;
  printSheet: {
    title: string;
    how: string;
    answers: string;
    waiting: string;
    bank: string;
    notes: string;
  };
  days: { id: "day1" | "day2" | "day3" | "day4" | "day5" | "day6" | "day7" | "day8" | "day9" | "day10" | "day11" | "day12" | "day13" | "day14" | "day15" | "day16" | "day17" | "day18" | "day19" | "day20" | "day21"; href: string; label: string }[];
  day1: { kicker: string; short: string; title: string; sections: Section[] };
  day2: { kicker: string; short: string; title: string; sections: Section[] };
  day3: { kicker: string; short: string; title: string; sections: Section[] };
  day4: { kicker: string; short: string; title: string; sections: Section[] };
  day5: { kicker: string; short: string; title: string; sections: Section[] };
  day6: { kicker: string; short: string; title: string; sections: Section[] };
  day7: { kicker: string; short: string; title: string; sections: Section[] };
  day8: { kicker: string; short: string; title: string; sections: Section[] };
  day9: { kicker: string; short: string; title: string; sections: Section[] };
  day10: { kicker: string; short: string; title: string; sections: Section[] };
  day11: { kicker: string; short: string; title: string; sections: Section[] };
  day12: { kicker: string; short: string; title: string; sections: Section[] };
  day13: { kicker: string; short: string; title: string; sections: Section[] };
  day14: { kicker: string; short: string; title: string; sections: Section[] };
  day15: { kicker: string; short: string; title: string; sections: Section[] };
  day16: { kicker: string; short: string; title: string; sections: Section[] };
  day17: { kicker: string; short: string; title: string; sections: Section[] };
  day18: { kicker: string; short: string; title: string; sections: Section[] };
  day19: { kicker: string; short: string; title: string; sections: Section[] };
  day20: { kicker: string; short: string; title: string; sections: Section[] };
  day21: { kicker: string; short: string; title: string; sections: Section[] };
  quiz: {
    front: string;
    back: string;
    prevCard: string;
    nextCard: string;
    correctCount: (n: number) => string;
    choices: string;
    seeScore: string;
    nextQuestion: string;
    restart: string;
    wrongOnly: string;
    best: (best: number, total: number) => string;
    score: (day: string) => string;
    perfect: (day: string) => string;
    again: string;
  };
};

const ko: ShellCopy = {
  language: "언어",
  skip: "본문으로",
  daysNav: "일차",
  toc: "교재 목차",
  progress: "읽은 절",
  sectionCount: (seen, total) => `${seen} / ${total} 절`,
  clear: "읽은 표시 지우기",
  worksheet: "학습지",
  lab: "실습",
  print: "인쇄",
  printPick: "여러 날 인쇄",
  printSheet: {
    title: "연습문제 25",
    how: "보기에서 하나를 고른다. 두 개 이상이면 모두 표시한다. 정답은 다음 장이다.",
    answers: "연습문제 정답",
    waiting: "문제를 고르는 중",
    bank: "문제 은행",
    notes: "오늘 자료",
  },
  days: [
    { id: "day1", href: "/", label: "1일차" },
    { id: "day2", href: "/day/2", label: "2일차" },
    { id: "day3", href: "/day/3", label: "3일차" },
    { id: "day4", href: "/day/4", label: "4일차" },
    { id: "day5", href: "/day/5", label: "5일차" },
    { id: "day6", href: "/day/6", label: "6일차" },
    { id: "day7", href: "/day/7", label: "7일차" },
    { id: "day8", href: "/day/8", label: "8일차" },
    { id: "day9", href: "/day/9", label: "9일차" },
    { id: "day10", href: "/day/10", label: "10일차" },
    { id: "day11", href: "/day/11", label: "11일차" },
    { id: "day12", href: "/day/12", label: "12일차" },
    { id: "day13", href: "/day/13", label: "13일차" },
    { id: "day14", href: "/day/14", label: "14일차" },
    { id: "day15", href: "/day/15", label: "15일차" },
    { id: "day16", href: "/day/16", label: "16일차" },
    { id: "day17", href: "/day/17", label: "17일차" },
    { id: "day18", href: "/day/18", label: "18일차" },
    { id: "day19", href: "/day/19", label: "19일차" },
    { id: "day20", href: "/day/20", label: "20일차" },
    { id: "day21", href: "/day/21", label: "21일차" },
  ],
  day1: {
    kicker: "1일차 교재",
    short: "1일차",
    title: "CCNA 200-301 1일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "bones", label: "네트워크의 뼈대" },
      { id: "devices", label: "장비 세 가지" },
      { id: "osi", label: "OSI 7계층" },
      { id: "tcpip", label: "TCP/IP와 포장" },
      { id: "address", label: "주소의 첫걸음" },
      { id: "cli", label: "코드랩" },
      { id: "quiz", label: "1일차 퀴즈" },
    ],
  },
  day2: {
    kicker: "2일차 교재",
    short: "2일차",
    title: "CCNA 200-301 2일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "frame", label: "이더넷 프레임" },
      { id: "arp", label: "ARP" },
      { id: "switch", label: "스위치 다섯 동작" },
      { id: "media", label: "케이블과 PoE" },
      { id: "cli", label: "CLI와 오류" },
      { id: "quiz", label: "2일차 퀴즈" },
    ],
  },
  day3: {
    kicker: "3일차 교재",
    short: "3일차",
    title: "CCNA 200-301 3일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "ipv4", label: "IPv4" },
      { id: "private", label: "사설과 특수 주소" },
      { id: "subnet", label: "서브네팅" },
      { id: "cli", label: "IP 명령" },
      { id: "quiz", label: "3일차 퀴즈" },
    ],
  },
  day4: {
    kicker: "4일차 교재",
    short: "4일차",
    title: "CCNA 200-301 4일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "shorten", label: "축약" },
      { id: "types", label: "주소 종류" },
      { id: "slaac", label: "EUI-64와 SLAAC" },
      { id: "cli", label: "IPv6 명령" },
      { id: "quiz", label: "4일차 퀴즈" },
    ],
  },
  day5: {
    kicker: "5일차 교재",
    short: "5일차",
    title: "CCNA 200-301 5일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "vlan", label: "VLAN" },
      { id: "ports", label: "Access와 Trunk" },
      { id: "route", label: "Inter-VLAN" },
      { id: "cli", label: "스위치 명령" },
      { id: "quiz", label: "5일차 퀴즈" },
    ],
  },
  day6: {
    kicker: "6일차 교재",
    short: "6일차",
    title: "CCNA 200-301 6일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "loop", label: "STP 루프" },
      { id: "elect", label: "Root 선출" },
      { id: "rstp", label: "RSTP와 Guard" },
      { id: "cli", label: "STP 명령" },
      { id: "quiz", label: "6일차 퀴즈" },
    ],
  },
  day7: {
    kicker: "7일차 교재",
    short: "7일차",
    title: "CCNA 200-301 7일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "ether", label: "EtherChannel" },
      { id: "cdp", label: "CDP와 LLDP" },
      { id: "cli", label: "묶기와 명함 명령" },
      { id: "quiz", label: "7일차 퀴즈" },
    ],
  },
  day8: {
    kicker: "8일차 교재",
    short: "8일차",
    title: "CCNA 200-301 8일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "rf", label: "주파수" },
      { id: "arch", label: "AP와 WLC" },
      { id: "sec", label: "무선 보안" },
      { id: "cli", label: "WLC 명령" },
      { id: "quiz", label: "8일차 퀴즈" },
    ],
  },
  day9: {
    kicker: "9일차 교재",
    short: "9일차",
    title: "CCNA 200-301 9일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "rules", label: "3대 규칙" },
      { id: "static", label: "정적 라우팅" },
      { id: "hop", label: "Next-Hop" },
      { id: "cli", label: "라우팅 명령" },
      { id: "quiz", label: "9일차 퀴즈" },
    ],
  },
  day10: {
    kicker: "10일차 교재",
    short: "10일차",
    title: "CCNA 200-301 10일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "ospf", label: "OSPF와 Cost" },
      { id: "rid", label: "Router ID" },
      { id: "neighbor", label: "이웃과 DR" },
      { id: "cli", label: "OSPF 명령" },
      { id: "quiz", label: "10일차 퀴즈" },
    ],
  },
  day11: {
    kicker: "11일차 교재",
    short: "11일차",
    title: "CCNA 200-301 11일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "fhrp", label: "FHRP와 HSRP" },
      { id: "dhcp", label: "DHCP와 Relay" },
      { id: "nat", label: "NAT와 PAT" },
      { id: "cli", label: "IP 서비스 명령" },
      { id: "quiz", label: "11일차 퀴즈" },
      { id: "review", label: "모의 오답 복습" },
    ],
  },
  day12: {
    kicker: "12일차 교재",
    short: "12일차",
    title: "CCNA 200-301 12일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "ntp", label: "NTP와 Stratum" },
      { id: "dns", label: "DNS 레코드" },
      { id: "snmp", label: "SNMP" },
      { id: "syslog", label: "Syslog 등급" },
      { id: "qos", label: "QoS" },
      { id: "cli", label: "관리 명령" },
      { id: "quiz", label: "12일차 퀴즈" },
      { id: "review", label: "모의 오답 복습" },
    ],
  },
  day13: {
    kicker: "13일차 교재",
    short: "13일차",
    title: "CCNA 200-301 13일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "cia", label: "CIA와 공격" },
      { id: "ssh", label: "Telnet과 SSH" },
      { id: "aaa", label: "AAA" },
      { id: "policy", label: "비밀번호와 문" },
      { id: "cli", label: "SSH 명령" },
      { id: "watch", label: "강의" },
      { id: "quiz", label: "13일차 퀴즈" },
      { id: "review", label: "모의 오답 복습" },
    ],
  },
  day14: {
    kicker: "14일차 교재",
    short: "14일차",
    title: "CCNA 200-301 14일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "rules", label: "ACL 규칙" },
      { id: "kinds", label: "표준과 확장" },
      { id: "wild", label: "와일드카드" },
      { id: "cli", label: "ACL 명령" },
      { id: "quiz", label: "14일차 퀴즈" },
    ],
  },
  day15: {
    kicker: "15일차 교재",
    short: "15일차",
    title: "CCNA 200-301 15일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "portsec", label: "포트 보안" },
      { id: "snoop", label: "스누핑과 DAI" },
      { id: "dot1x", label: "802.1X" },
      { id: "cli", label: "스위치 보안 명령" },
      { id: "quiz", label: "15일차 퀴즈" },
    ],
  },
  day16: {
    kicker: "16일차 교재",
    short: "16일차",
    title: "CCNA 200-301 16일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "vpn", label: "VPN" },
      { id: "fw", label: "방화벽과 IPS" },
      { id: "wlan", label: "WPA2와 WPA3" },
      { id: "cli", label: "확인 명령" },
      { id: "quiz", label: "16일차 퀴즈" },
    ],
  },
  day17: {
    kicker: "17일차 교재",
    short: "17일차",
    title: "CCNA 200-301 17일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "planes", label: "세 평면" },
      { id: "sdn", label: "Northbound와 Southbound" },
      { id: "fabric", label: "Fabric" },
      { id: "cli", label: "확인 명령" },
      { id: "quiz", label: "17일차 퀴즈" },
    ],
  },
  day18: {
    kicker: "18일차 교재",
    short: "18일차",
    title: "CCNA 200-301 18일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "rest", label: "REST" },
      { id: "data", label: "JSON과 YAML" },
      { id: "tools", label: "자동화 도구" },
      { id: "cli", label: "확인 명령" },
      { id: "quiz", label: "18일차 퀴즈" },
    ],
  },
  day19: {
    kicker: "19일차 교재",
    short: "19일차",
    title: "CCNA 200-301 19일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "virt", label: "가상화" },
      { id: "cloud", label: "클라우드" },
      { id: "ai", label: "AI" },
      { id: "cli", label: "장애 확인" },
      { id: "quiz", label: "19일차 퀴즈" },
    ],
  },
  day20: {
    kicker: "20일차 교재",
    short: "20일차",
    title: "CCNA 200-301 20일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "rules", label: "랩 규칙" },
      { id: "switch", label: "스위칭 패턴" },
      { id: "route", label: "라우팅 패턴" },
      { id: "cli", label: "TFTP와 FTP" },
      { id: "quiz", label: "20일차 퀴즈" },
    ],
  },
  day21: {
    kicker: "21일차 교재",
    short: "21일차",
    title: "CCNA 200-301 21일차",
    sections: [
      { id: "open", label: "오늘의 지도" },
      { id: "ports", label: "포트" },
      { id: "numbers", label: "AD와 타이머" },
      { id: "subnet", label: "서브넷" },
      { id: "cli", label: "마지막 함정" },
      { id: "quiz", label: "21일차 퀴즈" },
    ],
  },
  quiz: {
    front: "앞면",
    back: "뒷면",
    prevCard: "이전 카드",
    nextCard: "다음 카드",
    correctCount: (n) => `맞힌 개수 ${n}`,
    choices: "보기",
    seeScore: "점수 보기",
    nextQuestion: "다음 문제",
    restart: "처음부터 다시",
    wrongOnly: "오답만 다시",
    best: (best, total) => `이 브라우저에서 가장 높았던 점수 ${best} / ${total}`,
    score: (day) =>
      day === "day21"
        ? "21일차 점수"
        : day === "day20"
        ? "20일차 점수"
        : day === "day19"
        ? "19일차 점수"
        : day === "day18"
        ? "18일차 점수"
        : day === "day17"
        ? "17일차 점수"
        : day === "day16"
        ? "16일차 점수"
        : day === "day15"
        ? "15일차 점수"
        : day === "day14"
        ? "14일차 점수"
        : day === "day13"
        ? "13일차 점수"
        : day === "day12"
        ? "12일차 점수"
        : day === "day11"
        ? "11일차 점수"
        : day === "day10"
        ? "10일차 점수"
        : day === "day9"
        ? "9일차 점수"
        : day === "day8"
        ? "8일차 점수"
        : day === "day7"
          ? "7일차 점수"
          : day === "day6"
          ? "6일차 점수"
          : day === "day5"
            ? "5일차 점수"
            : day === "day4"
              ? "4일차 점수"
              : day === "day3"
                ? "3일차 점수"
                : day === "day2"
                  ? "2일차 점수"
                  : "1일차 점수",
    perfect: (day) =>
      day === "day21"
        ? "이번 라운드를 모두 맞혔다. SSH 22, TACACS+ 49, RADIUS 1812, OSPF AD 110, /23의 510, LPM, Stratum 16만 내일 한 번 더 말하면 된다."
        :       day === "day20"
        ? "이번 라운드를 모두 맞혔다. 저장, voice vlan, allowed vlan add, FE80 출구, overload, TFTP 69만 내일 한 번 더 말하면 된다."
        :       day === "day19"
        ? "이번 라운드를 모두 맞혔다. Type 1과 Type 2, 컨테이너, VRF, IaaS·SaaS, EXSTART의 MTU만 내일 한 번 더 말하면 된다."
        :       day === "day18"
        ? "이번 라운드를 모두 맞혔다. GET과 POST, 201·401·403, JSON 큰따옴표, Ansible push, Terraform state만 내일 한 번 더 말하면 된다."
        :       day === "day17"
        ? "이번 라운드를 모두 맞혔다. 데이터·컨트롤·관리, northbound REST, southbound NETCONF, VXLAN만 내일 한 번 더 말하면 된다."
        :       day === "day16"
        ? "이번 라운드를 모두 맞혔다. ESP와 AH, IKE 500, IDS와 IPS, WPA2 AES+CCMP, WPA3 SAE만 내일 한 번 더 말하면 된다."
        :       day === "day15"
        ? "이번 라운드를 모두 맞혔다. access 먼저, 기본 shutdown, restrict와 protect, snooping untrusted, DAI와 binding table만 내일 한 번 더 말하면 된다."
        :       day === "day14"
        ? "이번 라운드를 모두 맞혔다. 첫 일치, 숨은 deny, 표준은 목적지 가까이, 와일드카드 0.0.0.255, access-class만 내일 한 번 더 말하면 된다."
        :       day === "day13"
        ? "이번 라운드를 모두 맞혔다. CIA, SSH 22, enable secret, TACACS+ TCP 49 전체 암호화, RADIUS 1812만 내일 한 번 더 말하면 된다."
        : day === "day12"
        ? "이번 라운드를 모두 맞혔다. Stratum 16, A와 AAAA, SNMP 161/162, Syslog 0~7, logging trap 4, EF 46, Policing과 Shaping만 내일 한 번 더 말하면 된다."
        : day === "day11"
        ? "이번 라운드를 모두 맞혔다. HSRP preempt는 기본 꺼짐, DORA와 67/68, helper는 클라이언트 포트, PAT overload, Inside Local/Global만 내일 한 번 더 말하면 된다."
        : day === "day10"
        ? "이번 라운드를 모두 맞혔다. RID는 Loopback 먼저, Cost는 1 미만이면 1, DR은 비선점, passive-interface만 내일 한 번 더 말하면 된다."
        : day === "day9"
        ? "이번 라운드를 모두 맞혔다. LPM이 AD보다 먼저, S*, 플로팅 AD, Connected 0·Static 1·OSPF 110만 내일 한 번 더 말하면 된다."
        : day === "day8"
        ? "이번 라운드를 모두 맞혔다. 1·6·11, CAPWAP 5246/5247, FlexConnect Standalone, WPA3·Enterprise만 내일 한 번 더 말하면 된다."
        : day === "day7"
          ? "이번 라운드를 모두 맞혔다. Active+Passive는 묶이고, Passive+Passive와 Auto+Auto는 실패, CDP 60/180·LLDP 30/120만 내일 한 번 더 말하면 된다."
          : day === "day6"
            ? "이번 라운드를 모두 맞혔다. 작은 BID가 Root, Discarding, Access에만 PortFast·BPDU Guard만 내일 한 번 더 말하면 된다."
            : day === "day5"
              ? "이번 라운드를 모두 맞혔다. auto+auto는 Access, encapsulation dot1q 먼저, ip routing만 내일 한 번 더 말하면 된다."
              : day === "day4"
                ? "이번 라운드를 모두 맞혔다. :: 는 한 번, FE80은 같은 선, ipv6 unicast-routing만 내일 한 번 더 말하면 된다."
                : day === "day3"
                  ? "이번 라운드를 모두 맞혔다. 172.16~172.31, /26의 64, no shutdown만 내일 한 번 더 말하면 된다."
                  : day === "day2"
                    ? "이번 라운드를 모두 맞혔다. 64~1518, 게이트웨이 MAC, 300초만 내일 한 번 더 말하면 된다."
                    : "이번 라운드를 모두 맞혔다. 도메인 개수와 PDU 이름만 내일 한 번 더 말하면 된다.",
    again: "틀린 문항의 해설이 오늘 장의 핵심이다. 오답만 다시 풀면 그 문장이 남는다.",
  },
};

const en: ShellCopy = {
  language: "Language",
  skip: "Skip to content",
  daysNav: "Day",
  toc: "Contents",
  progress: "Sections read",
  sectionCount: (seen, total) => `${seen} / ${total} sections`,
  clear: "Clear read marks",
  worksheet: "Sheet",
  lab: "Lab",
  print: "Print",
  printPick: "Print selected days",
  printSheet: {
    title: "25 practice problems",
    how: "Circle one choice. If more than one answer is right, mark every one. Answers are on the next page.",
    answers: "Practice answers",
    waiting: "Picking problems",
    bank: "Question bank",
    notes: "Today's notes",
  },
  days: [
    { id: "day1", href: "/", label: "Day 1" },
    { id: "day2", href: "/day/2", label: "Day 2" },
    { id: "day3", href: "/day/3", label: "Day 3" },
    { id: "day4", href: "/day/4", label: "Day 4" },
    { id: "day5", href: "/day/5", label: "Day 5" },
    { id: "day6", href: "/day/6", label: "Day 6" },
    { id: "day7", href: "/day/7", label: "Day 7" },
    { id: "day8", href: "/day/8", label: "Day 8" },
    { id: "day9", href: "/day/9", label: "Day 9" },
    { id: "day10", href: "/day/10", label: "Day 10" },
    { id: "day11", href: "/day/11", label: "Day 11" },
    { id: "day12", href: "/day/12", label: "Day 12" },
    { id: "day13", href: "/day/13", label: "Day 13" },
    { id: "day14", href: "/day/14", label: "Day 14" },
    { id: "day15", href: "/day/15", label: "Day 15" },
    { id: "day16", href: "/day/16", label: "Day 16" },
    { id: "day17", href: "/day/17", label: "Day 17" },
    { id: "day18", href: "/day/18", label: "Day 18" },
    { id: "day19", href: "/day/19", label: "Day 19" },
    { id: "day20", href: "/day/20", label: "Day 20" },
    { id: "day21", href: "/day/21", label: "Day 21" },
  ],
  day1: {
    kicker: "Day 1 notes",
    short: "Day 1",
    title: "CCNA 200-301 Day 1",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "bones", label: "Network basics" },
      { id: "devices", label: "Three devices" },
      { id: "osi", label: "OSI layers" },
      { id: "tcpip", label: "TCP/IP and packing" },
      { id: "address", label: "First addresses" },
      { id: "cli", label: "Code Lab" },
      { id: "quiz", label: "Day 1 quiz" },
    ],
  },
  day2: {
    kicker: "Day 2 notes",
    short: "Day 2",
    title: "CCNA 200-301 Day 2",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "frame", label: "Ethernet frame" },
      { id: "arp", label: "ARP" },
      { id: "switch", label: "Five switch actions" },
      { id: "media", label: "Cables and PoE" },
      { id: "cli", label: "CLI and errors" },
      { id: "quiz", label: "Day 2 quiz" },
    ],
  },
  day3: {
    kicker: "Day 3 notes",
    short: "Day 3",
    title: "CCNA 200-301 Day 3",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "ipv4", label: "IPv4" },
      { id: "private", label: "Private and special" },
      { id: "subnet", label: "Subnetting" },
      { id: "cli", label: "IP commands" },
      { id: "quiz", label: "Day 3 quiz" },
    ],
  },
  day4: {
    kicker: "Day 4 notes",
    short: "Day 4",
    title: "CCNA 200-301 Day 4",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "shorten", label: "Shortening" },
      { id: "types", label: "Address types" },
      { id: "slaac", label: "EUI-64 and SLAAC" },
      { id: "cli", label: "IPv6 commands" },
      { id: "quiz", label: "Day 4 quiz" },
    ],
  },
  day5: {
    kicker: "Day 5 notes",
    short: "Day 5",
    title: "CCNA 200-301 Day 5",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "vlan", label: "VLANs" },
      { id: "ports", label: "Access and trunk" },
      { id: "route", label: "Inter-VLAN" },
      { id: "cli", label: "Switch commands" },
      { id: "quiz", label: "Day 5 quiz" },
    ],
  },
  day6: {
    kicker: "Day 6 notes",
    short: "Day 6",
    title: "CCNA 200-301 Day 6",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "loop", label: "STP loops" },
      { id: "elect", label: "Root election" },
      { id: "rstp", label: "RSTP and Guard" },
      { id: "cli", label: "STP commands" },
      { id: "quiz", label: "Day 6 quiz" },
    ],
  },
  day7: {
    kicker: "Day 7 notes",
    short: "Day 7",
    title: "CCNA 200-301 Day 7",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "ether", label: "EtherChannel" },
      { id: "cdp", label: "CDP and LLDP" },
      { id: "cli", label: "Bundle and badge commands" },
      { id: "quiz", label: "Day 7 quiz" },
    ],
  },
  day8: {
    kicker: "Day 8 notes",
    short: "Day 8",
    title: "CCNA 200-301 Day 8",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "rf", label: "RF bands" },
      { id: "arch", label: "AP and WLC" },
      { id: "sec", label: "Wireless security" },
      { id: "cli", label: "WLC commands" },
      { id: "quiz", label: "Day 8 quiz" },
    ],
  },
  day9: {
    kicker: "Day 9 notes",
    short: "Day 9",
    title: "CCNA 200-301 Day 9",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "rules", label: "Three rules" },
      { id: "static", label: "Static routes" },
      { id: "hop", label: "Next hop" },
      { id: "cli", label: "Routing commands" },
      { id: "quiz", label: "Day 9 quiz" },
    ],
  },
  day10: {
    kicker: "Day 10 notes",
    short: "Day 10",
    title: "CCNA 200-301 Day 10",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "ospf", label: "OSPF and cost" },
      { id: "rid", label: "Router ID" },
      { id: "neighbor", label: "Neighbors and DR" },
      { id: "cli", label: "OSPF commands" },
      { id: "quiz", label: "Day 10 quiz" },
    ],
  },
  day11: {
    kicker: "Day 11 notes",
    short: "Day 11",
    title: "CCNA 200-301 Day 11",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "fhrp", label: "FHRP and HSRP" },
      { id: "dhcp", label: "DHCP and relay" },
      { id: "nat", label: "NAT and PAT" },
      { id: "cli", label: "IP Services commands" },
      { id: "quiz", label: "Day 11 quiz" },
      { id: "review", label: "Mock miss review" },
    ],
  },
  day12: {
    kicker: "Day 12 notes",
    short: "Day 12",
    title: "CCNA 200-301 Day 12",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "ntp", label: "NTP and stratum" },
      { id: "dns", label: "DNS records" },
      { id: "snmp", label: "SNMP" },
      { id: "syslog", label: "Syslog levels" },
      { id: "qos", label: "QoS" },
      { id: "cli", label: "Management commands" },
      { id: "quiz", label: "Day 12 quiz" },
      { id: "review", label: "Mock miss review" },
    ],
  },
  day13: {
    kicker: "Day 13 notes",
    short: "Day 13",
    title: "CCNA 200-301 Day 13",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "cia", label: "CIA and attacks" },
      { id: "ssh", label: "Telnet and SSH" },
      { id: "aaa", label: "AAA" },
      { id: "policy", label: "Passwords and doors" },
      { id: "cli", label: "SSH commands" },
      { id: "watch", label: "Lessons" },
      { id: "quiz", label: "Day 13 quiz" },
      { id: "review", label: "Mock miss review" },
    ],
  },
  day14: {
    kicker: "Day 14 notes",
    short: "Day 14",
    title: "CCNA 200-301 Day 14",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "rules", label: "ACL rules" },
      { id: "kinds", label: "Standard and extended" },
      { id: "wild", label: "Wildcards" },
      { id: "cli", label: "ACL commands" },
      { id: "quiz", label: "Day 14 quiz" },
    ],
  },
  day15: {
    kicker: "Day 15 notes",
    short: "Day 15",
    title: "CCNA 200-301 Day 15",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "portsec", label: "Port security" },
      { id: "snoop", label: "Snooping and DAI" },
      { id: "dot1x", label: "802.1X" },
      { id: "cli", label: "Switch security commands" },
      { id: "quiz", label: "Day 15 quiz" },
    ],
  },
  day16: {
    kicker: "Day 16 notes",
    short: "Day 16",
    title: "CCNA 200-301 Day 16",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "vpn", label: "VPN" },
      { id: "fw", label: "Firewall and IPS" },
      { id: "wlan", label: "WPA2 and WPA3" },
      { id: "cli", label: "Check commands" },
      { id: "quiz", label: "Day 16 quiz" },
    ],
  },
  day17: {
    kicker: "Day 17 notes",
    short: "Day 17",
    title: "CCNA 200-301 Day 17",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "planes", label: "Three planes" },
      { id: "sdn", label: "Northbound and southbound" },
      { id: "fabric", label: "Fabric" },
      { id: "cli", label: "Check commands" },
      { id: "quiz", label: "Day 17 quiz" },
    ],
  },
  day18: {
    kicker: "Day 18 notes",
    short: "Day 18",
    title: "CCNA 200-301 Day 18",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "rest", label: "REST" },
      { id: "data", label: "JSON and YAML" },
      { id: "tools", label: "Automation tools" },
      { id: "cli", label: "Check commands" },
      { id: "quiz", label: "Day 18 quiz" },
    ],
  },
  day19: {
    kicker: "Day 19 notes",
    short: "Day 19",
    title: "CCNA 200-301 Day 19",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "virt", label: "Virtualization" },
      { id: "cloud", label: "Cloud" },
      { id: "ai", label: "AI" },
      { id: "cli", label: "Fault checks" },
      { id: "quiz", label: "Day 19 quiz" },
    ],
  },
  day20: {
    kicker: "Day 20 notes",
    short: "Day 20",
    title: "CCNA 200-301 Day 20",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "rules", label: "Lab rules" },
      { id: "switch", label: "Switching patterns" },
      { id: "route", label: "Routing patterns" },
      { id: "cli", label: "TFTP and FTP" },
      { id: "quiz", label: "Day 20 quiz" },
    ],
  },
  day21: {
    kicker: "Day 21 notes",
    short: "Day 21",
    title: "CCNA 200-301 Day 21",
    sections: [
      { id: "open", label: "Today's map" },
      { id: "ports", label: "Ports" },
      { id: "numbers", label: "AD and timers" },
      { id: "subnet", label: "Subnets" },
      { id: "cli", label: "Last traps" },
      { id: "quiz", label: "Day 21 quiz" },
    ],
  },
  quiz: {
    front: "Front",
    back: "Back",
    prevCard: "Previous card",
    nextCard: "Next card",
    correctCount: (n) => `Correct ${n}`,
    choices: "Choices",
    seeScore: "See score",
    nextQuestion: "Next question",
    restart: "Start over",
    wrongOnly: "Retry missed",
    best: (best, total) => `Best score in this browser: ${best} / ${total}`,
    score: (day) =>
      day === "day21"
        ? "Day 21 score"
        : day === "day20"
        ? "Day 20 score"
        : day === "day19"
        ? "Day 19 score"
        : day === "day18"
        ? "Day 18 score"
        : day === "day17"
        ? "Day 17 score"
        : day === "day16"
        ? "Day 16 score"
        : day === "day15"
        ? "Day 15 score"
        : day === "day14"
        ? "Day 14 score"
        : day === "day13"
        ? "Day 13 score"
        : day === "day12"
        ? "Day 12 score"
        : day === "day11"
        ? "Day 11 score"
        : day === "day10"
        ? "Day 10 score"
        : day === "day9"
        ? "Day 9 score"
        : day === "day8"
        ? "Day 8 score"
        : day === "day7"
          ? "Day 7 score"
          : day === "day6"
            ? "Day 6 score"
            : day === "day5"
              ? "Day 5 score"
              : day === "day4"
                ? "Day 4 score"
                : day === "day3"
                  ? "Day 3 score"
                  : day === "day2"
                    ? "Day 2 score"
                    : "Day 1 score",
    perfect: (day) =>
      day === "day21"
        ? "You got this round. Say SSH 22, TACACS+ 49, RADIUS 1812, OSPF AD 110, 510 hosts in a /23, longest prefix, and stratum 16 once more tomorrow."
        :       day === "day20"
        ? "You got this round. Say save, voice vlan, allowed vlan add, the FE80 exit interface, overload, and TFTP 69 once more tomorrow."
        :       day === "day19"
        ? "You got this round. Say Type 1 versus Type 2, containers, VRF, IaaS versus SaaS, and MTU at EXSTART once more tomorrow."
        :       day === "day18"
        ? "You got this round. Say GET and POST, 201/401/403, JSON double quotes, Ansible push, and Terraform state once more tomorrow."
        :       day === "day17"
        ? "You got this round. Say data, control, management, northbound REST, southbound NETCONF, and VXLAN once more tomorrow."
        :       day === "day16"
        ? "You got this round. Say ESP versus AH, IKE 500, IDS versus IPS, WPA2 AES+CCMP, and WPA3 SAE once more tomorrow."
        :       day === "day15"
        ? "You got this round. Say access first, default shutdown, restrict versus protect, snooping untrusted, and DAI with the binding table once more tomorrow."
        :       day === "day14"
        ? "You got this round. Say first match, implicit deny, standard near the destination, wildcard 0.0.0.255, and access-class once more tomorrow."
        :       day === "day13"
        ? "You got this round. Say CIA, SSH 22, enable secret, TACACS+ TCP 49 whole-packet encryption, and RADIUS 1812 once more tomorrow."
        : day === "day12"
        ? "You got this round. Say stratum 16, A versus AAAA, SNMP 161/162, syslog 0 through 7, logging trap 4, EF 46, and policing versus shaping once more tomorrow."
        : day === "day11"
        ? "You got this round. Say HSRP preempt is off, DORA with 67/68, helper on the client port, PAT overload, and Inside Local versus Inside Global once more tomorrow."
        : day === "day10"
        ? "You got this round. Say loopback before a physical RID, cost below 1 becomes 1, DR is non-preemptive, and passive-interface once more tomorrow."
        : day === "day9"
        ? "You got this round. Say LPM before AD, S*, floating AD, and Connected 0 / Static 1 / OSPF 110 once more tomorrow."
        : day === "day8"
        ? "You got this round. Say 1-6-11, CAPWAP 5246/5247, FlexConnect Standalone, and WPA3 Enterprise once more tomorrow."
        : day === "day7"
          ? "You got this round. Say Active+Passive bundles, Passive+Passive and Auto+Auto fail, and CDP 60/180 with LLDP 30/120 once more tomorrow."
          : day === "day6"
            ? "You got this round. Say lowest BID is Root, Discarding, and PortFast with BPDU Guard only on access once more tomorrow."
            : day === "day5"
              ? "You got this round. Say auto+auto stays Access, encapsulation dot1q first, and ip routing once more tomorrow."
              : day === "day4"
                ? "You got this round. Say :: once, FE80 stays on the link, and ipv6 unicast-routing once more tomorrow."
                : day === "day3"
                  ? "You got this round. Say 172.16–172.31, a /26 block of 64, and no shutdown once more tomorrow."
                  : day === "day2"
                    ? "You got this round. Say 64–1518, gateway MAC, and 300 seconds once more tomorrow."
                    : "You got this round. Say the domain counts and PDU names once more tomorrow.",
    again: "The explanation on a miss is today's point. Retry only those and the sentence sticks.",
  },
};

export function shellCopy(locale: Locale) {
  return locale === "en" ? en : ko;
}
