import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "stratum16",
    prompt: "NTP Stratum 16은 무엇을 뜻하는가?",
    choices: ["가장 정확한 원자시계", "Stratum 1 서버", "동기화 실패, Unsynchronized", "UDP 123이 아님"],
    answer: 2,
    why: "16은 시계를 맞추지 못한 상태다. 0이 가장 정확하고 장비에 직접 붙지 않는다.",
  },
  {
    id: "stratum0",
    prompt: "Stratum 0에 대한 설명으로 맞는 것은?",
    choices: [
      "라우터에 ntp server로 직접 연결하는 주소",
      "원자시계·GPS. 장비에 직접 연결하지 않는다",
      "동기화 실패",
      "DNS 루트 서버",
    ],
    answer: 1,
    why: "Stratum 0은 기준 시계다. 라우터는 Stratum 1 이하 서버에 ntp server로 붙는다.",
  },
  {
    id: "ntp-port",
    prompt: "NTP가 사용하는 전송과 포트는?",
    choices: ["TCP 123", "UDP 123", "UDP 161", "UDP 514"],
    answer: 1,
    why: "NTP는 UDP 123이다. 161은 SNMP 질문, 514는 Syslog다.",
  },
  {
    id: "dns-a",
    prompt: "cisco.com을 IPv4 198.51.100.45로 가리키는 DNS 레코드는?",
    choices: ["AAAA", "A", "CNAME", "MX"],
    answer: 1,
    why: "A는 IPv4, AAAA는 IPv6, CNAME은 별명, MX는 메일 서버다.",
  },
  {
    id: "cname",
    prompt: "www.cisco.com이 cisco.com의 별명일 때 레코드는?",
    choices: ["A", "AAAA", "CNAME", "PTR만"],
    answer: 2,
    why: "CNAME은 별명을 진짜 이름에 연결한다.",
  },
  {
    id: "snmp-ports",
    prompt: "SNMP GET과 TRAP의 포트는?",
    choices: ["둘 다 UDP 161", "GET/SET UDP 161, TRAP UDP 162", "GET UDP 162, TRAP UDP 161", "TCP 22와 TCP 23"],
    answer: 1,
    why: "매니저가 묻는 GET/SET은 161, 장비가 알리는 TRAP은 162다. TRAP은 응답이 없다.",
  },
  {
    id: "snmpv3",
    prompt: "인증과 암호화를 같이 쓰는 SNMPv3 수준은?",
    choices: ["v2c community RO", "noAuthNoPriv", "authNoPriv", "authPriv"],
    answer: 3,
    why: "authPriv가 인증과 privacy(암호화)를 모두 쓴다. v1/v2c community는 평문이다.",
  },
  {
    id: "severity",
    prompt: "Syslog에서 인터페이스 up/down 같은 정상 변화와, 장비를 쓸 수 없는 등급은?",
    choices: ["0 Notification, 5 Emergency", "5 Notification, 0 Emergency", "7 Emergency, 4 Notification", "3 Debugging, 7 Error"],
    answer: 1,
    why: "숫자가 작을수록 심각하다. 0 Emergency, 5 Notification, 7 Debugging.",
  },
  {
    id: "trap4",
    prompt: "logging trap 4가 서버로 보내는 등급은?",
    choices: ["4만", "0부터 4까지", "4부터 7까지", "7만"],
    answer: 1,
    why: "그 숫자와 더 심각한 쪽, 즉 0~4를 보낸다. 5 Notification부터는 빠진다.",
  },
  {
    id: "dscp",
    prompt: "음성 패킷에 붙이는 DSCP 표시는?",
    choices: ["Best Effort 0", "AF41", "EF / 46", "CoS만 쓰고 DSCP는 없다"],
    answer: 2,
    why: "음성은 EF, DSCP 46이다. 영상은 AF41, 대량은 Best Effort다.",
  },
  {
    id: "police-shape",
    prompt: "속도 한계를 넘긴 트래픽을 버리는 것과 버퍼에 담는 것은?",
    choices: ["둘 다 Shaping", "Policing은 버리고 Shaping은 버퍼", "Policing은 버퍼, Shaping은 버림", "둘 다 LLQ"],
    answer: 1,
    why: "Policing은 drop, Shaping은 buffer다.",
  },
  {
    id: "llq",
    prompt: "음성을 가장 먼저 보내기 위해 넣는 대기열은?",
    choices: ["Best Effort", "LLQ, Low Latency Queue", "TRAP 큐", "Stratum 큐"],
    answer: 1,
    why: "LLQ가 저지연 전용 차로다. 분류·마킹 다음에 대기열로 보낸다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "stratum16",
    prompt: "What does NTP stratum 16 mean?",
    choices: ["The most accurate atomic clock", "A stratum 1 server", "Unsynchronized, sync failed", "Not UDP 123"],
    answer: 2,
    why: "16 means the clock is not synchronized. 0 is the most accurate and is not attached to the router.",
  },
  {
    id: "stratum0",
    prompt: "Which statement about stratum 0 is right?",
    choices: [
      "An address you enter directly with ntp server on a router",
      "Atomic clock or GPS. Not attached directly to the device",
      "Sync failure",
      "A DNS root server",
    ],
    answer: 1,
    why: "Stratum 0 is the reference clock. A router points ntp server at a stratum 1 or lower server.",
  },
  {
    id: "ntp-port",
    prompt: "Which transport and port does NTP use?",
    choices: ["TCP 123", "UDP 123", "UDP 161", "UDP 514"],
    answer: 1,
    why: "NTP is UDP 123. 161 is an SNMP query and 514 is syslog.",
  },
  {
    id: "dns-a",
    prompt: "Which DNS record points cisco.com at IPv4 198.51.100.45?",
    choices: ["AAAA", "A", "CNAME", "MX"],
    answer: 1,
    why: "A is IPv4, AAAA is IPv6, CNAME is an alias, and MX is the mail server.",
  },
  {
    id: "cname",
    prompt: "www.cisco.com is an alias of cisco.com. Which record is that?",
    choices: ["A", "AAAA", "CNAME", "PTR only"],
    answer: 2,
    why: "CNAME ties an alias to the real name.",
  },
  {
    id: "snmp-ports",
    prompt: "Which ports do SNMP GET and TRAP use?",
    choices: ["Both UDP 161", "GET/SET UDP 161, TRAP UDP 162", "GET UDP 162, TRAP UDP 161", "TCP 22 and TCP 23"],
    answer: 1,
    why: "The manager asks with GET/SET on 161. The device notifies with TRAP on 162, and a trap has no reply.",
  },
  {
    id: "snmpv3",
    prompt: "Which SNMPv3 level uses both authentication and encryption?",
    choices: ["v2c community RO", "noAuthNoPriv", "authNoPriv", "authPriv"],
    answer: 3,
    why: "authPriv authenticates and encrypts. A v1/v2c community string is clear text.",
  },
  {
    id: "severity",
    prompt: "Which syslog levels are a normal interface up/down and a system that is unusable?",
    choices: ["0 Notification, 5 Emergency", "5 Notification, 0 Emergency", "7 Emergency, 4 Notification", "3 Debugging, 7 Error"],
    answer: 1,
    why: "A smaller number is more severe. 0 is Emergency, 5 is Notification, and 7 is Debugging.",
  },
  {
    id: "trap4",
    prompt: "logging trap 4 sends which severities to the server?",
    choices: ["Only 4", "0 through 4", "4 through 7", "Only 7"],
    answer: 1,
    why: "It sends that number and the more severe levels, 0 through 4. Notification 5 and below stay off.",
  },
  {
    id: "dscp",
    prompt: "Which DSCP mark is used for voice?",
    choices: ["Best Effort 0", "AF41", "EF / 46", "CoS only, no DSCP"],
    answer: 2,
    why: "Voice is EF, DSCP 46. Video is AF41 and bulk data is best effort.",
  },
  {
    id: "police-shape",
    prompt: "Which tool drops traffic over the rate, and which one buffers it?",
    choices: ["Both are shaping", "Policing drops and shaping buffers", "Policing buffers and shaping drops", "Both are LLQ"],
    answer: 1,
    why: "Policing drops. Shaping holds the excess in a buffer.",
  },
  {
    id: "llq",
    prompt: "Which queue sends voice first?",
    choices: ["Best Effort", "LLQ, the low-latency queue", "The TRAP queue", "The stratum queue"],
    answer: 1,
    why: "LLQ is the low-delay lane. Classification and marking come before the queue.",
  },
];

export const cards = [
  { front: "Stratum", back: "작을수록 정확. 0은 원자시계·GPS. 16은 동기화 실패." },
  { front: "NTP 포트", back: "UDP 123. ntp server, show ntp status, show ntp associations." },
  { front: "DNS 레코드", back: "A=IPv4, AAAA=IPv6, CNAME=별명, MX=메일. UDP/TCP 53." },
  { front: "SNMP 포트", back: "GET/SET 161. TRAP은 162이고 응답 없음. INFORM은 확인이 있다." },
  { front: "SNMPv3", back: "authPriv가 인증+암호화. v2c community는 평문. RO 읽기, RW 쓰기." },
  { front: "Syslog 0~7", back: "0 Emergency … 5 Notification(up/down) … 7 Debugging. UDP 514." },
  { front: "logging trap 4", back: "0~4만 서버로. 5 이하는 보내지 않는다." },
  { front: "QoS 세 도구", back: "음성 EF 46은 LLQ. Policing은 버림, Shaping은 버퍼." },
];

const enCards = [
  { front: "Stratum", back: "Smaller is more accurate. 0 is atomic/GPS. 16 is unsynchronized." },
  { front: "NTP port", back: "UDP 123. ntp server, show ntp status, show ntp associations." },
  { front: "DNS records", back: "A=IPv4, AAAA=IPv6, CNAME=alias, MX=mail. UDP/TCP 53." },
  { front: "SNMP ports", back: "GET/SET 161. TRAP is 162 with no reply. INFORM is acknowledged." },
  { front: "SNMPv3", back: "authPriv is authentication plus encryption. A v2c community is clear text." },
  { front: "Syslog 0–7", back: "0 Emergency … 5 Notification (up/down) … 7 Debugging. UDP 514." },
  { front: "logging trap 4", back: "Send 0 through 4 only. Level 5 and higher numbers stay local." },
  { front: "Three QoS tools", back: "Voice EF 46 uses LLQ. Policing drops. Shaping buffers." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
