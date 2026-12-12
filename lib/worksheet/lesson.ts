export type SheetDay = "1" | "2";

export type Lesson = {
  title: { ko: string; en: string };
  bullets: { ko: string[]; en: string[] };
  rows: { ko: [string, string][]; en: [string, string][] };
};

export const lessons: Record<SheetDay, Lesson> = {
  "1": {
    title: { ko: "네트워크가 연결되는 방식", en: "How a network gets connected" },
    bullets: {
      ko: [
        "허브는 1계층이다. 주소를 읽지 않고 신호를 모든 포트로 반복한다. 충돌 도메인 1, 브로드캐스트 도메인 1.",
        "스위치는 2계층이다. MAC을 보고 필요한 포트로만 보낸다. 충돌은 포트마다 나뉘고, VLAN이 하나면 브로드캐스트 도메인은 하나다.",
        "라우터는 3계층이다. IP로 네트워크를 잇고 브로드캐스트는 넘기지 않는다. 인터페이스마다 브로드캐스트 도메인 하나다.",
        "스위치 두 대를 한 케이블로 잇고 VLAN이 하나면 브로드캐스트 도메인은 여전히 하나다.",
        "보내는 쪽은 7계층에서 1계층으로 헤더를 붙인다. Data, Segment, Packet, Frame, Bits.",
        "TCP의 PDU는 세그먼트, UDP는 데이터그램, 3계층은 패킷, 2계층은 프레임, 1계층은 비트다.",
        "포트 번호는 4계층이다. HTTP는 TCP 80, HTTPS는 443, DNS는 주로 UDP 53, DHCP는 응용 계층이고 UDP 67/68이다.",
        "TCP 3-way handshake는 세션 계층이 아니라 4계층 TCP의 일이다.",
        "목적지 IP는 끝까지 간다. 목적지 MAC은 매 링크의 다음 장치, 다른 네트워크면 기본 게이트웨이다.",
        "브로드캐스트 MAC은 FF:FF:FF:FF:FF:FF다. 스위치가 목적지를 모르면 들어온 포트를 빼고 플러딩한다.",
        "1바이트는 8비트다. 192.168.0.0/16은 사설 범위이고 8.8.8.8은 그 바깥의 공인 주소다.",
        "풀 메시 링크 수는 n(n-1)/2다. 라우터 6대는 15개다.",
      ],
      en: [
        "A hub is Layer 1. It does not read addresses and repeats the signal out every port. One collision domain, one broadcast domain.",
        "A switch is Layer 2. It reads the MAC and sends the frame only where it is needed. Collisions split per port. One VLAN means one broadcast domain.",
        "A router is Layer 3. It joins networks by IP and does not forward a broadcast. One broadcast domain per interface.",
        "Two switches linked by one cable, with a single VLAN, are still one broadcast domain.",
        "A sender adds headers from Layer 7 down to Layer 1: Data, Segment, Packet, Frame, Bits.",
        "TCP's PDU is a segment, UDP's is a datagram, Layer 3 is a packet, Layer 2 is a frame, and Layer 1 is bits.",
        "Port numbers are Layer 4. HTTP is TCP 80, HTTPS is 443, DNS is mostly UDP 53, and DHCP is Application on UDP 67/68.",
        "The TCP three-way handshake belongs to Layer 4 TCP, not the Session layer.",
        "The destination IP goes all the way. The destination MAC is the next device on each link, or the default gateway when the network is different.",
        "The broadcast MAC is FF:FF:FF:FF:FF:FF. If a switch does not know the destination, it floods every port except the arrival port.",
        "One byte is 8 bits. 192.168.0.0/16 is a private range and 8.8.8.8 is a public address outside it.",
        "A full mesh has n(n-1)/2 links. Six routers need 15.",
      ],
    },
    rows: {
      ko: [
        ["허브", "충돌 1, 브로드캐스트 1"],
        ["스위치, VLAN 1개", "충돌은 포트 수, 브로드캐스트 1"],
        ["라우터", "브로드캐스트는 인터페이스마다"],
        ["TCP/IP", "5–7 응용, 4 전송, 3 인터넷, 2·1 액세스"],
      ],
      en: [
        ["Hub", "1 collision, 1 broadcast"],
        ["Switch, one VLAN", "Collisions = ports, 1 broadcast"],
        ["Router", "One broadcast domain per interface"],
        ["TCP/IP", "5–7 application, 4 transport, 3 internet, 2·1 access"],
      ],
    },
  },
  "2": {
    title: { ko: "프레임, ARP, 그리고 선", en: "Frames, ARP, and the wire" },
    bullets: {
      ko: [
        "이더넷 헤더 14 + 데이터 46~1500 + FCS 4 = 최소 64, 최대 1518바이트. 프리앰블과 SFD 8바이트는 보통 빼므로 72나 1526으로 답하지 않는다.",
        "802.1Q 태그 4바이트가 붙으면 최대는 1522다. MTU는 1500이다.",
        "MAC은 48비트다. 앞 24비트는 OUI, 뒤 24비트는 NIC. 브로드캐스트는 FF:FF:FF:FF:FF:FF.",
        "Type 0x0800은 IPv4, 0x0806은 ARP, 0x86DD는 IPv6다.",
        "ARP 요청은 브로드캐스트, 응답은 유니캐스트다. 다른 서브넷이면 서버 MAC이 아니라 기본 게이트웨이 MAC을 묻는다.",
        "스위치의 다섯 동작은 Learning, Flooding, Forwarding, Filtering, Aging이다. 시스코 기본 Aging은 300초다.",
        "학습은 출발지 MAC이다. 모르면 들어온 포트를 빼고 플러딩하고, 알면 그 포트만 포워딩한다.",
        "UTP는 RJ-45, 최대 100m. 10BASE-T, 100BASE-TX, 1000BASE-T(4쌍)가 오늘 구리 이름이다.",
        "스트레이트는 라우터-스위치, 스위치-PC. 크로스오버는 스위치-스위치, 라우터-라우터, PC-PC, 라우터-PC. mdix auto는 케이블을 스스로 맞춘다.",
        "SMF는 노란색 레이저, 코어 약 9µm, 수 km 이상. MMF는 주황·아쿠아 LED, 50 또는 62.5µm, 약 550m. 3km는 싱글모드다.",
        "PoE af는 15.4/12.95 W, at은 30/25.5 W, bt는 스위치 60/100 W와 장치 51/71 W다. 두 열을 섞지 않는다.",
        "Runts는 64바이트 미만, Giants는 1518 초과. CRC와 late collision은 케이블, 노이즈, 듀플렉스 불일치. up/down은 2계층 문제, administratively down은 no shutdown.",
      ],
      en: [
        "Ethernet header 14 + data 46–1500 + FCS 4 = 64 bytes minimum and 1518 maximum. Leave out the 8-byte preamble and SFD, so do not answer 72 or 1526.",
        "An 802.1Q tag of 4 bytes makes the maximum 1522. The MTU is 1500.",
        "A MAC is 48 bits. The first 24 are the OUI and the last 24 are the NIC. The broadcast is FF:FF:FF:FF:FF:FF.",
        "Type 0x0800 is IPv4, 0x0806 is ARP, and 0x86DD is IPv6.",
        "An ARP request is a broadcast and the reply is a unicast. Another subnet means you ARP for the default gateway's MAC, not the server's.",
        "A switch's five actions are Learning, Flooding, Forwarding, Filtering, and Aging. Cisco's default aging time is 300 seconds.",
        "Learning records the source MAC. Unknown means flood every port except the arrival port. Known means forward out that one port.",
        "UTP ends in an RJ-45 and stops at 100 m. Today's copper names are 10BASE-T, 100BASE-TX, and 1000BASE-T, which uses all 4 pairs.",
        "Straight-through is router-switch and switch-PC. Crossover is switch-switch, router-router, PC-PC, and router-PC. mdix auto sets the cable type itself.",
        "SMF is a yellow laser, about a 9 µm core, and many kilometers. MMF is orange or aqua, an LED, 50 or 62.5 µm, and about 550 m. Three kilometers is single-mode.",
        "PoE af is 15.4/12.95 W, at is 30/25.5 W, and bt is 60/100 W at the switch and 51/71 W at the device. Do not mix the columns.",
        "Runts are under 64 bytes. Giants are over 1518. CRC and late collisions point at a cable, noise, or a duplex mismatch. up/down is a Layer 2 problem. administratively down opens with no shutdown.",
      ],
    },
    rows: {
      ko: [
        ["프레임", "64 ~ 1518, 태그 있으면 1522"],
        ["Type", "0x0800 IPv4, 0x0806 ARP, 0x86DD IPv6"],
        ["Aging", "300초"],
        ["PoE af / at", "15.4·12.95 W / 30·25.5 W"],
      ],
      en: [
        ["Frame", "64–1518, or 1522 with a tag"],
        ["Type", "0x0800 IPv4, 0x0806 ARP, 0x86DD IPv6"],
        ["Aging", "300 seconds"],
        ["PoE af / at", "15.4·12.95 W / 30·25.5 W"],
      ],
    },
  },
};

export function worksheetApiBase() {
  const configured = process.env.NEXT_PUBLIC_WORKSHEET_API?.replace(/\/$/, "");
  if (configured) return configured;
  if (typeof window !== "undefined" && /^(127\.0\.0\.1|localhost)$/.test(window.location.hostname)) {
    return "http://127.0.0.1:8787";
  }
  return "https://cisco-interview-one.vercel.app";
}
