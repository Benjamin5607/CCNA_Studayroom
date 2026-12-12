import type { Locale } from "@/lib/locale";

export type Question = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
};

export const questions: Question[] = [
  {
    id: "gw-mac",
    prompt:
      "호스트 A(192.168.1.10/24)가 다른 네트워크의 8.8.8.8로 패킷을 보낸다. A가 만드는 이더넷 프레임의 목적지 MAC은 누구의 주소인가?",
    choices: [
      "8.8.8.8 서버의 MAC",
      "기본 게이트웨이의 MAC",
      "브로드캐스트 MAC FF:FF:FF:FF:FF:FF만 허용된다",
      "A 자신의 MAC",
    ],
    answer: 1,
    why: "다른 서브넷이면 구글의 MAC을 ARP로 찾지 않는다. 같은 링크의 출구인 기본 게이트웨이 MAC을 물어 프레임에 넣는다. 목적지 IP는 8.8.8.8 그대로이고, MAC만 홉마다 바뀐다.",
  },
  {
    id: "fiber-3km",
    prompt: "두 건물 사이 3km를 광케이블로 연결한다. 어떤 광케이블과 광원을 고르는가?",
    choices: [
      "멀티모드(MMF)와 LED",
      "싱글모드(SMF)와 레이저",
      "UTP와 RJ-45",
      "싱글모드(SMF)와 LED",
    ],
    answer: 1,
    why: "싱글모드는 노란색 케이블과 레이저, 코어 약 9µm로 수 km에서 40km 이상 간다. 3km는 멀티모드의 약 550m를 넘는다. 멀티모드는 주황·아쿠아색과 LED, 건물 안과 데이터센터용이다.",
  },
  {
    id: "duplex-mismatch",
    prompt:
      "스위치 포트 한쪽은 full duplex, 반대쪽은 half duplex다. show interfaces에서 주로 급증하는 오류는?",
    choices: [
      "Giants만 증가한다",
      "Late collision과 CRC 에러",
      "포트가 administratively down이 된다",
      "PoE 전력이 0W로 고정된다",
    ],
    answer: 1,
    why: "듀플렉스가 어긋나면 늦게 충돌이 나고 CRC와 input error가 급증한다. 64바이트보다 작은 Runts도 충돌과 함께 보일 수 있다. 속도는 speed, 듀플렉스는 duplex로 양쪽을 맞춘다.",
  },
  {
    id: "frame-size",
    prompt: "프리앰블을 빼면, 이더넷 프레임 전체의 최소와 최대는?",
    choices: ["46 ~ 1500바이트", "64 ~ 1518바이트", "기본 최대가 1522바이트", "8 ~ 1518바이트"],
    answer: 1,
    why: "헤더 14바이트(목적지 MAC 6, 출발지 MAC 6, Type 2)에 데이터 46~1500, FCS 4를 더하면 64~1518이다. 802.1Q 태그 4바이트가 붙으면 최대 1522다. 프리앰블 7바이트와 SFD 1바이트는 크기 계산에서 보통 빼다.",
  },
  {
    id: "ethertype-arp",
    prompt: "Type 필드 값이 0x0806이면 프레임 안의 내용은 무엇인가?",
    choices: ["IPv4", "IPv6", "ARP", "VLAN 태그"],
    answer: 2,
    why: "Type은 2바이트다. 0x0800은 IPv4, 0x0806은 ARP, 0x86DD는 IPv6다. 스위치가 길을 고를 때 보는 주소는 이 값이 아니라 목적지 MAC이다.",
  },
  {
    id: "payload",
    prompt: "이더넷 Data 필드, 즉 페이로드의 허용 범위와 MTU는?",
    choices: [
      "최소 64, 최대 1518. MTU는 1518이다",
      "최소 46, 최대 1500. MTU는 1500이다",
      "항상 1500으로 고정된다",
      "FCS 4바이트를 포함한 64~1518이다",
    ],
    answer: 1,
    why: "진짜 내용물은 46~1500바이트다. 1500이 MTU다. 46보다 작으면 패딩으로 채우고, 64와 1518은 FCS까지 넣은 프레임 전체 크기다.",
  },
  {
    id: "oui",
    prompt: "MAC 주소 AA:BB:CC:11:22:33에서 OUI는 어느 부분인가?",
    choices: [
      "뒤 24비트 11:22:33. 기기 고유 번호다",
      "앞 24비트 AA:BB:CC. 제조사 코드다",
      "가운데 16비트 CC:11",
      "FCS에 들어 있는 4바이트",
    ],
    answer: 1,
    why: "MAC은 48비트, 16진수 12자리다. 앞 24비트가 제조사를 나타내는 OUI이고, 뒤 24비트가 그 장치가 받은 NIC 번호다. 브로드캐스트만 따로 FF:FF:FF:FF:FF:FF다.",
  },
  {
    id: "arp-reply",
    prompt: "ARP Request 이후, MAC을 알려 주는 응답은 어떻게 전달되는가?",
    choices: [
      "반 전체가 브로드캐스트로 자기 MAC을 외친다",
      "그 IP를 쓰는 호스트만 요청자에게 유니캐스트로 답한다",
      "스위치가 IP로 MAC을 만들어 대신 답한다",
      "응답은 없고 요청만 캐시에 남는다",
    ],
    answer: 1,
    why: "Request는 목적지 MAC이 FF:FF:FF:FF:FF:FF인 확성기다. Reply는 그 IP의 주인만 요청자의 MAC으로 1:1 답한다. A는 IP와 MAC 쌍을 ARP 캐시에 적고, 다음부터는 다시 묻지 않는다.",
  },
  {
    id: "aging",
    prompt: "시스코 스위치 MAC 주소 테이블의 기본 Aging 시간은?",
    choices: ["30초", "300초", "에이징 없이 영구 저장", "5초"],
    answer: 1,
    why: "300초, 곧 5분이다. 그 동안 해당 MAC이 출발지 주소로 다시 보이지 않으면 출석부에서 지운다. 지운 뒤 그 목적지로 프레임이 오면 unknown unicast라 플러딩한다.",
  },
  {
    id: "crossover",
    prompt: "스위치와 스위치를 구리선으로 직접 연결할 때 필요한 케이블은?",
    choices: [
      "스트레이트. 핀 1은 1, 핀 2는 2로 간다",
      "크로스오버. 1·2번 핀과 3·6번 핀을 교차한다",
      "싱글모드 광케이블만 허용된다",
      "핀 1을 핀 8에 연결하는 롤오버",
    ],
    answer: 1,
    why: "스위치끼리, 라우터끼리, PC끼리, 라우터와 PC는 둘 다 1·2로 보내고 3·6으로 받으므로 크로스오버다. 라우터-스위치, 스위치-PC처럼 종류가 다르면 스트레이트다. Auto-MDIX가 켜져 있으면 케이블 종류를 자동으로 맞춘다.",
  },
  {
    id: "poe-at",
    prompt: "IEEE 802.3at PoE+에서 장치(PD)가 보장받는 전력은?",
    choices: ["15.4 W", "12.95 W", "25.5 W", "71 W"],
    answer: 2,
    why: "802.3af PoE는 스위치가 최대 15.4W를 넣고 장치는 12.95W를 보장받는다. 802.3at PoE+는 30W를 넣고 25.5W를 보장한다. 802.3bt PoE++는 Type 3/4로 60W/100W를 넣고 51W/71W를 보장한다.",
  },
  {
    id: "admin-down",
    prompt: "show interfaces에서 상태가 administratively down / down이다. 무엇을 하면 되는가?",
    choices: [
      "케이블을 광케이블로 바꾼다",
      "인터페이스에서 no shutdown을 입력한다",
      "show arp로 MAC 테이블을 비운다",
      "duplex half로 낮춘다",
    ],
    answer: 1,
    why: "administratively down / down은 관리자가 shutdown으로 꺼 둔 상태다. no shutdown으로 연다. up / down은 물리 링크는 올라왔지만 2계층이 아직 문제인 상태라 원인과 다르다.",
  },
];

export const cards: { front: string; back: string }[] = [
  {
    front: "이더넷 프레임 크기, 프리앰블 제외",
    back: "최소 64, 최대 1518바이트. 헤더 14 + 데이터 46~1500 + FCS 4. 802.1Q 태그가 붙으면 최대 1522. 데이터만의 최대가 MTU 1500이다.",
  },
  {
    front: "ARP를 한 줄로",
    back: "IP는 아는데 같은 링크의 MAC을 모를 때 쓴다. 요청은 브로드캐스트, 응답은 유니캐스트, 결과는 ARP 캐시다.",
  },
  {
    front: "다른 네트워크로 보낼 때 목적지 MAC",
    back: "최종 서버가 아니라 기본 게이트웨이다. 목적지 IP는 끝까지 가고, MAC은 매 홉의 다음 장치로 바뀐다.",
  },
  {
    front: "스위치의 다섯 동작",
    back: "Learning, Flooding, Forwarding, Filtering, Aging. 출발지를 적고, 모르면 뿌리고, 알면 그 포트로만 보내고, 같은 포트면 막고, 오래되면 지운다.",
  },
  {
    front: "MAC 에이징",
    back: "시스코 기본 300초. 그 시간 동안 출발지 MAC으로 다시 안 보이면 테이블에서 지운다.",
  },
  {
    front: "스트레이트와 크로스오버",
    back: "라우터-스위치, 스위치-PC는 직선(1-1, 2-2). 스위치-스위치, 라우터-라우터, PC-PC, 라우터-PC는 1·2와 3·6을 교차. Auto-MDIX가 있으면 자동이다.",
  },
  {
    front: "SMF와 MMF",
    back: "SMF는 노란색·레이저·코어 약 9µm·수 km~40km. MMF는 주황 또는 아쿠아·LED·50/62.5µm·약 550m. UTP 구리는 RJ-45, 최대 100m.",
  },
  {
    front: "Runts와 administratively down",
    back: "Runts는 64바이트보다 작은 프레임이라 충돌이나 듀플렉스 불일치를 의심한다. administratively down은 shutdown 상태이고 no shutdown으로 연다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "gw-mac",
    prompt:
      "Host A (192.168.1.10/24) sends a packet to 8.8.8.8 on another network. Whose MAC is the destination of the Ethernet frame A builds?",
    choices: [
      "The 8.8.8.8 server's MAC",
      "The default gateway's MAC",
      "Only the broadcast MAC FF:FF:FF:FF:FF:FF is allowed",
      "A's own MAC",
    ],
    answer: 1,
    why: "On another subnet, A does not ARP for Google's MAC. It asks for the default gateway, the exit on this link, and puts that MAC on the frame. The destination IP stays 8.8.8.8. Only the MAC changes at each hop.",
  },
  {
    id: "fiber-3km",
    prompt: "You must connect two buildings 3 km apart with fiber. Which fiber and light source do you choose?",
    choices: [
      "Multimode (MMF) and an LED",
      "Single-mode (SMF) and a laser",
      "UTP and an RJ-45",
      "Single-mode (SMF) and an LED",
    ],
    answer: 1,
    why: "Single-mode is a yellow cable and a laser, with a core of about 9 µm, and it reaches several kilometers to 40 km and beyond. 3 km is past multimode's roughly 550 m. Multimode is orange or aqua, uses an LED, and stays inside a building or data center.",
  },
  {
    id: "duplex-mismatch",
    prompt:
      "One side of a switch port is full duplex and the other is half duplex. Which errors usually climb in show interfaces?",
    choices: [
      "Only giants",
      "Late collisions and CRC errors",
      "The port becomes administratively down",
      "PoE power locks at 0 W",
    ],
    answer: 1,
    why: "A duplex mismatch causes late collisions, and CRC and input errors climb. Runts, frames under 64 bytes, can show up with the collisions. Match both sides with speed and duplex.",
  },
  {
    id: "frame-size",
    prompt: "Ignoring the preamble, what are the minimum and maximum sizes of a whole Ethernet frame?",
    choices: ["46 to 1500 bytes", "64 to 1518 bytes", "1522 bytes is the normal maximum", "8 to 1518 bytes"],
    answer: 1,
    why: "A 14-byte header (destination MAC 6, source MAC 6, Type 2) plus 46–1500 bytes of data plus a 4-byte FCS is 64–1518. An 802.1Q tag adds 4 bytes and the maximum becomes 1522. The 7-byte preamble and 1-byte SFD are usually left out of the size.",
  },
  {
    id: "ethertype-arp",
    prompt: "If the Type field is 0x0806, what is inside the frame?",
    choices: ["IPv4", "IPv6", "ARP", "A VLAN tag"],
    answer: 2,
    why: "Type is 2 bytes. 0x0800 is IPv4, 0x0806 is ARP, and 0x86DD is IPv6. The address a switch uses to pick a port is the destination MAC, not this value.",
  },
  {
    id: "payload",
    prompt: "What is the allowed range of the Ethernet Data field, and what is the MTU?",
    choices: [
      "Minimum 64, maximum 1518. The MTU is 1518",
      "Minimum 46, maximum 1500. The MTU is 1500",
      "It is always fixed at 1500",
      "64–1518, and that already includes the 4-byte FCS",
    ],
    answer: 1,
    why: "The real payload is 46–1500 bytes. 1500 is the MTU. Anything under 46 is padded. 64 and 1518 are the whole frame, FCS included.",
  },
  {
    id: "oui",
    prompt: "In the MAC address AA:BB:CC:11:22:33, which part is the OUI?",
    choices: [
      "The last 24 bits, 11:22:33, the device serial",
      "The first 24 bits, AA:BB:CC, the manufacturer code",
      "The middle 16 bits, CC:11",
      "The 4 bytes inside the FCS",
    ],
    answer: 1,
    why: "A MAC is 48 bits, 12 hex digits. The first 24 bits are the manufacturer OUI. The last 24 bits are the NIC number that device received. The broadcast address is separate: FF:FF:FF:FF:FF:FF.",
  },
  {
    id: "arp-reply",
    prompt: "After an ARP request, how is the MAC answer delivered?",
    choices: [
      "The whole room shouts its MAC as a broadcast",
      "Only the host that owns that IP unicasts the answer to the requester",
      "The switch invents a MAC from the IP and answers for it",
      "There is no reply. Only the request is cached",
    ],
    answer: 1,
    why: "The request uses destination MAC FF:FF:FF:FF:FF:FF, a shout. The reply is unicast from the owner of that IP back to the requester. A writes the IP and MAC pair into the ARP cache and does not ask again next time.",
  },
  {
    id: "aging",
    prompt: "What is the default aging time of a Cisco switch MAC address table?",
    choices: ["30 seconds", "300 seconds", "No aging. Entries last forever", "5 seconds"],
    answer: 1,
    why: "300 seconds, which is 5 minutes. If that MAC is not seen again as a source address, the switch deletes the entry. A later frame for that destination is an unknown unicast and gets flooded.",
  },
  {
    id: "crossover",
    prompt: "Which cable do you need to connect a switch directly to another switch with copper?",
    choices: [
      "Straight-through. Pin 1 goes to pin 1 and pin 2 to pin 2",
      "Crossover. Pins 1 and 2 cross with pins 3 and 6",
      "Only single-mode fiber is allowed",
      "A rollover that ties pin 1 to pin 8",
    ],
    answer: 1,
    why: "Switch-to-switch, router-to-router, PC-to-PC, and router-to-PC all transmit on pins 1–2 and receive on 3–6, so they need a crossover. Different kinds, such as router-to-switch and switch-to-PC, use a straight-through cable. Auto-MDIX matches the cable for you when it is on.",
  },
  {
    id: "poe-at",
    prompt: "Under IEEE 802.3at PoE+, how much power is guaranteed at the powered device (PD)?",
    choices: ["15.4 W", "12.95 W", "25.5 W", "71 W"],
    answer: 2,
    why: "802.3af PoE puts up to 15.4 W on the wire and guarantees 12.95 W at the device. 802.3at PoE+ puts in 30 W and guarantees 25.5 W. 802.3bt PoE++ Type 3/4 puts in 60 W/100 W and guarantees 51 W/71 W.",
  },
  {
    id: "admin-down",
    prompt: "show interfaces says administratively down / down. What fixes it?",
    choices: [
      "Replace the cable with fiber",
      "Enter no shutdown on the interface",
      "Clear the MAC table with show arp",
      "Lower the port with duplex half",
    ],
    answer: 1,
    why: "administratively down / down means an administrator shut the interface with shutdown. no shutdown turns it back on. up / down is different: the physical link is up, but Layer 2 is not.",
  },
];

const enCards: { front: string; back: string }[] = [
  {
    front: "Ethernet frame size, preamble excluded",
    back: "Minimum 64, maximum 1518 bytes. Header 14 + data 46–1500 + FCS 4. With an 802.1Q tag the maximum is 1522. The data alone tops out at the MTU, 1500.",
  },
  {
    front: "ARP in one line",
    back: "You know the IP and need the MAC on this link. The request is a broadcast, the reply is a unicast, and the result sits in the ARP cache.",
  },
  {
    front: "Destination MAC when the network is remote",
    back: "It is the default gateway, not the final server. The destination IP goes all the way. The MAC becomes the next device on each hop.",
  },
  {
    front: "The switch's five actions",
    back: "Learning, Flooding, Forwarding, Filtering, Aging. Record the source, flood if unknown, send only to that port if known, block if both are on the same port, and delete it when it goes quiet.",
  },
  {
    front: "MAC aging",
    back: "Cisco's default is 300 seconds. If the source MAC is not seen again in that time, the switch deletes the table entry.",
  },
  {
    front: "Straight-through and crossover",
    back: "Router-switch and switch-PC are straight (1-1, 2-2). Switch-switch, router-router, PC-PC, and router-PC cross pins 1–2 with 3–6. Auto-MDIX does this for you.",
  },
  {
    front: "SMF and MMF",
    back: "SMF is yellow, a laser, a core of about 9 µm, and several km to 40 km. MMF is orange or aqua, an LED, 50/62.5 µm, and about 550 m. Copper UTP uses RJ-45 and stops at 100 m.",
  },
  {
    front: "Runts and administratively down",
    back: "A runt is a frame under 64 bytes, so suspect a collision or a duplex mismatch. administratively down means shutdown. Open it with no shutdown.",
  },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
