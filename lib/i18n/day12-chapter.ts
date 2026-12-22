import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 12일차",
  title: "시계, 전화번호부, 건강검진, 일기, 전용차로",
  lede: "어제까지는 대문과 주소 통역이었다. 오늘은 시험 비중 10%인 IP 서비스의 나머지다. 장비 시계를 맞추고, 이름을 IP로 바꾸고, 상태를 묻고, 사건을 적고, 급한 통신을 먼저 보낸다.",
  mapAlt:
    "NTP, DNS, SNMP, Syslog, QoS 그림. NTP는 Stratum 0에서 3까지와 UDP 123. DNS는 A, AAAA, CNAME, MX와 UDP/TCP 53. SNMP는 GET/SET UDP 161, TRAP UDP 162. Syslog는 UDP 514와 등급 0~7. QoS는 음성 EF/DSCP 46, 영상 AF41, 대량 데이터 Best Effort.",
  mapCaption: "다섯 도우미는 각자 포트가 다르다. 숫자는 시험 답이다. NTP 123, DNS 53, SNMP 161/162, Syslog 514.",
  cards: [
    ["NTP", "시계 맞추기. UDP 123. Stratum 16은 동기화 실패."],
    ["DNS", "이름 → IP. A는 IPv4, AAAA는 IPv6, CNAME은 별명, MX는 메일."],
    ["SNMP · Syslog · QoS", "물어보기 161, 알림 162. 일기는 514. 전화는 EF 46."],
  ],
  ntpTitle: "NTP, 학교 시계를 맞추는 반장",
  ntpBody:
    "라우터, 스위치, 서버의 시계가 다르면 로그 시간도 어긋난다. NTP(Network Time Protocol)는 UDP 123으로 시계를 맞춘다. 정확도는 Stratum이다. 숫자가 작을수록 더 정확하다.",
  ntpHead: ["Stratum", "누구", "시험 포인트"],
  ntpRows: [
    ["0", "원자시계, GPS", "가장 정확. 장비에 직접 연결하지 않는다"],
    ["1", "Stratum 0에 직접 붙은 NTP 서버", "최상위 서버"],
    ["2", "Stratum 1에서 시간을 받은 라우터", "엔터프라이즈 라우터가 흔하다"],
    ["3–15", "그 아래에서 받아 오는 장비", "유효한 동기화"],
    ["16", "동기화 실패", "Unsynchronized. 시험에 자주 나온다"],
  ],
  dnsTitle: "DNS, 인터넷 전화번호부",
  dnsBody:
    "사람은 cisco.com을 외우고, 패킷은 IP로 간다. DNS가 이름을 주소로 바꾼다. 조회는 주로 UDP 53이고, 응답이 크면 TCP 53이다.",
  dnsHead: ["레코드", "바꾸는 것", "예"],
  dnsRows: [
    ["A", "이름 → IPv4", "cisco.com → 198.51.100.45"],
    ["AAAA", "이름 → IPv6", "cisco.com → 2001:db8::1"],
    ["CNAME", "별명 → 진짜 이름", "www.cisco.com → cisco.com"],
    ["MX", "메일을 받을 서버", "메일 서버 주소"],
  ],
  snmpTitle: "SNMP, 원격 건강검진",
  snmpBody:
    "관리자(Manager, NMS)가 장비(Agent)에게 상태를 묻는다. 장비 안의 항목은 MIB이고, 각 항목 번호는 OID다.",
  snmpHead: ["동작", "방향", "포트"],
  snmpRows: [
    ["GET", "매니저가 정보를 물어봄", "UDP 161"],
    ["SET", "매니저가 설정을 바꿈", "UDP 161"],
    ["TRAP", "장비가 일방적으로 알림. 응답 없음", "UDP 162"],
    ["INFORM", "알린 뒤 매니저가 받았다고 응답", "UDP 162, 확인이 있음"],
  ],
  snmpCards: [
    ["v1 / v2c", "Community 문자열이 평문이다. RO는 읽기, RW는 읽기·쓰기."],
    ["v3", "인증과 암호화를 더한다. noAuthNoPriv, authNoPriv, authPriv."],
    ["authPriv", "인증도 하고 내용도 암호화한다. v3에서 가장 강하다."],
  ],
  syslogTitle: "Syslog, 네트워크 일기장",
  syslogBody:
    "포트 up/down과 오류를 중앙 서버에 적는다. 전송은 UDP 514다. 등급 번호가 작을수록 더 심각하다. 앞글자 암기: Every Awesome Cisco Engineer Will Need Icecream Daily.",
  syslogHead: ["번호", "이름", "한 줄"],
  syslogRows: [
    ["0", "Emergency", "장비를 쓸 수 없음"],
    ["1", "Alert", "지금 당장 조치"],
    ["2", "Critical", "심각한 고장"],
    ["3", "Error", "오류"],
    ["4", "Warning", "경고"],
    ["5", "Notification", "정상 변화. 인터페이스 up/down"],
    ["6", "Informational", "정보"],
    ["7", "Debugging", "문제 해결용 상세 기록"],
  ],
  qosTitle: "QoS, 급한 차를 먼저 보낸다",
  qosBody:
    "선이 막혀도 전화와 회의가 끊기면 안 된다. QoS는 패킷에 꼬리표를 붙이고, 급한 것을 먼저 보내고, 속도를 넘긴 트래픽을 버리거나 잠시 담아 둔다.",
  qosCards: [
    ["Classification & Marking", "전화인지 영상인지 구분하고 표시한다. L2는 CoS, L3는 DSCP. 음성은 EF, DSCP 46."],
    ["Queuing / LLQ", "Low Latency Queue에 음성을 넣어 가장 먼저 보낸다. 영상은 AF41처럼 그다음, 대량은 Best Effort."],
    ["Policing", "한계를 넘으면 초과분을 버린다. Drop."],
    ["Shaping", "한계를 넘으면 버퍼에 담았다가 부드럽게 내보낸다."],
  ],
  trapTitle: "함정",
  trap: "Stratum 0은 장비에 직접 안 붙고, 16은 실패다. DNS A는 IPv4, AAAA는 IPv6. SNMP GET/SET은 161, TRAP은 162. logging trap 4는 0~4만 보낸다. Policing은 버리고 Shaping은 담아 둔다. 음성 DSCP는 46.",
  cliTitle: "오늘의 NTP · DNS · SNMP · Syslog 명령",
  cliBody: "가까운 랩은 SSH 원격 접속이다. 오늘 명령은 시계, 이름 서버, 커뮤니티, 로그 서버를 한 세트로 읽는다.",
  commands: `R1(config)# ntp server 203.0.113.10
R1(config)# ntp authenticate
R1# show ntp status
R1# show ntp associations

R1(config)# ip domain-lookup
R1(config)# ip name-server 8.8.8.8 8.8.4.4

R1(config)# snmp-server community public RO
R1(config)# snmp-server community private RW
R1(config)# snmp-server host 10.1.1.100 version 2c public

R1(config)# logging host 10.1.1.50
R1(config)# logging trap 4
R1(config)# service timestamps log datetime msec`,
  cliCards: [
    ["ntp server", "시간을 받을 서버 IP. show ntp status에서 synchronized와 Stratum을 본다."],
    ["ip name-server", "이름을 물어볼 DNS 서버. ip domain-lookup은 기본으로 켜져 있다."],
    ["community RO / RW", "v2c 읽기 전용과 읽기·쓰기. 평문이라 v3 authPriv가 더 안전하다."],
    ["snmp-server host", "TRAP을 받을 NMS. version 2c와 community를 같이 적는다."],
    ["logging trap 4", "Warning(4)과 그보다 심각한 0~4만 서버로 보낸다."],
    ["timestamps msec", "로그에 날짜와 밀리초를 붙인다. 시계가 맞아야 의미가 있다."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드와 12문제는 오늘 Stratum, DNS 레코드, SNMP 포트, Syslog 0~7, QoS의 Policing과 Shaping만 쓴다.",
  reviewTitle: "모의 오답 복습",
  reviewBody: "지금까지 모의에서 틀린 항목 10줄과, 그 줄로 만든 영문 5문항이다. 화면에서만 풀고, 인쇄물에는 넣지 않는다.",
  reviewPrintNote: "이 절은 화면 학습용이다. 인쇄하면 빠진다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 12",
  title: "Clock, phone book, checkup, diary, express lane",
  lede: "Yesterday was the gateway and the address translator. Today is the rest of IP Services, about 10% of the exam. Devices share one clock, turn names into IP addresses, report health, write a diary, and let urgent traffic go first.",
  mapAlt:
    "NTP, DNS, SNMP, Syslog, and QoS diagram. NTP runs from Stratum 0 to 3 on UDP 123. DNS records are A, AAAA, CNAME, and MX on UDP/TCP 53. SNMP GET/SET use UDP 161 and TRAP uses UDP 162. Syslog uses UDP 514 and severities 0–7. QoS marks voice EF/DSCP 46, video AF41, and bulk data Best Effort.",
  mapCaption: "Each helper has its own port. Memorize NTP 123, DNS 53, SNMP 161/162, and Syslog 514.",
  cards: [
    ["NTP", "Clock sync. UDP 123. Stratum 16 means unsynchronized."],
    ["DNS", "Name to IP. A is IPv4, AAAA is IPv6, CNAME is an alias, MX is mail."],
    ["SNMP · Syslog · QoS", "Ask on 161, notify on 162. The diary is 514. Voice is EF 46."],
  ],
  ntpTitle: "NTP, the student who sets every clock",
  ntpBody:
    "If routers, switches, and servers disagree on the time, log timestamps disagree too. NTP uses UDP 123. Accuracy is a Stratum. A smaller number is more accurate.",
  ntpHead: ["Stratum", "Who", "Exam point"],
  ntpRows: [
    ["0", "Atomic clock, GPS", "Most accurate. Not attached directly to a router"],
    ["1", "NTP server wired to Stratum 0", "Top server"],
    ["2", "Router that learned time from Stratum 1", "A common enterprise router"],
    ["3–15", "Devices further down", "Still synchronized"],
    ["16", "Sync failed", "Unsynchronized. A frequent exam answer"],
  ],
  dnsTitle: "DNS, the internet phone book",
  dnsBody:
    "People remember cisco.com. Packets use an IP. DNS turns the name into the address. Lookups usually use UDP 53, and a large answer uses TCP 53.",
  dnsHead: ["Record", "It maps", "Example"],
  dnsRows: [
    ["A", "Name → IPv4", "cisco.com → 198.51.100.45"],
    ["AAAA", "Name → IPv6", "cisco.com → 2001:db8::1"],
    ["CNAME", "Alias → real name", "www.cisco.com → cisco.com"],
    ["MX", "Mail server", "The server that accepts mail"],
  ],
  snmpTitle: "SNMP, a remote checkup",
  snmpBody:
    "A manager (NMS) asks an agent device how it feels. The catalog inside the device is the MIB. Each item number is an OID.",
  snmpHead: ["Operation", "Direction", "Port"],
  snmpRows: [
    ["GET", "Manager asks for a value", "UDP 161"],
    ["SET", "Manager changes a setting", "UDP 161"],
    ["TRAP", "Device notifies with no reply", "UDP 162"],
    ["INFORM", "Device notifies and the manager acknowledges", "UDP 162, with a confirmation"],
  ],
  snmpCards: [
    ["v1 / v2c", "The community string is clear text. RO is read-only. RW is read-write."],
    ["v3", "Adds authentication and encryption. noAuthNoPriv, authNoPriv, authPriv."],
    ["authPriv", "Both authentication and privacy. The strongest v3 level here."],
  ],
  syslogTitle: "Syslog, the network diary",
  syslogBody:
    "Interface up/down and errors are written to a central server. Transport is UDP 514. A smaller severity number is more serious. Memory line: Every Awesome Cisco Engineer Will Need Icecream Daily.",
  syslogHead: ["Number", "Name", "One line"],
  syslogRows: [
    ["0", "Emergency", "System unusable"],
    ["1", "Alert", "Act now"],
    ["2", "Critical", "Critical failure"],
    ["3", "Error", "Error"],
    ["4", "Warning", "Warning"],
    ["5", "Notification", "Normal change, such as interface up/down"],
    ["6", "Informational", "Information"],
    ["7", "Debugging", "Detailed troubleshooting"],
  ],
  qosTitle: "QoS, let the urgent car go first",
  qosBody:
    "A full link must not drop a phone call or a meeting. QoS marks the packet, sends the urgent one first, and either drops or buffers what exceeds the rate.",
  qosCards: [
    ["Classification & Marking", "Tell voice from video and mark it. Layer 2 is CoS, Layer 3 is DSCP. Voice is EF, DSCP 46."],
    ["Queuing / LLQ", "The low-latency queue sends voice first. Video such as AF41 is next. Bulk data is best effort."],
    ["Policing", "Traffic over the limit is dropped."],
    ["Shaping", "Traffic over the limit waits in a buffer and leaves smoothly."],
  ],
  trapTitle: "Trap",
  trap: "Stratum 0 is not attached to the router, and 16 means failure. DNS A is IPv4 and AAAA is IPv6. SNMP GET/SET use 161 and TRAP uses 162. logging trap 4 sends 0 through 4. Policing drops and shaping buffers. Voice DSCP is 46.",
  cliTitle: "NTP, DNS, SNMP, and Syslog commands for today",
  cliBody: "The closest lab is SSH remote access. Read today's commands as one set: clock, name server, community, and log server.",
  commands: ko.commands,
  cliCards: [
    ["ntp server", "The server IP to learn time from. show ntp status shows synchronized and the stratum."],
    ["ip name-server", "The DNS server to ask. ip domain-lookup is on by default."],
    ["community RO / RW", "v2c read-only and read-write. Clear text, so v3 authPriv is safer."],
    ["snmp-server host", "The NMS that receives traps. Include version 2c and the community."],
    ["logging trap 4", "Send Warning (4) and the more severe levels 0 through 4."],
    ["timestamps msec", "Stamp the log with date and milliseconds. The clock has to be right first."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Cards and twelve questions use only today's stratum, DNS records, SNMP ports, syslog 0–7, and QoS policing versus shaping.",
  reviewTitle: "Mock-exam miss review",
  reviewBody:
    "Ten lines collect the misses from mock exams so far. The five English items below come straight from those lines. Solve them on screen; they stay off the printout.",
  reviewPrintNote: "This section is for screen study. Printing leaves it out.",
};

export function day12Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
