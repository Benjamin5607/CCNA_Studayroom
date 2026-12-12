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
    id: "hub",
    prompt: "허브의 한 포트로 유니캐스트 신호가 들어오면 허브는 어떻게 하는가?",
    choices: [
      "목적지 MAC이 있는 포트로만 전달한다",
      "모든 포트로 신호를 반복한다",
      "브로드캐스트는 막고 유니캐스트만 통과시킨다",
      "IP 주소를 보고 다른 네트워크로 라우팅한다",
    ],
    answer: 1,
    why: "허브는 1계층 장비다. 주소 필드를 읽지 않고, 한 포트에서 받은 비트를 나머지 포트로 그대로 반복한다. 그래서 허브에 달린 장치 전체가 충돌 도메인 하나, 브로드캐스트 도메인 하나를 공유한다.",
  },
  {
    id: "switch-count",
    prompt: "VLAN이 하나인 8포트 스위치가 있다. 충돌 도메인과 브로드캐스트 도메인은 각각 몇 개인가?",
    choices: ["1개, 1개", "8개, 1개", "8개, 8개", "1개, 8개"],
    answer: 1,
    why: "스위치 포트마다 충돌 도메인이 나뉜다. 8포트면 충돌 도메인은 8개다. 브로드캐스트는 같은 VLAN 안의 모든 포트로 전달되므로, VLAN이 하나면 브로드캐스트 도메인은 1개다.",
  },
  {
    id: "router-bd",
    prompt: "라우터의 인터페이스 2개가 서로 다른 네트워크에 연결되어 있다. 브로드캐스트 도메인은 몇 개인가?",
    choices: [
      "0개. 라우터는 브로드캐스트를 만들지 않는다",
      "1개. 라우터 한 대는 항상 하나의 도메인이다",
      "2개. 인터페이스마다 브로드캐스트가 갈라진다",
      "포트 수와 상관없이 스위치가 결정한다",
    ],
    answer: 2,
    why: "라우터는 브로드캐스트 프레임을 다른 인터페이스로 넘기지 않는다. 인터페이스가 서로 다른 네트워크에 속하면, 그 인터페이스 하나당 브로드캐스트 도메인 하나다. 두 인터페이스면 두 개다.",
  },
  {
    id: "port-layer",
    prompt: "포트 번호로 응용을 구분하는 OSI 계층은 어디인가?",
    choices: ["네트워크 계층", "전송 계층", "데이터 링크 계층", "세션 계층"],
    answer: 1,
    why: "전송 계층이 세그먼트(TCP) 또는 데이터그램(UDP)에 포트 번호를 붙인다. HTTP는 보통 80, HTTPS는 443이다. 네트워크 계층의 주소는 IP이고, 데이터 링크 계층의 주소는 MAC이다.",
  },
  {
    id: "pdu",
    prompt: "OSI 3계층에서 다루는 PDU의 이름은 무엇인가?",
    choices: ["세그먼트", "프레임", "패킷", "비트"],
    answer: 2,
    why: "5–7계층은 Data, 4계층은 Segment(UDP는 Datagram), 3계층은 Packet, 2계층은 Frame, 1계층은 Bits다. 패킷에 붙는 주소가 IP다.",
  },
  {
    id: "tcpip",
    prompt: "Cisco가 가르치는 TCP/IP 4계층에서 Network Access에 해당하는 OSI 계층은?",
    choices: ["7, 6, 5계층", "4계층", "3계층", "2계층과 1계층"],
    answer: 3,
    why: "TCP/IP Application은 OSI 5–7, Transport는 4, Internet은 3, Network Access는 2와 1이다. 이더넷과 무선 LAN, 케이블은 Network Access에 둔다. 링크 계층이라고 부르는 자료도 같은 자리를 말한다.",
  },
  {
    id: "bcast-mac",
    prompt: "이더넷 브로드캐스트의 목적지 MAC 주소는 무엇인가?",
    choices: [
      "00:00:00:00:00:00",
      "FF:FF:FF:FF:FF:FF",
      "01:00:5E:00:00:01",
      "기본 게이트웨이의 MAC",
    ],
    answer: 1,
    why: "모든 비트가 1인 FF:FF:FF:FF:FF:FF가 브로드캐스트 MAC이다. 같은 브로드캐스트 도메인의 모든 장치가 받는다. 01:00:5E로 시작하는 주소는 IPv4 멀티캐스트 MAC의 예다.",
  },
  {
    id: "encap",
    prompt: "보내는 호스트에서 캡슐화가 진행되는 방향은?",
    choices: [
      "1계층에서 7계층으로 올라가며 헤더를 벗긴다",
      "7계층에서 1계층으로 내려가며 헤더를 붙인다",
      "3계층에서만 IP 헤더를 붙이고 끝난다",
      "라우터에 도착한 뒤에야 시작된다",
    ],
    answer: 1,
    why: "보내는 쪽은 위층에서 아래층으로 포장한다. Data에 전송 헤더, IP 헤더, 이더넷 헤더와 FCS가 차례로 붙고 마지막에 비트가 된다. 받는 쪽은 그 반대로 개봉한다.",
  },
  {
    id: "gw-mac",
    prompt:
      "PC 192.168.1.10이 다른 네트워크의 8.8.8.8로 IP 패킷을 보낸다. 첫 이더넷 프레임의 목적지 MAC은 누구의 주소인가?",
    choices: [
      "8.8.8.8 서버의 MAC",
      "기본 게이트웨이의 MAC",
      "브로드캐스트 MAC만 허용된다",
      "스위치의 관리 IP에 해당하는 MAC이어야 한다",
    ],
    answer: 1,
    why: "목적지 IP는 끝까지 8.8.8.8로 유지된다. 그러나 이더넷 목적지 MAC은 최종 서버가 아니라 같은 LAN의 다음 홉, 즉 기본 게이트웨이다. 라우터를 지날 때마다 2계층 헤더는 그 링크의 다음 홉 MAC으로 다시 쓰인다.",
  },
  {
    id: "flood",
    prompt: "스위치가 목적지 MAC을 MAC 주소 테이블에서 찾지 못하면?",
    choices: [
      "프레임을 버린다",
      "라우터로만 보낸다",
      "들어온 포트를 제외한 모든 포트로 플러딩한다",
      "IP 주소를 브로드캐스트로 바꾼다",
    ],
    answer: 2,
    why: "모르는 유니캐스트는 들어온 포트를 뺀 나머지 포트로 흘린다. 이것을 unknown unicast flooding이라고 한다. 프레임을 받으며 출발지 MAC은 그 포트에 기록한다. 브로드캐스트도 같은 방식으로 모든 포트에 나간다.",
  },
  {
    id: "dhcp",
    prompt: "DHCP는 어느 계층의 프로토콜로 분류하는가?",
    choices: [
      "네트워크 계층. IP 주소를 나눠 주기 때문이다",
      "응용 계층. UDP 67/68을 사용한다",
      "데이터 링크 계층. MAC을 알려 주기 때문이다",
      "물리 계층. 케이블이 연결될 때 동작한다",
    ],
    answer: 1,
    why: "DHCP가 나눠 주는 것은 IP 주소지만, 프로토콜 자체는 응용 계층이다. 클라이언트는 UDP 68, 서버는 UDP 67을 쓴다. 비슷한 함정으로 DNS도 응용 계층이고 주로 UDP 53을 쓴다.",
  },
  {
    id: "mesh",
    prompt: "라우터 6대를 풀 메시로 연결하면 링크는 몇 개인가?",
    choices: ["6개", "12개", "15개", "30개"],
    answer: 2,
    why: "풀 메시의 링크 수는 n(n-1)/2다. 6×5/2 = 15. 30은 방향을 양쪽으로 센 경우라 링크 수로는 세지 않는다. WAN에서는 비용 때문에 일부 링크를 뺀 부분 메시가 흔하다.",
  },
];

export const cards: { front: string; back: string }[] = [
  {
    front: "충돌 도메인을 한 줄로",
    back: "동시에 보내면 신호가 부딪힐 수 있는 범위. 허브는 전체를 하나로 합치고, 스위치와 라우터는 포트마다 나눈다.",
  },
  {
    front: "브로드캐스트 도메인을 한 줄로",
    back: "함성(FF:FF:FF:FF:FF:FF)이 닿는 범위. 스위치는 같은 VLAN 안에서 전달하고, 라우터는 경계에서 막는다.",
  },
  {
    front: "PDU 다섯 이름, 위에서부터",
    back: "Data, Segment, Packet, Frame, Bits. UDP만 따로 말하면 Datagram이다.",
  },
  {
    front: "MAC과 IP의 역할",
    back: "MAC은 같은 링크의 다음 장치. IP는 끝까지 가는 네트워크 주소. 멀리 가는 패킷도 매 홉의 MAC은 바뀐다.",
  },
  {
    front: "OUI",
    back: "MAC 48비트 중 앞 24비트. 제조사를 나타낸다. 뒤 24비트는 그 제조사가 붙인 장치 번호다.",
  },
  {
    front: "VLAN을 아직 안 배웠다면",
    back: "기본 스위치는 브로드캐스트 도메인 1개로 센다. VLAN은 스위치 안에서 그 도메인을 나누는 방법이고, 오늘은 예외로만 기억한다.",
  },
  {
    front: "풀 듀플렉스와 충돌",
    back: "스위치 포트끼리 전이중이면 실제 충돌은 거의 나지 않는다. 그래도 시험의 개수 세기에서는 포트당 충돌 도메인 하나다.",
  },
  {
    front: "TCP 연결과 세션 계층",
    back: "3-way handshake는 전송 계층의 일이다. 세션 계층은 '대화를 열고 유지하고 닫는다'는 역할 설명으로 외운다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "hub",
    prompt: "A unicast signal arrives on one port of a hub. What does the hub do?",
    choices: [
      "Forwards it only to the port with the destination MAC",
      "Repeats the signal out every port",
      "Blocks broadcasts and passes only unicasts",
      "Reads the IP address and routes it to another network",
    ],
    answer: 1,
    why: "A hub is a Layer 1 device. It does not read address fields. Bits in one port are repeated out the other ports, so every device on the hub shares one collision domain and one broadcast domain.",
  },
  {
    id: "switch-count",
    prompt: "An 8-port switch has a single VLAN. How many collision domains and broadcast domains does it have?",
    choices: ["1 and 1", "8 and 1", "8 and 8", "1 and 8"],
    answer: 1,
    why: "Each switch port is its own collision domain, so eight ports make eight. A broadcast stays inside the VLAN, so one VLAN means one broadcast domain.",
  },
  {
    id: "router-bd",
    prompt: "A router has two interfaces on different networks. How many broadcast domains is that?",
    choices: [
      "0. A router never creates a broadcast",
      "1. One router is always one domain",
      "2. Each interface splits broadcasts",
      "The switch decides, regardless of port count",
    ],
    answer: 2,
    why: "A router does not forward a broadcast frame out another interface. Each interface on its own network is one broadcast domain. Two interfaces means two.",
  },
  {
    id: "port-layer",
    prompt: "Which OSI layer uses port numbers to tell applications apart?",
    choices: ["Network", "Transport", "Data Link", "Session"],
    answer: 1,
    why: "Transport puts a port number on a segment (TCP) or datagram (UDP). HTTP is usually 80 and HTTPS is 443. Network addresses are IP. Data Link addresses are MAC.",
  },
  {
    id: "pdu",
    prompt: "What is the PDU name at OSI Layer 3?",
    choices: ["Segment", "Frame", "Packet", "Bits"],
    answer: 2,
    why: "Layers 5–7 are Data, Layer 4 is a Segment (a Datagram for UDP), Layer 3 is a Packet, Layer 2 is a Frame, and Layer 1 is Bits. The address on a packet is IP.",
  },
  {
    id: "tcpip",
    prompt: "In the four-layer TCP/IP model Cisco teaches, which OSI layers match Network Access?",
    choices: ["Layers 7, 6, and 5", "Layer 4", "Layer 3", "Layers 2 and 1"],
    answer: 3,
    why: "TCP/IP Application is OSI 5–7, Transport is 4, Internet is 3, and Network Access is 2 and 1. Ethernet, wireless LAN, and cables sit in Network Access. Materials that say 'link layer' mean the same place.",
  },
  {
    id: "bcast-mac",
    prompt: "What is the destination MAC of an Ethernet broadcast?",
    choices: [
      "00:00:00:00:00:00",
      "FF:FF:FF:FF:FF:FF",
      "01:00:5E:00:00:01",
      "The default gateway's MAC",
    ],
    answer: 1,
    why: "FF:FF:FF:FF:FF:FF, all bits 1, is the broadcast MAC. Every device in the broadcast domain receives it. An address starting 01:00:5E is an example of an IPv4 multicast MAC.",
  },
  {
    id: "encap",
    prompt: "In which direction does encapsulation run on a sending host?",
    choices: [
      "Up from Layer 1 to Layer 7, stripping headers",
      "Down from Layer 7 to Layer 1, adding headers",
      "Only Layer 3 adds an IP header, then it stops",
      "It starts only after the packet reaches a router",
    ],
    answer: 1,
    why: "The sender packs from the top down. A transport header, an IP header, then an Ethernet header and FCS are added, and the result becomes bits. The receiver unwraps in the opposite order.",
  },
  {
    id: "gw-mac",
    prompt:
      "PC 192.168.1.10 sends an IP packet to 8.8.8.8 on another network. Whose address is the destination MAC of the first Ethernet frame?",
    choices: [
      "The 8.8.8.8 server's MAC",
      "The default gateway's MAC",
      "Only the broadcast MAC is allowed",
      "It must be the MAC of the switch management IP",
    ],
    answer: 1,
    why: "The destination IP stays 8.8.8.8 the whole way. The Ethernet destination MAC is not the final server. It is the next hop on the same LAN, the default gateway. Each router rewrites the Layer 2 header to the next-hop MAC on that link.",
  },
  {
    id: "flood",
    prompt: "What does a switch do when the destination MAC is not in the MAC address table?",
    choices: [
      "Drops the frame",
      "Sends it only to the router",
      "Floods it out every port except the one it arrived on",
      "Rewrites the IP address as a broadcast",
    ],
    answer: 2,
    why: "An unknown unicast is flooded out every port except the incoming one. That is unknown unicast flooding. While receiving the frame, the switch records the source MAC on that port. Broadcasts go out the same way, to every port.",
  },
  {
    id: "dhcp",
    prompt: "Which layer is DHCP classified in?",
    choices: [
      "Network, because it hands out IP addresses",
      "Application, and it uses UDP 67/68",
      "Data Link, because it tells you a MAC",
      "Physical, because it runs when a cable is plugged in",
    ],
    answer: 1,
    why: "DHCP hands out IP addresses, but the protocol itself is application layer. The client uses UDP 68 and the server uses UDP 67. DNS is the same kind of trap: it is application layer and mostly UDP 53.",
  },
  {
    id: "mesh",
    prompt: "How many links does a full mesh of 6 routers need?",
    choices: ["6", "12", "15", "30"],
    answer: 2,
    why: "A full mesh has n(n-1)/2 links. 6×5/2 = 15. 30 counts each direction separately, which is not how you count links. WANs often drop some links and become a partial mesh because of cost.",
  },
];

const enCards: { front: string; back: string }[] = [
  {
    front: "Collision domain in one line",
    back: "The range where signals can collide if two devices send at once. A hub makes one domain for everyone. A switch and a router split one per port.",
  },
  {
    front: "Broadcast domain in one line",
    back: "How far a shout (FF:FF:FF:FF:FF:FF) travels. A switch forwards it inside the VLAN. A router stops it at the boundary.",
  },
  {
    front: "Five PDU names, top down",
    back: "Data, Segment, Packet, Frame, Bits. If the question is only about UDP, the answer is Datagram.",
  },
  {
    front: "What MAC and IP each do",
    back: "MAC is the next device on this link. IP is the network address that stays to the end. Even a far-away packet gets a new MAC at every hop.",
  },
  {
    front: "OUI",
    back: "The first 24 bits of a 48-bit MAC. It names the manufacturer. The last 24 bits are the number that manufacturer assigned.",
  },
  {
    front: "If you have not learned VLANs yet",
    back: "Count a default switch as one broadcast domain. A VLAN is how a switch splits that domain. Today, remember it only as the exception.",
  },
  {
    front: "Full duplex and collisions",
    back: "Switch ports in full duplex almost never collide in real life. On the exam's counting questions, it is still one collision domain per port.",
  },
  {
    front: "TCP connections and the session layer",
    back: "The 3-way handshake belongs to transport. Memorize the session layer as the role that opens, holds, and closes a conversation.",
  },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
