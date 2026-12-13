import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "not-private",
    prompt: "다음 중 RFC 1918 사설 IP가 아닌 것은?",
    choices: ["10.250.1.1", "172.16.5.5", "172.32.1.1", "192.168.100.200"],
    answer: 2,
    why: "Class B 사설은 172.16부터 172.31까지다. 172.32.1.1은 그 밖이라 공인이다. 172.15.10.1도 같은 함정이다.",
  },
  {
    id: "slash27",
    prompt: "10.1.1.135/27이 속한 서브넷의 네트워크 ID와 브로드캐스트는?",
    choices: [
      "10.1.1.128 과 10.1.1.159",
      "10.1.1.128 과 10.1.1.255",
      "10.1.1.96 과 10.1.1.127",
      "10.1.1.135 과 10.1.1.159",
    ],
    answer: 0,
    why: "/27의 블록은 32다. 0, 32, 64, 96, 128, 160. 135는 128과 160 사이므로 네트워크는 .128, 브로드캐스트는 다음 칸 바로 앞인 .159다.",
  },
  {
    id: "twenty-five",
    prompt: "직원 25명이 쓸 네트워크를, 낭비를 줄이면서 모두 담을 수 있는 CIDR은?",
    choices: ["/28", "/27", "/30", "/32"],
    answer: 1,
    why: "/28은 가용 호스트가 14라 25명에 부족하다. /27은 30개라 담는다. /30은 2개, /32는 그 주소 하나다.",
  },
  {
    id: "octet",
    prompt: "IPv4 주소의 크기와 한 옥텟의 범위는?",
    choices: ["48비트, 한 칸은 0~65535", "32비트, 네 옥텟, 한 칸은 0~255", "128비트, 한 칸은 0~255", "8비트, 한 칸은 0~8"],
    answer: 1,
    why: "IPv4는 32비트다. 8비트씩 네 덩어리를 점으로 잇고, 각 옥텟은 0부터 255다. 48비트는 MAC이다.",
  },
  {
    id: "usable",
    prompt: "어떤 서브넷에서 PC에 줄 수 없는 주소는?",
    choices: ["가운데 호스트 주소", "첫 주소인 네트워크 ID와 마지막 브로드캐스트", "블록 크기의 절반", "/24의 두 번째 주소"],
    answer: 1,
    why: "첫 주소는 네트워크 ID, 마지막은 브로드캐스트다. 가용 호스트는 2^h − 2, 가운데만이다.",
  },
  {
    id: "slash30",
    prompt: "라우터와 라우터를 1:1로 잇는 단골 마스크는?",
    choices: ["/24, 가용 254개", "/26, 가용 62개", "/30, 가용 2개", "/8, 가용 약 1,677만 개"],
    answer: 2,
    why: "/30의 블록은 4고 가용 호스트는 2다. 라우터 두 대의 주소로 딱 맞다. 마스크는 255.255.255.252다.",
  },
  {
    id: "slash26-example",
    prompt: "192.168.10.75/26의 네트워크 ID는?",
    choices: ["192.168.10.0", "192.168.10.64", "192.168.10.75", "192.168.10.128"],
    answer: 1,
    why: "/26 블록은 64다. 75는 64와 128 사이므로 네트워크 ID는 192.168.10.64, 브로드캐스트는 192.168.10.127이다.",
  },
  {
    id: "loopback",
    prompt: "ping 127.0.0.1이 시험하는 것은?",
    choices: ["기본 게이트웨이까지", "DHCP 서버", "이 컴퓨터의 TCP/IP", "인터넷의 공인 DNS"],
    answer: 2,
    why: "127.0.0.0/8, 대표 주소 127.0.0.1은 루프백이다. 내 컴퓨터가 스스로 말하는지 본다. 그래서 Class A에서 127이 빠져 있다.",
  },
  {
    id: "apipa",
    prompt: "PC 주소가 169.254.10.20이면 먼저 의심할 것은?",
    choices: ["루프백이 켜져 있다", "DHCP가 주소를 주지 못했다", "이 주소는 10.0.0.0/8 사설이다", "라우터 간 /30 링크다"],
    answer: 1,
    why: "169.254.0.0/16은 APIPA다. DHCP가 실패하면 PC가 임시로 만든다. 이 주소가 보이면 DHCP 장애다.",
  },
  {
    id: "limited",
    prompt: "255.255.255.255에 대한 설명으로 맞는 것은?",
    choices: [
      "인터넷 전체의 기본 경로다",
      "우리 동네 제한 브로드캐스트이고 라우터를 넘지 못한다",
      "Class B 사설의 끝이다",
      "루프백의 다른 이름이다",
    ],
    answer: 1,
    why: "제한 브로드캐스트는 그 링크의 모두에게 외친다. 라우터는 넘기지 않는다. 0.0.0.0/0이 기본 경로다.",
  },
  {
    id: "no-shut",
    prompt: "라우터 g0/0에 IP를 넣었는데 통신이 안 된다. 물리 포트의 기본 상태를 여는 명령은?",
    choices: ["shutdown", "no shutdown", "ip default-gateway", "ping 127.0.0.1"],
    answer: 1,
    why: "라우터 물리 포트는 처음에 administratively down이다. ip address 다음에 no shutdown이 있어야 켜진다. 루프백 /32는 스스로 up이다.",
  },
  {
    id: "vlsm",
    prompt: "영업 50명, 개발 20명, 라우터 링크 2개에 주소를 나눌 때 순서는?",
    choices: [
      "라우터 링크 /30부터",
      "개발 /27, 영업 /26, 링크 /30",
      "영업 /26, 개발 /27, 링크 /30",
      "셋을 모두 /24로",
    ],
    answer: 2,
    why: "VLSM은 인원이 많은 조각부터다. 50명은 /26(62개) 0~63, 20명은 /27(30개) 64~95, 링크는 /30 96~99다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "not-private",
    prompt: "Which of these is not an RFC 1918 private address?",
    choices: ["10.250.1.1", "172.16.5.5", "172.32.1.1", "192.168.100.200"],
    answer: 2,
    why: "Class B private is only 172.16 through 172.31. 172.32.1.1 is outside that, so it is public. 172.15.10.1 is the same trap.",
  },
  {
    id: "slash27",
    prompt: "Which network ID and broadcast belong to 10.1.1.135/27?",
    choices: [
      "10.1.1.128 and 10.1.1.159",
      "10.1.1.128 and 10.1.1.255",
      "10.1.1.96 and 10.1.1.127",
      "10.1.1.135 and 10.1.1.159",
    ],
    answer: 0,
    why: "A /27 block is 32. The jumps are 0, 32, 64, 96, 128, 160. 135 sits between 128 and 160, so the network is .128 and the broadcast is .159, the number just before the next block.",
  },
  {
    id: "twenty-five",
    prompt: "Twenty-five people need a network, with as little waste as possible. Which CIDR fits them all?",
    choices: ["/28", "/27", "/30", "/32"],
    answer: 1,
    why: "A /28 has 14 usable hosts, which is short of 25. A /27 has 30, which fits. A /30 has 2, and a /32 is that one address.",
  },
  {
    id: "octet",
    prompt: "What is the size of an IPv4 address, and the range of one octet?",
    choices: ["48 bits, one field 0–65535", "32 bits, four octets, one field 0–255", "128 bits, one field 0–255", "8 bits, one field 0–8"],
    answer: 1,
    why: "IPv4 is 32 bits. Four 8-bit pieces joined by dots, and each octet is 0 through 255. 48 bits is a MAC.",
  },
  {
    id: "usable",
    prompt: "Which addresses in a subnet cannot be given to a PC?",
    choices: ["The middle host addresses", "The first address, the network ID, and the last, the broadcast", "Half the block size", "The second address of a /24"],
    answer: 1,
    why: "The first address is the network ID and the last is the broadcast. Usable hosts are 2^h − 2, the middle only.",
  },
  {
    id: "slash30",
    prompt: "Which mask is the usual one-to-one link between two routers?",
    choices: ["/24, 254 usable", "/26, 62 usable", "/30, 2 usable", "/8, about 16.7 million usable"],
    answer: 2,
    why: "A /30 block is 4 and the usable count is 2. That is one address for each router. The mask is 255.255.255.252.",
  },
  {
    id: "slash26-example",
    prompt: "What is the network ID of 192.168.10.75/26?",
    choices: ["192.168.10.0", "192.168.10.64", "192.168.10.75", "192.168.10.128"],
    answer: 1,
    why: "A /26 block is 64. 75 sits between 64 and 128, so the network ID is 192.168.10.64 and the broadcast is 192.168.10.127.",
  },
  {
    id: "loopback",
    prompt: "What does ping 127.0.0.1 test?",
    choices: ["The path to the default gateway", "The DHCP server", "TCP/IP on this computer", "A public DNS server on the internet"],
    answer: 2,
    why: "127.0.0.0/8, and 127.0.0.1 as the usual address, is the loopback. It asks whether this computer can talk to itself. That is why Class A skips 127.",
  },
  {
    id: "apipa",
    prompt: "A PC has 169.254.10.20. What do you suspect first?",
    choices: ["The loopback is enabled", "DHCP failed to hand out an address", "This address is inside the 10.0.0.0/8 private range", "This is a /30 router link"],
    answer: 1,
    why: "169.254.0.0/16 is APIPA. If DHCP fails, the PC makes a temporary address. Seeing it means DHCP failed.",
  },
  {
    id: "limited",
    prompt: "Which statement about 255.255.255.255 is right?",
    choices: [
      "It is the default route for the whole internet",
      "It is this neighborhood's limited broadcast and it does not cross a router",
      "It is the end of the Class B private range",
      "It is another name for the loopback",
    ],
    answer: 1,
    why: "A limited broadcast shouts to everyone on this link. A router does not forward it. 0.0.0.0/0 is the default route.",
  },
  {
    id: "no-shut",
    prompt: "You put an IP on router g0/0 and there is still no traffic. Which command opens a physical port that starts shut down?",
    choices: ["shutdown", "no shutdown", "ip default-gateway", "ping 127.0.0.1"],
    answer: 1,
    why: "A router physical port starts administratively down. After ip address you still need no shutdown. A loopback with a /32 comes up by itself.",
  },
  {
    id: "vlsm",
    prompt: "Sales needs 50, development needs 20, and a router link needs 2. Which order do you cut?",
    choices: [
      "The router link /30 first",
      "Development /27, then sales /26, then the link /30",
      "Sales /26, then development /27, then the link /30",
      "Give all three a /24",
    ],
    answer: 2,
    why: "VLSM cuts the largest group first. 50 people get a /26 (62 hosts), 0–63. 20 people get a /27 (30 hosts), 64–95. The link gets a /30, 96–99.",
  },
];

const cards = [
  { front: "IPv4 한 줄", back: "32비트, 옥텟 네 칸, 한 칸은 0~255. 앞은 단지 이름(네트워크 ID), 뒤는 호수(호스트 ID)." },
  { front: "사설 세 범위", back: "10.0.0.0/8, 172.16.0.0~172.31.255.255, 192.168.0.0/16. 172.15와 172.32는 공인이다." },
  { front: "특수 주소 네 개", back: "127.0.0.1 루프백, 169.254.0.0/16 APIPA, 0.0.0.0/0 기본 경로, 255.255.255.255 제한 브로드캐스트." },
  { front: "피자에서 빼는 둘", back: "첫 주소는 네트워크 ID, 마지막은 브로드캐스트. 가용 호스트는 2^h − 2." },
  { front: "/26과 /30", back: "/26은 블록 64, 가용 62. /30은 블록 4, 가용 2, 라우터끼리의 선." },
  { front: "192.168.10.75/26", back: "네트워크 192.168.10.64, 브로드캐스트 192.168.10.127, 가용 .65~.126." },
  { front: "VLSM 순서", back: "큰 부서부터. 50명은 /26, 20명은 /27, 라우터 링크는 /30." },
  { front: "포트를 여는 줄", back: "ip address 다음에 no shutdown. 루프백은 /32면 스스로 up. 스위치의 출구는 ip default-gateway." },
];

const enCards = [
  { front: "IPv4 in one line", back: "32 bits, four octets, each 0–255. The front is the complex name (network ID). The back is the room (host ID)." },
  { front: "The three private ranges", back: "10.0.0.0/8, 172.16.0.0–172.31.255.255, and 192.168.0.0/16. 172.15 and 172.32 are public." },
  { front: "Four special addresses", back: "127.0.0.1 loopback, 169.254.0.0/16 APIPA, 0.0.0.0/0 default route, 255.255.255.255 limited broadcast." },
  { front: "The two you subtract from the pizza", back: "The first address is the network ID and the last is the broadcast. Usable hosts are 2^h − 2." },
  { front: "/26 and /30", back: "A /26 block is 64 with 62 usable. A /30 block is 4 with 2 usable, the wire between routers." },
  { front: "192.168.10.75/26", back: "Network 192.168.10.64, broadcast 192.168.10.127, usable .65–.126." },
  { front: "VLSM order", back: "Largest group first. 50 people get a /26, 20 get a /27, and the router link gets a /30." },
  { front: "The line that opens the port", back: "no shutdown after ip address. A loopback with a /32 comes up by itself. A switch's exit is ip default-gateway." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
