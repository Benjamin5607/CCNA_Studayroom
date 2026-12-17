import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 7일차",
  title: "선을 한 줄로 묶고, 이웃 명함을 읽는다",
  lede: "어제 STP는 여분 선을 Block으로 잠가 1차선만 남겼다. 오늘은 여러 케이블을 Port-Channel로 묶어 STP가 선을 못 막게 하는 EtherChannel, 그리고 바로 옆 장비가 누구인지 명함으로 알아내는 CDP와 LLDP다.",
  etherAlt: "EtherChannel 설명 그림. 왼쪽은 스위치 두 대 사이 네 가닥 중 STP가 세 가닥을 Block으로 막아 낭비하고, 오른쪽은 네 가닥이 Port-Channel 1이라는 논리 다리로 묶여 모두 쓰이며 LACP와 PAgP 모드 조합이 적혀 있다.",
  etherCaption: "여러 물리 선을 테이프로 묶어 논리 다리 하나로 보이면 STP는 차단하지 않는다.",
  cards: [
    ["묶기", "최대 8개 활성 포트를 Port-Channel로. 대역폭이 늘고 STP Block이 없다."],
    ["악수", "LACP는 active/passive, PAgP는 desirable/auto. 둘 다 기다리기만 하면 실패."],
    ["명함", "CDP 60/180, LLDP 30/120. WAN·사용자 포트에서는 끈다."],
  ],
  etherTitle: "EtherChannel, 막대기 네 개를 테이프로 묶기",
  etherBody: "4차선 도로를 깔아도 STP는 루프를 막으려고 3차선을 Block한다. EtherChannel은 물리 케이블을 꽁꽁 묶어 Port-Channel이라는 다리 하나로 속인다. STP는 묶음을 선 한 개로 보고, 가닥이 늘수록 대역폭이 늘며 한 줄이 끊겨도 나머지로 산다.",
  etherEffects: [
    ["효과", "활성 포트 기준 최대 8개(LACP는 백업 포함 최대 16개 지정 가능). 4가닥이면 대략 4배 대역폭."],
    ["절대 규칙", "Speed·Duplex, Access/Trunk, VLAN·Allowed VLAN·Native VLAN이 하나라도 다르면 묶음이 실패한다."],
  ],
  modesTitle: "세 가지 작동 방식",
  modesBody: "누가 먼저 묶자고 말하는지, 상대가 기다려만 하는지가 성패를 가른다. Passive+Passive, Auto+Auto처럼 둘 다 기다리기만 하면 실패다.",
  modesHead: ["방식", "표준", "모드", "성공 조합"],
  modesRows: [
    ["LACP (802.3ad)", "국제 표준", "active / passive", "A+A, A+P (P+P 실패)"],
    ["PAgP", "시스코 전용", "desirable / auto", "D+D, D+A (A+A 실패)"],
    ["Static", "프로토콜 없음", "on", "On + On만"],
  ],
  matchTitle: "묶음이 깨지는 흔한 이유",
  match: "물리 포트끼리 Speed와 Duplex, Access/Trunk 모드, Access면 VLAN 번호, Trunk면 Allowed VLAN과 Native VLAN이 같아야 한다. show etherchannel summary에서 SU와 포트 옆 P(묶임)를 본다.",
  cdpTitle: "CDP와 LLDP, 바로 옆 이웃 명함 교환",
  cdpBody: "랜선으로 붙은 장비가 주기적으로 자기 이름·포트·플랫폼이 적힌 명함을 보낸다. 복잡한 배선에서도 show cdp neighbors 한 줄로 토폴로지를 그린다. 둘 다 Layer 2다.",
  cdpAlt: "CDP와 LLDP 이웃 탐색 그림. SW1과 R1이 명함을 교환하고, CDP는 시스코 전용·Hello 60초·Hold 180초, LLDP는 국제 표준·Hello 30초·Hold 120초이며 보안상 공개 포트에서는 끄라는 팁이 있다.",
  cdpCaption: "명함은 편리하지만 모델·IP·OS를 드러내므로 WAN과 사용자 포트에서는 끈다.",
  compareHead: ["구분", "CDP", "LLDP"],
  compareRows: [
    ["표준", "시스코 전용", "IEEE 802.1ab (멀티벤더)"],
    ["Hello", "60초", "30초"],
    ["Holdtime", "180초", "120초"],
    ["기본", "Cisco에서 켜짐 (cdp run)", "켜려면 lldp run"],
    ["멀티캐스트", "01:00:0c:cc:cc:cc", "01:80:c2:00:00:0e"],
  ],
  securityTitle: "보안",
  security: "CDP·LLDP는 장비 ID, 포트, IP, IOS 버전을 노출한다. 인터넷(WAN) 방향이나 알 수 없는 사용자 포트에는 no cdp enable, no lldp transmit / no lldp receive가 모범 답안이다.",
  trapTitle: "함정",
  trap: "LACP Passive+Passive와 PAgP Auto+Auto는 묶이지 않는다. IP와 IOS 버전까지 보려면 show cdp neighbors detail이 필요하다.",
  cliTitle: "오늘의 명령",
  cliBody: "LACP로 Port-Channel을 만들고 Trunk를 걸며, CDP/LLDP로 이웃을 읽고 가장자리 포트만 끈다.",
  commands: `SW1(config)# interface range g0/1 - 2
SW1(config-if-range)# speed 1000
SW1(config-if-range)# duplex full
SW1(config-if-range)# channel-group 1 mode active
SW1(config-if-range)# exit

SW1(config)# interface port-channel 1
SW1(config-if)# switchport trunk encapsulation dot1q
SW1(config-if)# switchport mode trunk
SW1(config-if)# exit

SW1# show etherchannel summary
SW1# show interfaces port-channel 1

SW1(config)# cdp run
SW1(config)# lldp run

SW1(config)# interface g0/24
SW1(config-if)# no cdp enable
SW1(config-if)# no lldp transmit
SW1(config-if)# no lldp receive

SW1# show cdp neighbors
SW1# show cdp neighbors detail
SW1# show lldp neighbors`,
  cliCards: [
    ["channel-group 1 mode active", "LACP Active. Port-channel 1이 생긴다."],
    ["mode passive / desirable / auto / on", "LACP·PAgP·Static 모드. 둘 다 기다리기만 하면 실패."],
    ["interface port-channel 1", "논리 다리에 Trunk·VLAN을 건다."],
    ["show etherchannel summary", "SU(사용 중)와 포트 P(묶임)를 본다."],
    ["cdp run / lldp run", "전역으로 명함 교환을 켠다. CDP는 시스코 기본 ON."],
    ["no cdp enable", "이 포트에서만 CDP를 끈다. WAN·PC 포트 보안."],
    ["no lldp transmit/receive", "이 포트에서 LLDP 송수신을 끈다."],
    ["show cdp neighbors detail", "이웃 IP와 IOS 버전까지. 요약만으로는 부족하다."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드를 누르면 뒷면이 나온다. 열두 문제는 오늘 EtherChannel과 CDP·LLDP만 쓴다. 고른 다음, 왜 그 답이 맞는지 읽고 넘어간다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 7",
  title: "Bind the links, then read the neighbor badges",
  lede: "Yesterday STP blocked spare links so only one lane stayed open. Today is EtherChannel — tape several cables into one Port-Channel so STP cannot block them — plus CDP and LLDP, the name tags that tell you who sits on the next port.",
  etherAlt: "An EtherChannel figure. Left: four cables between two switches with STP blocking three. Right: the same four cables wrapped as Port-Channel 1 so all lanes carry traffic, with LACP and PAgP mode pairs listed.",
  etherCaption: "When several physical links look like one logical bridge, STP stops blocking them.",
  cards: [
    ["Bundle", "Up to 8 active ports in a Port-Channel. More bandwidth, no STP Block."],
    ["Handshake", "LACP active/passive, PAgP desirable/auto. Two waiters fail."],
    ["Badges", "CDP 60/180, LLDP 30/120. Turn them off on WAN and user ports."],
  ],
  etherTitle: "EtherChannel, taping four sticks into one bridge",
  etherBody: "Even with four lanes, STP blocks three to stop a loop. EtherChannel wraps the physical cables into one Port-Channel. STP sees a single link, bandwidth scales with the members, and one broken strand still leaves the rest up.",
  etherEffects: [
    ["Payoff", "Up to 8 active ports (LACP can name up to 16 including backups). Four strands ≈ four times the bandwidth."],
    ["Hard rule", "Speed, duplex, access/trunk, VLAN, allowed VLANs, and native VLAN must match or the bundle fails."],
  ],
  modesTitle: "Three ways to form the bundle",
  modesBody: "Who speaks first decides success. Two waiters — Passive+Passive or Auto+Auto — never form a channel.",
  modesHead: ["Method", "Standard", "Modes", "Winning pairs"],
  modesRows: [
    ["LACP (802.3ad)", "Open", "active / passive", "A+A, A+P (P+P fails)"],
    ["PAgP", "Cisco only", "desirable / auto", "D+D, D+A (A+A fails)"],
    ["Static", "No protocol", "on", "On + On only"],
  ],
  matchTitle: "Why a bundle usually breaks",
  match: "Member ports need matching speed and duplex, access or trunk mode, the same VLAN on access, and the same allowed and native VLANs on trunks. In show etherchannel summary look for SU and a P beside each member.",
  cdpTitle: "CDP and LLDP, swapping badges with the neighbor",
  cdpBody: "Devices on a cable periodically send a badge with name, port, and platform. One show cdp neighbors line can sketch a messy closet. Both protocols live at Layer 2.",
  cdpAlt: "A CDP versus LLDP figure. SW1 and R1 swap name tags. CDP is Cisco-only with Hello 60 and Hold 180. LLDP is the open IEEE 802.1ab protocol with Hello 30 and Hold 120. A tip says to disable discovery on public-facing ports.",
  cdpCaption: "Badges are handy, but they leak model, IP, and OS — turn them off on WAN and user ports.",
  compareHead: ["Item", "CDP", "LLDP"],
  compareRows: [
    ["Standard", "Cisco proprietary", "IEEE 802.1ab (any vendor)"],
    ["Hello", "60 seconds", "30 seconds"],
    ["Holdtime", "180 seconds", "120 seconds"],
    ["Default", "On for Cisco (cdp run)", "Needs lldp run"],
    ["Multicast", "01:00:0c:cc:cc:cc", "01:80:c2:00:00:0e"],
  ],
  securityTitle: "Security",
  security: "CDP and LLDP expose device ID, port, IP, and IOS version. On WAN-facing or unknown user ports, no cdp enable and no lldp transmit / no lldp receive are the safe answers.",
  trapTitle: "Trap",
  trap: "LACP Passive+Passive and PAgP Auto+Auto never bundle. Neighbor IP and IOS version need show cdp neighbors detail.",
  cliTitle: "Commands for today",
  cliBody: "Build an LACP Port-Channel and trunk it, then read neighbors with CDP/LLDP and mute the edge ports.",
  commands: ko.commands,
  cliCards: [
    ["channel-group 1 mode active", "LACP Active. Creates Port-channel 1."],
    ["mode passive / desirable / auto / on", "LACP, PAgP, or static. Two waiters fail."],
    ["interface port-channel 1", "Put trunk and VLAN settings on the logical bridge."],
    ["show etherchannel summary", "Look for SU in use and P for bundled members."],
    ["cdp run / lldp run", "Turn discovery on globally. CDP is on by default on Cisco."],
    ["no cdp enable", "Mute CDP on this port only — WAN and PC ports."],
    ["no lldp transmit/receive", "Stop LLDP send and receive on this port."],
    ["show cdp neighbors detail", "Neighbor IP and IOS version. The short list is not enough."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Press a card to see the back. The twelve questions use only today's EtherChannel, CDP, and LLDP rules. After you choose, read why that answer is the one before you move on.",
};

export function day7Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
