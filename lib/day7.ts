import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "lacp-ap",
    prompt: "SW1은 channel-group 1 mode passive, SW2는 mode active다. EtherChannel이 묶일까?",
    choices: ["아니요. Passive면 항상 실패", "네. Active + Passive는 성공", "On이 아니면 절대 안 됨", "PAgP로만 가능"],
    answer: 1,
    why: "LACP는 Active가 한쪽에만 있어도 협상이 된다. Passive + Passive만 실패한다.",
  },
  {
    id: "match-three",
    prompt: "EtherChannel 멤버가 반드시 맞춰야 하는 항목으로 가장 알맞은 묶음은?",
    choices: ["IP 주소만", "Speed/Duplex, Access·Trunk 모드, VLAN·Allowed·Native", "호스트 이름만", "CDP Holdtime만"],
    answer: 1,
    why: "속도·듀플렉스, 포트 모드, VLAN 관련 값이 하나라도 다르면 묶음이 깨진다.",
  },
  {
    id: "cdp-detail",
    prompt: "이웃의 IP와 IOS 버전까지 보려면?",
    choices: ["show cdp neighbors", "show cdp neighbors detail", "show lldp timers", "show vlan brief"],
    answer: 1,
    why: "요약 목록에는 이름과 포트 위주고, detail에 IP와 소프트웨어가 나온다.",
  },
  {
    id: "lacp-pp",
    prompt: "LACP Passive + Passive의 결과는?",
    choices: ["성공", "실패", "PAgP로 자동 전환", "항상 On으로 바뀜"],
    answer: 1,
    why: "둘 다 기다리기만 하면 아무도 먼저 제안하지 않는다.",
  },
  {
    id: "pagp-aa",
    prompt: "PAgP Auto + Auto는?",
    choices: ["성공", "실패", "LACP로 바뀜", "항상 Desirable 필요 없음"],
    answer: 1,
    why: "Desirable이 한쪽이라도 있어야 한다. Auto + Auto는 실패.",
  },
  {
    id: "cdp-timers",
    prompt: "CDP Hello와 Holdtime 기본값은?",
    choices: ["30초 / 120초", "60초 / 180초", "2초 / 20초", "15초 / 15초"],
    answer: 1,
    why: "CDP는 60초마다 보내고 180초 동안 보관한다.",
  },
  {
    id: "lldp-timers",
    prompt: "LLDP Hello와 Holdtime 기본값은?",
    choices: ["60초 / 180초", "30초 / 120초", "2초 / 6초", "90초 / 270초"],
    answer: 1,
    why: "LLDP는 30초 Hello, 120초 Holdtime이다.",
  },
  {
    id: "max-active",
    prompt: "EtherChannel 활성 포트 최대(일반 암기)는?",
    choices: ["2개", "4개", "8개", "64개"],
    answer: 2,
    why: "활성 멤버는 최대 8개. LACP는 백업 포함 16개까지 지정할 수 있다.",
  },
  {
    id: "static-on",
    prompt: "프로토콜 없이 강제 묶는 모드는?",
    choices: ["active", "passive", "on", "auto"],
    answer: 2,
    why: "Static은 on + on만 성공한다. 협상 메시지가 없다.",
  },
  {
    id: "edge-security",
    prompt: "WAN·사용자 포트에서 CDP를 끄는 명령은?",
    choices: ["cdp run", "no cdp enable", "lldp run", "channel-group 1 mode on"],
    answer: 1,
    why: "인터페이스에서 no cdp enable. 전역 끄기는 no cdp run이다.",
  },
  {
    id: "show-summary",
    prompt: "Port-Channel 상태 코드 SU와 멤버 P를 보려면?",
    choices: ["show ip route", "show etherchannel summary", "show spanning-tree", "ping"],
    answer: 1,
    why: "summary에서 Layer 2·In use(SU)와 Bundled(P)를 확인한다.",
  },
  {
    id: "lldp-standard",
    prompt: "멀티벤더 이웃 탐색 표준은?",
    choices: ["CDP", "PAgP", "LLDP (IEEE 802.1ab)", "DTP"],
    answer: 2,
    why: "LLDP는 개방 표준이다. CDP와 PAgP는 시스코 쪽이다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "lacp-ap",
    prompt: "SW1 uses channel-group 1 mode passive; SW2 uses mode active. Does the EtherChannel form?",
    choices: ["No. Passive always fails", "Yes. Active + Passive succeeds", "Only with on", "Only with PAgP"],
    answer: 1,
    why: "LACP needs at least one Active. Passive + Passive is the only failing pair.",
  },
  {
    id: "match-three",
    prompt: "Best set of settings that must match on EtherChannel members?",
    choices: ["IP addresses only", "Speed/duplex, access/trunk mode, VLAN / allowed / native", "Hostnames only", "CDP holdtime only"],
    answer: 1,
    why: "Any mismatch in speed, mode, or VLAN settings breaks the bundle.",
  },
  {
    id: "cdp-detail",
    prompt: "Which command shows neighbor IP and IOS version?",
    choices: ["show cdp neighbors", "show cdp neighbors detail", "show lldp timers", "show vlan brief"],
    answer: 1,
    why: "The short list is mostly name and ports. detail adds IP and software.",
  },
  {
    id: "lacp-pp",
    prompt: "Result of LACP Passive + Passive?",
    choices: ["Success", "Failure", "Auto-falls to PAgP", "Always becomes on"],
    answer: 1,
    why: "Both sides wait, so nobody proposes the bundle.",
  },
  {
    id: "pagp-aa",
    prompt: "PAgP Auto + Auto is?",
    choices: ["Success", "Failure", "Converted to LACP", "Fine without Desirable"],
    answer: 1,
    why: "At least one Desirable is required. Auto + Auto fails.",
  },
  {
    id: "cdp-timers",
    prompt: "Default CDP Hello and Holdtime?",
    choices: ["30s / 120s", "60s / 180s", "2s / 20s", "15s / 15s"],
    answer: 1,
    why: "CDP sends every 60 seconds and holds for 180.",
  },
  {
    id: "lldp-timers",
    prompt: "Default LLDP Hello and Holdtime?",
    choices: ["60s / 180s", "30s / 120s", "2s / 6s", "90s / 270s"],
    answer: 1,
    why: "LLDP uses Hello 30 and Holdtime 120.",
  },
  {
    id: "max-active",
    prompt: "Usual maximum active EtherChannel members?",
    choices: ["2", "4", "8", "64"],
    answer: 2,
    why: "Up to 8 active. LACP can name up to 16 including backups.",
  },
  {
    id: "static-on",
    prompt: "Mode that forces a bundle with no protocol?",
    choices: ["active", "passive", "on", "auto"],
    answer: 2,
    why: "Static needs on + on. There is no negotiation packet.",
  },
  {
    id: "edge-security",
    prompt: "Command that disables CDP on one WAN/user port?",
    choices: ["cdp run", "no cdp enable", "lldp run", "channel-group 1 mode on"],
    answer: 1,
    why: "no cdp enable is per-interface. Global off is no cdp run.",
  },
  {
    id: "show-summary",
    prompt: "Where do you see SU and member P for a Port-Channel?",
    choices: ["show ip route", "show etherchannel summary", "show spanning-tree", "ping"],
    answer: 1,
    why: "summary shows Layer 2 In use (SU) and Bundled (P).",
  },
  {
    id: "lldp-standard",
    prompt: "Open multi-vendor neighbor discovery is?",
    choices: ["CDP", "PAgP", "LLDP (IEEE 802.1ab)", "DTP"],
    answer: 2,
    why: "LLDP is the open standard. CDP and PAgP are Cisco-flavored.",
  },
];

export const cards = [
  { front: "EtherChannel", back: "물리 선을 Port-Channel로 묶어 STP Block을 피하고 대역폭을 늘린다. 활성 최대 8개." },
  { front: "LACP 성공", back: "Active+Active, Active+Passive. Passive+Passive만 실패." },
  { front: "PAgP 성공", back: "Desirable+Desirable, Desirable+Auto. Auto+Auto는 실패. 시스코 전용." },
  { front: "Static on", back: "협상 없음. On+On만. 설정이 어긋나면 위험하다." },
  { front: "일치 규칙", back: "Speed/Duplex, Access·Trunk, VLAN·Allowed·Native가 같아야 한다." },
  { front: "CDP 타이머", back: "Hello 60초, Holdtime 180초. 시스코 기본 ON." },
  { front: "LLDP 타이머", back: "Hello 30초, Holdtime 120초. IEEE 802.1ab. lldp run 필요." },
  { front: "보안", back: "WAN·사용자 포트에서 no cdp enable, no lldp transmit/receive." },
];

const enCards = [
  { front: "EtherChannel", back: "Bundle physical links into a Port-Channel so STP will not block them and bandwidth grows. Up to 8 active." },
  { front: "LACP success", back: "Active+Active, Active+Passive. Only Passive+Passive fails." },
  { front: "PAgP success", back: "Desirable+Desirable, Desirable+Auto. Auto+Auto fails. Cisco only." },
  { front: "Static on", back: "No negotiation. On+On only. Mismatched settings are risky." },
  { front: "Match rules", back: "Speed/duplex, access/trunk, and VLAN / allowed / native must match." },
  { front: "CDP timers", back: "Hello 60s, Holdtime 180s. On by default on Cisco." },
  { front: "LLDP timers", back: "Hello 30s, Holdtime 120s. IEEE 802.1ab. Needs lldp run." },
  { front: "Security", back: "On WAN and user ports: no cdp enable, no lldp transmit/receive." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
