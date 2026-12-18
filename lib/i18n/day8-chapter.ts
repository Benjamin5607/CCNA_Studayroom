import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 8일차",
  title: "공기 속 도로, 교장이 지휘하는 안테나",
  lede: "랜선 대신 전파로 데이터를 실어 보낸다. 오늘은 2.4·5·6 GHz 도로, Lightweight AP와 WLC가 CAPWAP으로 역할 분담하는 법, FlexConnect, 그리고 WPA3 자물쇠다.",
  rfAlt: "무선 주파수와 보안 그림. 2.4 GHz는 멀리 가지만 1·6·11만 비중첩, 5 GHz는 빠르고 채널이 많고, 6 GHz는 깨끗한 초고속. WPA2와 WPA3, Personal(PSK)과 Enterprise(802.1X)를 비교한다.",
  rfCaption: "비중첩 채널 1·6·11, 회사는 WPA3-Enterprise가 시험 단골이다.",
  cards: [
    ["주파수", "2.4는 멀리, 5는 빠르게, 6은 깨끗하게."],
    ["CAPWAP", "Control 5246, Data 5247. AP는 손발, WLC는 두뇌."],
    ["자물쇠", "WPA3 SAE. 집은 PSK, 회사는 802.1X/RADIUS."],
  ],
  rfTitle: "무선 주파수, 보이지 않는 공기 속 도로",
  rfBody: "전파는 라디오처럼 주파수라는 전용 도로를 쓴다. 대역마다 거리·속도·간섭이 다르다.",
  bandHead: ["대역", "비유", "채널", "시험 포인트"],
  bandRows: [
    ["2.4 GHz", "우렁찬 할아버지 — 멀리, 벽 통과, 느림", "비중첩 1·6·11", "블루투스·전자레인지 간섭"],
    ["5 GHz", "속사포 삼촌 — 빠름, 짧게, 벽에 막힘", "24+ 비중첩", "40/80/160 MHz 본딩"],
    ["6 GHz", "초고속 열차 — 간섭 거의 없음", "넓은 깨끗한 대역", "Wi-Fi 6E/7, 레거시 차단"],
  ],
  archTitle: "AP와 WLC, 교장과 로봇 안테나",
  archBody: "Autonomous AP는 공유기마다 손으로 세팅한다. 회사처럼 AP가 수백 대면 Lightweight AP(뇌 없음)와 WLC(두뇌)로 나눈다.",
  archAlt: "Lightweight AP와 WLC를 CAPWAP 터널로 이은 그림. Control UDP 5246과 Data UDP 5247, Split-MAC에서 AP는 비콘·ACK·암호, WLC는 인증·로밍·RF 튜닝을 맡는다. Centralized, FlexConnect, Cloud 배치도 보인다.",
  archCaption: "CAPWAP Control은 명령, Data는 사용자 트래픽. FlexConnect는 본선이 끊겨도 지사가 산다.",
  apTypes: [
    ["Autonomous AP", "스스로 설정. 집·작은 카페."],
    ["Lightweight AP + WLC", "설정은 WLC. 학교·회사 표준."],
  ],
  capwapTitle: "CAPWAP과 Split-MAC",
  capwap: [
    ["Control UDP 5246", "설정, 펌웨어, 암호화 지시."],
    ["Data UDP 5247", "사용자 Wi-Fi 트래픽(DTLS 가능)."],
    ["AP 실시간", "Beacon, ACK, 프레임 변환, 암·복호."],
    ["WLC 두뇌", "802.1X 인증, 로밍, RF 자동 튜닝."],
  ],
  deployTitle: "WLC 배치 모델",
  deploy: [
    ["Centralized / Local", "본사 DC의 WLC로 모든 트래픽 터널. 엔터프라이즈 표준."],
    ["FlexConnect (HREAP)", "평소 Connected, WAN 끊기면 Standalone으로 지사 로컬 스위칭."],
    ["Cloud (Meraki)", "WLC가 클라우드. 웹 대시보드로 관리."],
  ],
  secTitle: "무선 보안, 대문의 자물쇠",
  secBody: "전파는 엿듣기 쉽다. WPA3와 Enterprise 인증이 시험 핵심이다.",
  secCompareHead: ["구분", "내용"],
  secCompareRows: [
    ["WPA2", "AES-CCMP. 오래 썼지만 오프라인 사전·KRACK에 약함."],
    ["WPA3", "GCMP / SAE(Dragonfly). 추측·엿듣기 차단, forward secrecy."],
    ["Personal (PSK)", "비밀번호 하나 공유. 집·카페."],
    ["Enterprise (802.1X)", "개인 ID/비번 + RADIUS/AAA. 회사·대학."],
  ],
  joinTitle: "접속 3단계",
  join: "1 Scanning(Beacon/Probe) → 2 Authentication → 3 Association → 데이터 통신.",
  trapTitle: "함정",
  trap: "2.4 GHz에서 2~5·7~10을 쓰면 간섭이 난다. CAPWAP Data는 5247, Control은 5246. FlexConnect Standalone이 지사 생존 모드다.",
  cliTitle: "오늘의 WLC 명령",
  cliBody: "아래 코드랩에서 명령을 실행해 출력과 토폴로지 그림을 같이 확인한다.",
  commands: `WLC# show sysinfo
WLC# show wlan summary
WLC# show ap summary
WLC# show client summary

WLC# show ap config general AP-01
WLC# show cdp neighbors

WLC# show client detail 00:11:22:33:44:55`,
  cliCards: [
    ["show sysinfo", "하드웨어, 소프트웨어, 업타임."],
    ["show wlan summary", "SSID와 보안 상태."],
    ["show ap summary", "등록된 LAP 목록·IP·상태."],
    ["show client summary", "접속 단말 대수."],
    ["show ap config general", "CAPWAP·모드 상세."],
    ["show client detail", "RSSI, 인증, IP 트러블슈팅."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드와 열두 문제는 오늘 RF·CAPWAP·FlexConnect·WPA3만 쓴다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 8",
  title: "Roads in the air, antennas under a principal",
  lede: "Radio waves carry data instead of copper. Today is 2.4 / 5 / 6 GHz lanes, Lightweight APs steered by a WLC over CAPWAP, FlexConnect, and the WPA3 lock.",
  rfAlt: "A wireless RF and security figure. 2.4 GHz travels far but only channels 1, 6, and 11 are non-overlapping; 5 GHz is fast with many channels; 6 GHz is the clean high-speed band. It also compares WPA2 versus WPA3 and Personal PSK versus Enterprise 802.1X.",
  rfCaption: "Non-overlapping 1-6-11 and WPA3-Enterprise for companies are exam favorites.",
  cards: [
    ["RF", "2.4 goes far, 5 goes fast, 6 stays clean."],
    ["CAPWAP", "Control 5246, Data 5247. AP is hands; WLC is brain."],
    ["Locks", "WPA3 SAE. Home uses PSK; work uses 802.1X/RADIUS."],
  ],
  rfTitle: "RF bands, invisible roads in the air",
  rfBody: "Wireless uses frequency lanes like radio stations. Range, speed, and interference change by band.",
  bandHead: ["Band", "Picture", "Channels", "Exam point"],
  bandRows: [
    ["2.4 GHz", "Loud grandpa — far, through walls, slower", "Non-overlap 1·6·11", "Bluetooth / microwave noise"],
    ["5 GHz", "Fast rap uncle — quick, short, blocked by walls", "24+ non-overlap", "40/80/160 MHz bonding"],
    ["6 GHz", "Bullet train — almost no interference", "Wide clean spectrum", "Wi-Fi 6E/7, no legacy clutter"],
  ],
  archTitle: "APs and WLC, principal and robot antennas",
  archBody: "Autonomous APs are configured one by one. With hundreds of APs, use Lightweight APs (no local brain) plus a WLC (the brain).",
  archAlt: "A figure of Lightweight APs joined to a WLC by CAPWAP. Control uses UDP 5246 and Data uses UDP 5247. Split-MAC gives the AP beacons, ACKs, and crypto, while the WLC handles auth, roaming, and RF tuning. Centralized, FlexConnect, and Cloud placements are shown.",
  archCaption: "CAPWAP Control carries orders; Data carries user traffic. FlexConnect keeps a branch alive if the WAN dies.",
  apTypes: [
    ["Autonomous AP", "Self-contained config. Home or a tiny cafe."],
    ["Lightweight AP + WLC", "Config from the WLC. School and enterprise default."],
  ],
  capwapTitle: "CAPWAP and Split-MAC",
  capwap: [
    ["Control UDP 5246", "Config, firmware, crypto orders."],
    ["Data UDP 5247", "User Wi-Fi traffic (DTLS capable)."],
    ["AP real-time", "Beacons, ACKs, frame work, encrypt/decrypt."],
    ["WLC brain", "802.1X auth, roaming, RF auto-tuning."],
  ],
  deployTitle: "WLC deployment models",
  deploy: [
    ["Centralized / Local", "WLC in HQ DC; all traffic tunnels back. Enterprise standard."],
    ["FlexConnect (HREAP)", "Connected under WLC; Standalone local switching if WAN fails."],
    ["Cloud (Meraki)", "WLC in the cloud. Manage from a web dashboard."],
  ],
  secTitle: "Wireless security, the front-door lock",
  secBody: "Anyone can listen to radio. WPA3 and Enterprise auth are the exam core.",
  secCompareHead: ["Item", "Detail"],
  secCompareRows: [
    ["WPA2", "AES-CCMP. Long-lived but weak to offline dictionary / KRACK-style attacks."],
    ["WPA3", "GCMP / SAE (Dragonfly). Blocks guessing and eavesdrop; forward secrecy."],
    ["Personal (PSK)", "One shared password. Home and cafe."],
    ["Enterprise (802.1X)", "Per-user ID/password plus RADIUS/AAA. Work and campus."],
  ],
  joinTitle: "Three join steps",
  join: "1 Scanning (Beacon/Probe) → 2 Authentication → 3 Association → data.",
  trapTitle: "Trap",
  trap: "Channels 2–5 and 7–10 on 2.4 GHz cause interference. CAPWAP Data is 5247; Control is 5246. FlexConnect Standalone is the branch survival mode.",
  cliTitle: "WLC commands for today",
  cliBody: "Use the Code Lab below to run each command and watch the topology panel change.",
  commands: ko.commands,
  cliCards: [
    ["show sysinfo", "Hardware, software, uptime."],
    ["show wlan summary", "SSIDs and security state."],
    ["show ap summary", "Registered LAPs, IPs, status."],
    ["show client summary", "How many clients are on Wi-Fi."],
    ["show ap config general", "CAPWAP and mode detail."],
    ["show client detail", "RSSI, auth, and IP troubleshooting."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Cards and twelve questions use only today's RF, CAPWAP, FlexConnect, and WPA3 rules.",
};

export function day8Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
