import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "ch-1611",
    prompt: "2.4 GHz에서 서로 안 겹치는 비중첩 채널 세 개는?",
    choices: ["1, 2, 3", "1, 6, 11", "3, 6, 9", "11, 12, 13"],
    answer: 1,
    why: "2.4 GHz 비중첩은 1·6·11이다. 다른 번호를 쓰면 간섭이 난다.",
  },
  {
    id: "flex",
    prompt: "본사 WLC와 지사 AP 연결이 끊겨도 지사 Wi-Fi가 로컬로 살아 있는 모드는?",
    choices: ["Centralized만", "FlexConnect (HREAP) Standalone", "Autonomous 금지", "Mesh만"],
    answer: 1,
    why: "FlexConnect는 WAN이 죽으면 Standalone으로 지사 로컬 스위칭을 한다.",
  },
  {
    id: "capwap-ctrl",
    prompt: "CAPWAP에서 WLC가 AP에 설정·명령을 내릴 때 쓰는 UDP 포트는?",
    choices: ["5247", "5246", "22", "443"],
    answer: 1,
    why: "Control은 UDP 5246, Data(사용자 트래픽)는 UDP 5247이다.",
  },
  {
    id: "capwap-data",
    prompt: "CAPWAP Data 터널의 UDP 포트는?",
    choices: ["5246", "5247", "161", "179"],
    answer: 1,
    why: "사용자 Wi-Fi 트래픽은 Data 경로 UDP 5247로 간다.",
  },
  {
    id: "wpa3",
    prompt: "비밀번호 추측·엿듣기를 강하게 막는 최신 개인/기업 무선 잠금은?",
    choices: ["WEP", "WPA", "WPA2만", "WPA3 (SAE)"],
    answer: 3,
    why: "WPA3의 SAE(Dragonfly)가 오프라인 사전 공격을 막는다.",
  },
  {
    id: "enterprise",
    prompt: "직원마다 ID/비밀번호로 접속하고 RADIUS가 확인하는 방식은?",
    choices: ["WPA Personal (PSK)", "WPA Enterprise (802.1X/EAP)", "Open만", "WEP"],
    answer: 1,
    why: "Enterprise는 802.1X와 AAA/RADIUS가 필요하다.",
  },
  {
    id: "join",
    prompt: "무선 클라이언트 접속 순서는?",
    choices: [
      "Association → Scanning → Authentication",
      "Scanning → Authentication → Association",
      "Authentication → Association → Scanning",
      "DHCP → Scanning → Association",
    ],
    answer: 1,
    why: "탐색(스캔) 후 인증, 그다음 결합(Association)이다.",
  },
  {
    id: "lap",
    prompt: "뇌 없이 WLC 지시만 따르는 AP는?",
    choices: ["Autonomous AP", "Lightweight AP (LAP)", "허브", "리피터만"],
    answer: 1,
    why: "LAP는 설정·인증·RF 두뇌를 WLC에 맡긴다.",
  },
  {
    id: "split-mac",
    prompt: "Split-MAC에서 AP가 맡는 실시간 일에 가까운 것은?",
    choices: ["802.1X 정책 전부", "Beacon·ACK·암복호", "본사 OSPF", "DNS만"],
    answer: 1,
    why: "실시간 MAC은 AP, 인증·로밍·RF 튜닝은 WLC다.",
  },
  {
    id: "5ghz",
    prompt: "5 GHz의 시험 포인트로 맞는 것은?",
    choices: ["비중첩이 1·6·11뿐", "빠르지만 짧게, 채널이 많다", "전자레인지와만 동작", "CAPWAP 포트다"],
    answer: 1,
    why: "5 GHz는 고속·단거리·다채널이 특징이다.",
  },
  {
    id: "show-ap",
    prompt: "WLC에 등록된 LAP 목록을 보는 명령은?",
    choices: ["show vlan brief", "show ap summary", "show ip route", "ping"],
    answer: 1,
    why: "show ap summary에 AP 이름·IP·상태가 나온다.",
  },
  {
    id: "central",
    prompt: "본사 DC WLC로 모든 AP 트래픽이 터널링되는 배치는?",
    choices: ["FlexConnect Standalone만", "Centralized / Local", "Ad-hoc만", "허브 앤 스포크 DNS"],
    answer: 1,
    why: "Centralized(Local)가 엔터프라이즈 표준 터널 모델이다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "ch-1611",
    prompt: "Which three 2.4 GHz channels are non-overlapping?",
    choices: ["1, 2, 3", "1, 6, 11", "3, 6, 9", "11, 12, 13"],
    answer: 1,
    why: "Only 1, 6, and 11 stay clear of each other on 2.4 GHz.",
  },
  {
    id: "flex",
    prompt: "Which mode keeps branch Wi-Fi up with local switching if the HQ WLC path dies?",
    choices: ["Centralized only", "FlexConnect (HREAP) Standalone", "Autonomous forbidden", "Mesh only"],
    answer: 1,
    why: "FlexConnect falls to Standalone local switching when the WAN fails.",
  },
  {
    id: "capwap-ctrl",
    prompt: "UDP port for CAPWAP Control (WLC orders to the AP)?",
    choices: ["5247", "5246", "22", "443"],
    answer: 1,
    why: "Control is UDP 5246; Data user traffic is UDP 5247.",
  },
  {
    id: "capwap-data",
    prompt: "UDP port for the CAPWAP Data tunnel?",
    choices: ["5246", "5247", "161", "179"],
    answer: 1,
    why: "Client Wi-Fi traffic rides Data on UDP 5247.",
  },
  {
    id: "wpa3",
    prompt: "Modern wireless lock that strongly blocks password guessing?",
    choices: ["WEP", "WPA", "WPA2 only", "WPA3 (SAE)"],
    answer: 3,
    why: "WPA3 SAE (Dragonfly) stops offline dictionary attacks.",
  },
  {
    id: "enterprise",
    prompt: "Per-user ID/password checked by RADIUS is?",
    choices: ["WPA Personal (PSK)", "WPA Enterprise (802.1X/EAP)", "Open only", "WEP"],
    answer: 1,
    why: "Enterprise needs 802.1X and an AAA/RADIUS server.",
  },
  {
    id: "join",
    prompt: "Wireless client join order?",
    choices: [
      "Association → Scanning → Authentication",
      "Scanning → Authentication → Association",
      "Authentication → Association → Scanning",
      "DHCP → Scanning → Association",
    ],
    answer: 1,
    why: "Scan, then authenticate, then associate.",
  },
  {
    id: "lap",
    prompt: "AP that follows WLC orders and has no local brain?",
    choices: ["Autonomous AP", "Lightweight AP (LAP)", "Hub", "Repeater only"],
    answer: 1,
    why: "LAPs leave config, auth, and RF brains to the WLC.",
  },
  {
    id: "split-mac",
    prompt: "In Split-MAC, which real-time jobs sit on the AP?",
    choices: ["All 802.1X policy", "Beacons, ACKs, crypto", "HQ OSPF", "DNS only"],
    answer: 1,
    why: "Real-time MAC is on the AP; auth, roaming, RF tuning stay on the WLC.",
  },
  {
    id: "5ghz",
    prompt: "Best exam note for 5 GHz?",
    choices: ["Only 1-6-11", "Fast but short, many channels", "Microwave-only", "A CAPWAP port"],
    answer: 1,
    why: "5 GHz is high speed, shorter range, and rich in channels.",
  },
  {
    id: "show-ap",
    prompt: "WLC command that lists registered LAPs?",
    choices: ["show vlan brief", "show ap summary", "show ip route", "ping"],
    answer: 1,
    why: "show ap summary shows AP names, IPs, and status.",
  },
  {
    id: "central",
    prompt: "Placement where all AP traffic tunnels to an HQ DC WLC?",
    choices: ["FlexConnect Standalone only", "Centralized / Local", "Ad-hoc only", "Hub-and-spoke DNS"],
    answer: 1,
    why: "Centralized (Local) is the standard enterprise tunnel model.",
  },
];

export const cards = [
  { front: "2.4 GHz 비중첩", back: "1번, 6번, 11번만. 다른 채널은 간섭." },
  { front: "CAPWAP 포트", back: "Control UDP 5246, Data UDP 5247." },
  { front: "Lightweight AP", back: "뇌 없음. WLC가 설정·인증·RF를 지휘." },
  { front: "Split-MAC", back: "AP=Beacon/ACK/암호, WLC=인증/로밍/RF 튜닝." },
  { front: "FlexConnect", back: "WAN 끊기면 Standalone 로컬 스위칭으로 지사 생존." },
  { front: "WPA3", back: "SAE(Dragonfly). 추측·엿듣기 차단." },
  { front: "Enterprise", back: "802.1X/EAP + RADIUS/AAA. 개인 계정." },
  { front: "접속 3단계", back: "Scanning → Authentication → Association." },
];

const enCards = [
  { front: "2.4 GHz non-overlap", back: "Only 1, 6, and 11. Other channels interfere." },
  { front: "CAPWAP ports", back: "Control UDP 5246, Data UDP 5247." },
  { front: "Lightweight AP", back: "No local brain. WLC steers config, auth, and RF." },
  { front: "Split-MAC", back: "AP = beacons/ACKs/crypto; WLC = auth/roaming/RF tuning." },
  { front: "FlexConnect", back: "If WAN dies, Standalone local switching keeps the branch up." },
  { front: "WPA3", back: "SAE (Dragonfly). Blocks guessing and eavesdropping." },
  { front: "Enterprise", back: "802.1X/EAP plus RADIUS/AAA. Per-user accounts." },
  { front: "Join steps", back: "Scanning → Authentication → Association." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
