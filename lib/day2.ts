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
