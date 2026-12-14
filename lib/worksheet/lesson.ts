export type SheetDay = "1" | "2" | "3" | "4";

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
  "3": {
    title: { ko: "주소, 피자, 그리고 IP 명령", en: "Addresses, pizza, and the IP commands" },
    bullets: {
      ko: [
        "IPv4는 32비트, 옥텟 네 칸이다. 한 칸은 0~255. 앞은 네트워크 ID, 뒤는 호스트 ID다.",
        "마법 숫자는 128, 64, 32, 16, 8, 4, 2, 1이고 합은 255다.",
        "사설은 10.0.0.0/8, 172.16.0.0~172.31.255.255, 192.168.0.0/16이다. 172.15와 172.32는 공인이다.",
        "127.0.0.1은 루프백, 169.254.0.0/16은 APIPA, 0.0.0.0/0은 기본 경로, 255.255.255.255는 제한 브로드캐스트다.",
        "Class D 224~239는 멀티캐스트다. 224.0.0.5는 OSPF의 예다. Class E 240~255는 실험용이다.",
        "서브넷의 첫 주소는 네트워크 ID, 마지막은 브로드캐스트다. 가용 호스트는 2^h − 2다.",
        "/24는 254, /25는 126, /26은 62, /27은 30, /28은 14, /29는 6, /30은 2다. /30은 라우터끼리의 선이다.",
        "192.168.10.75/26의 네트워크는 .64, 브로드캐스트는 .127, 가용은 .65~.126이다.",
        "10.1.1.135/27의 네트워크는 .128, 브로드캐스트는 .159다. 25명에게는 /28(14)이 부족하고 /27(30)이 맞다.",
        "VLSM은 큰 부서부터다. 50명은 /26으로 0~63, 20명은 /27로 64~95, 링크 2개는 /30으로 96~99다.",
        "라우터 물리 포트는 기본이 administratively down이다. ip address 다음에 no shutdown을 친다.",
        "루프백은 /32면 스스로 up이다. 스위치 관리 주소는 interface vlan 1이고, 다른 네트워크로 나가려면 ip default-gateway가 필요하다.",
        "show ip interface brief는 up/up을 보고, show ip route connected에서 C는 연결 서브넷, L은 /32다. ping의 ! 는 성공, . 는 타임아웃, U는 도달 불가다.",
      ],
      en: [
        "IPv4 is 32 bits and four octets. One octet is 0–255. The front is the network ID and the back is the host ID.",
        "The magic numbers are 128, 64, 32, 16, 8, 4, 2, 1, and they add up to 255.",
        "Private ranges are 10.0.0.0/8, 172.16.0.0–172.31.255.255, and 192.168.0.0/16. 172.15 and 172.32 are public.",
        "127.0.0.1 is loopback, 169.254.0.0/16 is APIPA, 0.0.0.0/0 is the default route, and 255.255.255.255 is the limited broadcast.",
        "Class D, 224–239, is multicast. 224.0.0.5 is the OSPF example. Class E, 240–255, is experimental.",
        "The first address in a subnet is the network ID and the last is the broadcast. Usable hosts are 2^h − 2.",
        "/24 has 254, /25 has 126, /26 has 62, /27 has 30, /28 has 14, /29 has 6, and /30 has 2. A /30 joins two routers.",
        "192.168.10.75/26 has network .64, broadcast .127, and usable .65–.126.",
        "10.1.1.135/27 has network .128 and broadcast .159. Twenty-five people do not fit in a /28 (14). A /27 (30) fits.",
        "VLSM starts with the largest group. 50 people get a /26, 0–63. 20 get a /27, 64–95. Two router addresses get a /30, 96–99.",
        "A router physical port starts administratively down. After ip address you type no shutdown.",
        "A loopback with a /32 comes up by itself. A switch management address is interface vlan 1, and ip default-gateway is the exit to other networks.",
        "show ip interface brief looks for up/up. In show ip route connected, C is the connected subnet and L is the /32. In ping, ! is success, . is a timeout, and U is unreachable.",
      ],
    },
    rows: {
      ko: [
        ["사설", "10/8, 172.16~31, 192.168/16"],
        ["/26", "블록 64, 가용 62"],
        ["/30", "블록 4, 가용 2"],
        ["포트", "ip address 다음 no shutdown"],
      ],
      en: [
        ["Private", "10/8, 172.16–31, 192.168/16"],
        ["/26", "Block 64, 62 usable"],
        ["/30", "Block 4, 2 usable"],
        ["Port", "no shutdown after ip address"],
      ],
    },
  },
  "4": {
    title: { ko: "긴 주소를 줄이고 스스로 만들기", en: "Shorten the long address, then build it" },
    bullets: {
      ko: [
        "IPv6는 128비트다. 16비트 덩어리 8개를 콜론으로 잇고, 한 덩어리는 0~9와 A~F다. 대소문자는 같다.",
        "앞 64비트는 네트워크 프리픽스, 뒤 64비트는 인터페이스 ID다. /64가 기본 경계다.",
        "IPv6에는 브로드캐스트가 없다. 그룹은 멀티캐스트, 가장 가까운 한 곳은 애니캐스트다.",
        "규칙 1은 각 덩어리의 앞자리 0만 버린다. 0DB8은 DB8, 0001은 1, 00A0은 A0. 가운데 0은 남긴다.",
        "규칙 2는 0만 이어진 구간을 :: 로 한 번만 바꾼다. 두 번 쓰면 복원할 수 없다. 같은 길이면 앞쪽을 줄인다.",
        "2001:0DB8:0000:0000:0000:0000:0000:0001은 2001:DB8::1이다.",
        "2001:0DB8:0000:0000:00A0:0000:0000:0005는 2001:DB8::A0:0:0:5다. A0을 A로 줄이지 않는다.",
        "Global Unicast는 2000::/3, 맨 앞이 2 또는 3이다. 2001:DB8::/32는 문서와 시험의 예다.",
        "Unique Local은 FC00::/7, 실무는 FD00::/8이다. 집과 회사 안이고 인터넷으로 바로 나가지 못한다.",
        "Link-Local은 FE80::/10이다. IPv6를 켜면 스스로 생기고, 같은 선에서만 통하며, 라우터를 넘지 못한다. Next-Hop으로 자주 쓴다.",
        "멀티캐스트는 FF00::/8이다. FF02::1은 모든 노드, FF02::2는 모든 라우터, FF02::5와 FF02::6은 OSPFv3, FF02::1:FFxx:xxxx는 끝 24비트를 붙인 Solicited-Node다.",
        "루프백은 ::1/128, ping ::1. 미지정은 ::/128. 기본 경로는 ::/0이다.",
        "EUI-64는 MAC을 반으로 가르고 가운데 FF:FE를 넣은 뒤, 맨 앞 옥텟의 7번째 비트를 뒤집는다.",
        "두 번째 16진수의 짝은 0↔2, 1↔3, 4↔6, 5↔7, 8↔A, 9↔B, C↔E, D↔F. AA는 A8, 00은 02다.",
        "00:11:22:33:44:55는 0211:22FF:FE33:4455. AA:BB:CC:11:22:33은 A8BB:CCFF:FE11:2233이다.",
        "RS Type 133은 FF02::2로 프리픽스를 묻고, RA Type 134가 답한다. 그 프리픽스와 인터페이스 ID를 붙이면 SLAAC다. NS 135와 NA 136이 ARP와 DAD를 한다.",
        "전역 설정의 ipv6 unicast-routing이 없으면 RA도 없고 패킷 전달도 없다. ipv6 enable은 Link-Local만 켠다.",
        "주소는 ipv6 address 2001:db8:1::1/64, 또는 2001:db8:2::/64 eui-64, 또는 fe80::1 link-local. 확인은 show ipv6 interface brief, show ipv6 neighbors, ping이다.",
      ],
      en: [
        "IPv6 is 128 bits. Eight groups of 16 are joined by colons, and one group uses 0–9 and A–F. Case does not matter.",
        "The first 64 bits are the network prefix and the last 64 are the interface ID. /64 is the usual boundary.",
        "IPv6 has no broadcast. A group is multicast, and the nearest of several copies is anycast.",
        "Rule 1 drops only the leading zeros in each group. 0DB8 becomes DB8, 0001 becomes 1, and 00A0 becomes A0. A zero in the middle stays.",
        "Rule 2 replaces one run of all-zero groups with ::, once. Twice, and it cannot be restored. Equal lengths shorten the first run.",
        "2001:0DB8:0000:0000:0000:0000:0000:0001 becomes 2001:DB8::1.",
        "2001:0DB8:0000:0000:00A0:0000:0000:0005 becomes 2001:DB8::A0:0:0:5. Do not shorten A0 to A.",
        "Global unicast is 2000::/3, so it starts with 2 or 3. 2001:DB8::/32 is the documentation and exam example.",
        "Unique local is FC00::/7, and in practice FD00::/8. It stays in the home or office and does not walk onto the internet.",
        "Link-local is FE80::/10. Turning IPv6 on creates it, it works only on this link, and it does not cross a router. It is a common next hop.",
        "Multicast is FF00::/8. FF02::1 is every node, FF02::2 is every router, FF02::5 and FF02::6 are OSPFv3, and FF02::1:FFxx:xxxx is the solicited-node address with the last 24 bits.",
        "The loopback is ::1/128, ping ::1. Unspecified is ::/128. The default route is ::/0.",
        "EUI-64 splits the MAC in half, inserts FF:FE in the middle, and flips bit 7 of the first octet.",
        "The second hex digit's pairs are 0↔2, 1↔3, 4↔6, 5↔7, 8↔A, 9↔B, C↔E, D↔F. AA becomes A8, and 00 becomes 02.",
        "00:11:22:33:44:55 becomes 0211:22FF:FE33:4455. AA:BB:CC:11:22:33 becomes A8BB:CCFF:FE11:2233.",
        "RS Type 133 asks FF02::2 for the prefix, and RA Type 134 answers. Joining that prefix to the interface ID is SLAAC. NS 135 and NA 136 do ARP's job and DAD.",
        "Without ipv6 unicast-routing in global configuration there is no RA and no forwarding. ipv6 enable only turns on a link-local.",
        "The address commands are ipv6 address 2001:db8:1::1/64, or 2001:db8:2::/64 eui-64, or fe80::1 link-local. Check with show ipv6 interface brief, show ipv6 neighbors, and ping.",
      ],
    },
    rows: {
      ko: [
        ["축약", "앞자리 0, :: 는 한 번"],
        ["종류", "2000::/3, FD, FE80::/10, FF00::/8"],
        ["EUI-64", "FF:FE, 7번째 비트. AA→A8, 00→02"],
        ["라우팅", "ipv6 unicast-routing"],
      ],
      en: [
        ["Shortening", "Leading zeros, :: once"],
        ["Types", "2000::/3, FD, FE80::/10, FF00::/8"],
        ["EUI-64", "FF:FE, bit 7. AA→A8, 00→02"],
        ["Routing", "ipv6 unicast-routing"],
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
