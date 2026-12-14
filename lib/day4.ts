import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "compress-a0",
    prompt: "2001:0DB8:0000:0000:00A0:0000:0000:0005를 올바르게 줄이면?",
    choices: ["2001:DB8::A::5", "2001:DB8::A0:0:0:5", "2001:DB8:0:A::5", "2001::DB8::A0:0:0:5"],
    answer: 1,
    why: "앞자리 0만 빼면 2001:DB8:0:0:A0:0:0:5다. 같은 길이의 0 구간이 둘이면 앞쪽을 :: 로 한 번 줄인다. A0의 0은 앞자리가 아니라 남는다. :: 를 두 번 쓰면 틀리다.",
  },
  {
    id: "eui-00",
    prompt: "MAC 00:11:22:33:44:55의 EUI-64 인터페이스 ID는?",
    choices: ["0011:22FF:FE33:4455", "0211:22FF:FE33:4455", "0011:22FF:FE33:4457", "FFFE:0011:2233:4455"],
    answer: 1,
    why: "가운데에 FF:FE를 넣으면 0011:22FF:FE33:4455다. 맨 앞 옥텟 00의 두 번째 0은 짝 2로 바뀌어 0211:22FF:FE33:4455가 된다.",
  },
  {
    id: "unicast-routing",
    prompt: "IPv6 주소는 있는데 라우터가 RA를 보내지 않고 패킷도 넘기지 않는다. 전역 설정에서 빠뜨린 명령은?",
    choices: ["ipv6 enable", "ipv6 unicast-routing", "ip routing", "ipv6 address fe80::1 link-local"],
    answer: 1,
    why: "ipv6 unicast-routing은 전역 설정이다. 이 줄이 있어야 RA가 나가고 인터페이스 사이로 패킷이 전달된다. ipv6 enable은 그 인터페이스의 Link-Local만 켠다.",
  },
  {
    id: "double-colon",
    prompt: "축약에서 :: 를 몇 번 쓸 수 있는가?",
    choices: ["덩어리마다 한 번씩", "주소 전체에서 한 번", "0이 있는 곳마다", "프리픽스와 인터페이스 ID에 각각 한 번"],
    answer: 1,
    why: "연속된 0 구간은 주소 전체에서 한 번만 :: 로 바꾼다. 두 번 쓰면 각 구간이 몇 덩어리였는지 복원할 수 없다.",
  },
  {
    id: "gua",
    prompt: "Global Unicast의 프리픽스는?",
    choices: ["FE80::/10", "FC00::/7", "2000::/3", "FF00::/8"],
    answer: 2,
    why: "2000::/3이라 맨 앞이 2 또는 3이다. 2001:DB8::/32는 문서와 시험에서 쓰는 예다. FE80은 Link-Local, FC00은 Unique Local, FF00은 멀티캐스트다.",
  },
  {
    id: "ula",
    prompt: "집과 회사 안에서만 쓰고 인터넷으로 바로 나가지 못하는 주소는?",
    choices: ["2001:DB8::1", "FD12:3456::1", "FE80::1", "FF02::1"],
    answer: 1,
    why: "Unique Local은 FC00::/7이고 실무에서는 FD00::/8로 시작한다. IPv4 사설 주소와 같은 자리다. FE80은 Link-Local, FF02는 멀티캐스트다.",
  },
  {
    id: "link-local",
    prompt: "FE80::/10에 대한 설명으로 맞는 것은?",
    choices: [
      "인터넷의 공인 주소다",
      "같은 링크에서만 통하고 라우터를 넘지 못한다",
      "IPv6의 브로드캐스트다",
      "루프백이라 ping ::1과 같다",
    ],
    answer: 1,
    why: "Link-Local은 IPv4의 APIPA와 닮았다. IPv6를 켜면 스스로 생긴다. 라우터를 넘지 못하고, Next-Hop으로 자주 쓴다.",
  },
  {
    id: "ff02",
    prompt: "FF02::1과 FF02::2의 차이는?",
    choices: [
      "둘 다 루프백이다",
      "::1은 이 링크의 모든 노드, ::2는 이 링크의 모든 라우터",
      "::1은 Global Unicast, ::2는 Unique Local",
      "::1은 기본 경로, ::2는 미지정 주소",
    ],
    answer: 1,
    why: "FF00::/8은 멀티캐스트다. FF02::1은 그 링크의 모든 노드라 브로드캐스트의 일을 한다. FF02::2는 모든 라우터다.",
  },
  {
    id: "no-broadcast",
    prompt: "IPv4와 견주어 IPv6에 없는 것은?",
    choices: ["유니캐스트", "멀티캐스트", "브로드캐스트", "루프백"],
    answer: 2,
    why: "IPv6에는 브로드캐스트가 없다. 모두가 들어야 하는 말은 FF02::1 멀티캐스트가 하고, 가장 가까운 한 곳은 애니캐스트가 한다.",
  },
  {
    id: "eui-aa",
    prompt: "MAC AA:BB:CC:11:22:33으로 만든 인터페이스 ID는?",
    choices: ["AABB:CCFF:FE11:2233", "A8BB:CCFF:FE11:2233", "8ABB:CCFF:FE11:2233", "AABB:CC11:22FF:FE33"],
    answer: 1,
    why: "가운데 FF:FE를 넣고, AA의 두 번째 글자 A를 짝 8로 바꾼다. 결과는 A8BB:CCFF:FE11:2233이다. 첫 글자를 바꾸면 8ABB가 되어 틀리다.",
  },
  {
    id: "loopback",
    prompt: "ping ::1이 시험하는 것과, 아직 주소가 없을 때 쓰는 주소는?",
    choices: [
      "::1은 기본 경로, :: 는 루프백",
      "::1은 루프백, :: 는 미지정 주소",
      "둘 다 Link-Local",
      "::1은 모든 라우터, :: 는 모든 노드",
    ],
    answer: 1,
    why: "::1/128은 127.0.0.1처럼 나 자신을 본다. ::/128은 0.0.0.0처럼 아직 주소가 없다. 기본 경로는 ::/0이다.",
  },
  {
    id: "slaac",
    prompt: "SLAAC에서 PC가 프리픽스를 받기 위해 먼저 보내는 메시지와 도착지는?",
    choices: [
      "RA Type 134를 FF02::1로",
      "RS Type 133을 FF02::2로",
      "NS Type 135를 255.255.255.255로",
      "DHCP Discover를 FF02::5로",
    ],
    answer: 1,
    why: "Router Solicitation은 Type 133이고, 그 링크의 모든 라우터 FF02::2로 간다. 라우터는 RA Type 134로 프리픽스를 알려 주고, PC는 그것을 인터페이스 ID와 붙인다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "compress-a0",
    prompt: "Which shortening of 2001:0DB8:0000:0000:00A0:0000:0000:0005 is right?",
    choices: ["2001:DB8::A::5", "2001:DB8::A0:0:0:5", "2001:DB8:0:A::5", "2001::DB8::A0:0:0:5"],
    answer: 1,
    why: "Dropping leading zeros leaves 2001:DB8:0:0:A0:0:0:5. Two zero runs of the same length means you shorten the first one, once. The zero inside A0 is not leading, so it stays. A second :: is wrong.",
  },
  {
    id: "eui-00",
    prompt: "What is the EUI-64 interface ID of MAC 00:11:22:33:44:55?",
    choices: ["0011:22FF:FE33:4455", "0211:22FF:FE33:4455", "0011:22FF:FE33:4457", "FFFE:0011:2233:4455"],
    answer: 1,
    why: "Inserting FF:FE in the middle gives 0011:22FF:FE33:4455. The second hex digit of the first octet 00 is 0, and its pair is 2, so the ID is 0211:22FF:FE33:4455.",
  },
  {
    id: "unicast-routing",
    prompt: "The interfaces have IPv6 addresses, but the router sends no RA and forwards no packet. Which global command is missing?",
    choices: ["ipv6 enable", "ipv6 unicast-routing", "ip routing", "ipv6 address fe80::1 link-local"],
    answer: 1,
    why: "ipv6 unicast-routing is global configuration. That line is what sends RAs and forwards packets between interfaces. ipv6 enable only turns on a link-local on that interface.",
  },
  {
    id: "double-colon",
    prompt: "How many times can :: appear in one shortened address?",
    choices: ["Once in every group", "Once in the whole address", "Once for every zero", "Once in the prefix and once in the interface ID"],
    answer: 1,
    why: "A run of zero groups becomes :: once in the whole address. Twice, and you cannot restore how long each run was.",
  },
  {
    id: "gua",
    prompt: "What is the Global Unicast prefix?",
    choices: ["FE80::/10", "FC00::/7", "2000::/3", "FF00::/8"],
    answer: 2,
    why: "2000::/3 means the address starts with 2 or 3. 2001:DB8::/32 is the documentation and exam example. FE80 is link-local, FC00 is unique local, and FF00 is multicast.",
  },
  {
    id: "ula",
    prompt: "Which address is used inside a home or office and does not walk onto the internet?",
    choices: ["2001:DB8::1", "FD12:3456::1", "FE80::1", "FF02::1"],
    answer: 1,
    why: "Unique local is FC00::/7, and in practice it starts with FD00::/8. That is the IPv6 place of a private address. FE80 is link-local and FF02 is multicast.",
  },
  {
    id: "link-local",
    prompt: "Which statement about FE80::/10 is right?",
    choices: [
      "It is a public internet address",
      "It works only on the same link and does not cross a router",
      "It is the IPv6 broadcast",
      "It is the loopback, the same as ping ::1",
    ],
    answer: 1,
    why: "Link-local is the cousin of APIPA. Turning IPv6 on creates it. It does not cross a router, and it is a common next hop.",
  },
  {
    id: "ff02",
    prompt: "What is the difference between FF02::1 and FF02::2?",
    choices: [
      "Both are loopbacks",
      "::1 is every node on this link, and ::2 is every router on this link",
      "::1 is global unicast and ::2 is unique local",
      "::1 is the default route and ::2 is the unspecified address",
    ],
    answer: 1,
    why: "FF00::/8 is multicast. FF02::1 is every node on the link, the job broadcast used to do. FF02::2 is every router.",
  },
  {
    id: "no-broadcast",
    prompt: "Compared with IPv4, which of these does IPv6 not have?",
    choices: ["Unicast", "Multicast", "Broadcast", "Loopback"],
    answer: 2,
    why: "IPv6 has no broadcast. A shout everyone must hear goes to the FF02::1 multicast, and the nearest of several copies is anycast.",
  },
  {
    id: "eui-aa",
    prompt: "Which interface ID comes from MAC AA:BB:CC:11:22:33?",
    choices: ["AABB:CCFF:FE11:2233", "A8BB:CCFF:FE11:2233", "8ABB:CCFF:FE11:2233", "AABB:CC11:22FF:FE33"],
    answer: 1,
    why: "Insert FF:FE in the middle, then change the second digit of AA from A to its pair 8. The result is A8BB:CCFF:FE11:2233. Flipping the first digit to 8ABB is the wrong bit.",
  },
  {
    id: "loopback",
    prompt: "What does ping ::1 test, and which address means no address yet?",
    choices: [
      "::1 is the default route and :: is the loopback",
      "::1 is the loopback and :: is the unspecified address",
      "Both are link-local",
      "::1 is every router and :: is every node",
    ],
    answer: 1,
    why: "::1/128 is the cousin of 127.0.0.1. ::/128 is the cousin of 0.0.0.0, an address that is not assigned yet. The default route is ::/0.",
  },
  {
    id: "slaac",
    prompt: "In SLAAC, which message does the PC send first to learn the prefix, and where does it go?",
    choices: [
      "RA Type 134 to FF02::1",
      "RS Type 133 to FF02::2",
      "NS Type 135 to 255.255.255.255",
      "DHCP Discover to FF02::5",
    ],
    answer: 1,
    why: "Router Solicitation is Type 133, sent to every router on the link, FF02::2. The router answers with RA Type 134 and the prefix, and the PC joins that to its interface ID.",
  },
];

const cards = [
  { front: "IPv6 한 줄", back: "128비트, 16비트 덩어리 8개, 콜론으로 잇는다. 앞 64비트는 프리픽스, 뒤 64비트는 인터페이스 ID." },
  { front: "줄이는 두 규칙", back: "각 덩어리의 앞자리 0만 버린다. 이어진 0은 :: 로, 주소 전체에서 한 번만." },
  { front: "네 프리픽스", back: "2000::/3 Global, FC00::/7 Unique Local(실무 FD), FE80::/10 Link-Local, FF00::/8 Multicast." },
  { front: "::1 과 ::", back: "::1/128은 루프백. ::/128은 아직 주소가 없다. 기본 경로는 ::/0." },
  { front: "EUI-64 세 단계", back: "MAC을 반으로 가르고, 가운데 FF:FE를 넣고, 맨 앞 옥텟의 7번째 비트를 뒤집는다." },
  { front: "7번째 비트의 짝", back: "0↔2, 1↔3, 4↔6, 5↔7, 8↔A, 9↔B, C↔E, D↔F. AA는 A8, 00은 02." },
  { front: "NDP 네 메시지", back: "RS 133은 FF02::2로 프리픽스를 묻는다. RA 134가 답한다. NS 135와 NA 136이 ARP와 DAD를 한다." },
  { front: "빼먹으면 안 되는 줄", back: "전역 설정의 ipv6 unicast-routing. 없으면 RA도 없고 패킷 전달도 없다. ipv6 enable은 Link-Local만 켠다." },
];

const enCards = [
  { front: "IPv6 in one line", back: "128 bits, eight groups of 16, joined by colons. The first 64 bits are the prefix and the last 64 are the interface ID." },
  { front: "The two shortening rules", back: "Drop only the leading zeros in each group. Collapse a run of zeros with ::, once in the whole address." },
  { front: "Four prefixes", back: "2000::/3 global, FC00::/7 unique local (FD in practice), FE80::/10 link-local, FF00::/8 multicast." },
  { front: "::1 and ::", back: "::1/128 is the loopback. ::/128 means no address yet. The default route is ::/0." },
  { front: "EUI-64 in three steps", back: "Split the MAC in half, insert FF:FE in the middle, and flip bit 7 of the first octet." },
  { front: "The 7th-bit pairs", back: "0↔2, 1↔3, 4↔6, 5↔7, 8↔A, 9↔B, C↔E, D↔F. AA becomes A8, and 00 becomes 02." },
  { front: "Four NDP messages", back: "RS 133 asks FF02::2 for the prefix. RA 134 answers. NS 135 and NA 136 do ARP's job and DAD." },
  { front: "The line you must not skip", back: "ipv6 unicast-routing in global configuration. Without it there is no RA and no forwarding. ipv6 enable only turns on a link-local." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
