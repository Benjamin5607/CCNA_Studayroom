import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 4일차",
  title: "긴 주소를 줄이고, DHCP 없이 스스로 만들기",
  lede: "IPv4 32비트는 약 43억 개라 모자란다. IPv6는 128비트, 약 340간 개다. 오늘은 그 긴 주소를 줄이는 두 규칙, 맨 앞 글자만 봐도 아는 주소 종류, MAC으로 인터페이스 ID를 만드는 EUI-64, 그리고 DHCP 없이 주소를 받는 SLAAC다.",
  addressAlt: "IPv6 축약과 주소 종류를 그린 그림. 2001:0DB8:…:0001이 앞자리 0을 버리고 :: 한 번으로 2001:DB8::1이 된다. Global Unicast 2000::/3, Unique Local FC00::/7, Link-Local FE80::/10, Multicast FF00::/8이 네 칸으로 나뉘어 있다.",
  addressCaption: "앞자리 0은 덩어리마다 버린다. 0만 이어진 구간은 :: 로 한 번만 줄인다. 맨 앞 글자가 종류를 말한다.",
  cards: [
    ["길이", "128비트, 16비트 덩어리 8개. 콜론(:)으로 잇고 0~9, A~F를 쓴다."],
    ["축약", "앞자리 0은 버리고, 연속된 0은 :: 로 한 번만 합친다."],
    ["종류", "2000::/3 전 세계, FC00::/7 집 안, FE80::/10 같은 선, FF00::/8 그룹."],
  ],
  shortenTitle: "주소를 줄이는 두 규칙",
  shortenBody: "주소가 길어서 그대로 쓰면 손이 미끄러진다. 줄이는 규칙은 딱 두 개다. 대문자와 소문자는 같은 숫자다. 2001:DB8::1과 2001:db8::1은 같은 주소다.",
  rule1Title: "규칙 1. 각 덩어리의 앞자리 0",
  rule1: "콜론으로 나뉜 네 자리 안에서, 맨 앞에 붙은 0만 지운다. 0DB8은 DB8, 0001은 1, 00A0은 A0이다. 전부 0이면 0 하나를 남긴다. 가운데나 뒤의 0은 지우지 않는다. 2001의 0을 빼서 21로 만들지 않는다.",
  rule2Title: "규칙 2. 이어진 0을 :: 한 번",
  rule2: "0만 있는 덩어리가 두 개 이상 이어지면 그 구간을 :: 로 바꾼다. 주소 전체에서 한 번만 쓴다. 두 번 쓰면 어느 쪽이 더 긴지 복원할 수 없다. 같은 길이의 0 구간이 둘이면 앞쪽을 줄인다.",
  exampleTitle: "10초 연습",
  example: "2001:0DB8:0000:0000:0000:0000:0000:0001은 앞자리 0을 빼면 2001:DB8:0:0:0:0:0:1이고, 이어진 0을 한 번 합치면 2001:DB8::1이다. 2001:0DB8:0000:0000:00A0:0000:0000:0005는 2001:DB8::A0:0:0:5다. A0 뒤의 0을 한 번 더 :: 로 만들지 않는다.",
  shortenTrapTitle: "함정",
  shortenTrap: "2001::DB8::1은 틀린 축약이다. :: 가 두 번이다. 00A0을 A로 줄이는 것도 틀리다. 앞자리 0만 빼면 A0이다.",
  typesTitle: "맨 앞 글자가 하는 일",
  typesBody: "IPv6는 주소의 시작만 보면 역할이 갈린다. IPv4의 브로드캐스트는 없다. 그 자리는 멀티캐스트가 맡고, 여러 곳 중 가장 가까운 한 곳은 애니캐스트가 맡는다.",
  typeHead: ["종류", "프리픽스", "IPv4에서 닮은 것", "시험에 남는 문장"],
  typeRows: [
    ["Global Unicast", "2000::/3 (2 또는 3)", "공인 IP", "세상으로 나간다. 2001:DB8::/32는 문서와 시험의 예다."],
    ["Unique Local", "FC00::/7, 실무는 FD00::/8", "사설 RFC 1918", "집과 회사 안. 인터넷으로 바로 나가지 못한다."],
    ["Link-Local", "FE80::/10", "APIPA 169.254", "같은 선에서만. IPv6를 켜면 스스로 생기고, 라우터를 넘지 못한다. Next-Hop으로 자주 쓴다."],
    ["Multicast", "FF00::/8", "224~239", "그룹에게만 외친다. 브로드캐스트를 대신한다."],
    ["Anycast", "별도 범위 없음", "—", "같은 주소를 여러 곳에 두고, 가장 가까운 하나가 답한다."],
    ["Loopback", "::1/128", "127.0.0.1", "나에게 핑. ping ::1."],
    ["Unspecified", "::/128", "0.0.0.0", "아직 주소가 없다. 기본 경로는 ::/0이다."],
  ],
  multiTitle: "외울 멀티캐스트 네 개",
  multicast: [
    ["FF02::1", "이 링크의 모든 노드. IPv4 브로드캐스트가 하던 일이다."],
    ["FF02::2", "이 링크의 모든 라우터. PC가 프리픽스를 물을 때 여기를 부른다."],
    ["FF02::5 / FF02::6", "OSPFv3의 모든 라우터, 그리고 DR·BDR."],
    ["FF02::1:FFxx:xxxx", "Solicited-Node. 찾으려는 주소의 끝 24비트를 붙여, 그 이웃만 부른다."],
  ],
  euiTitle: "EUI-64, MAC 48비트를 64비트로",
  euiBody: "인터페이스 ID는 64비트인데 MAC은 48비트라 16비트가 모자란다. 세 단계로 채운다. 라우터에 앞 64비트만 주고 뒤에 eui-64를 붙이면 이 계산을 IOS가 한다.",
  euiAlt: "EUI-64와 SLAAC를 그린 그림. MAC을 반으로 가르고 가운데 FF:FE를 넣은 뒤 7번째 비트를 뒤집는다. PC는 RS를 보내고 라우터 RA의 프리픽스와 인터페이스 ID를 붙여 128비트 주소를 만든다.",
  euiCaption: "EUI-64 64비트와 네트워크 프리픽스 64비트를 붙이면 128비트 주소가 된다. DHCP가 없어도 된다.",
  steps: [
    ["1. 반으로 가르기", "48비트 MAC을 앞 24비트와 뒤 24비트로 나눈다. AA:BB:CC | 11:22:33."],
    ["2. 가운데 FF:FE", "그 사이에 16비트를 넣는다. AA:BB:CC:FF:FE:11:22:33. 이제 64비트다."],
    ["3. 7번째 비트", "맨 앞 옥텟의 왼쪽에서 7번째 비트를 뒤집는다. 그 비트는 두 번째 16진수 안에 있다."],
  ],
  pairTitle: "7번째 비트, 두 번째 글자의 짝",
  pair: "0↔2, 1↔3, 4↔6, 5↔7, 8↔A, 9↔B, C↔E, D↔F. AA의 두 번째 A는 8과 짝이라 A8이 된다. 00의 두 번째 0은 2와 짝이라 02가 된다.",
  pairExample: "AA:BB:CC:11:22:33은 A8BB:CCFF:FE11:2233이다. 00:11:22:33:44:55는 0211:22FF:FE33:4455이다. 프리픽스 2001:DB8:1234:ABCD와 붙이면 2001:DB8:1234:ABCD:A8BB:CCFF:FE11:2233이다.",
  ndpTitle: "NDP, ARP 없이 이웃을 찾는 법",
  ndpBody: "IPv6에는 ARP가 없다. ICMPv6의 Neighbor Discovery가 그 일을 한다. 라우터가 알려 준 프리픽스와 스스로 만든 인터페이스 ID를 붙이는 과정이 SLAAC다. DHCP가 필요 없다.",
  ndp: [
    ["RS, Type 133", "PC가 FF02::2로 묻는다. 여기 라우터 있나요, 우리 프리픽스는 무엇인가요."],
    ["RA, Type 134", "라우터가 답한다. 우리 프리픽스는 2001:DB8:1::/64이다. PC는 이것을 EUI-64와 붙인다."],
    ["NS, Type 135 / NA, Type 136", "IPv4 ARP 요청과 응답이다. 주소가 이미 쓰이는지 보는 DAD도 이 둘이다."],
  ],
  cliTitle: "오늘의 명령",
  cliBody: "글로벌 설정에서 ipv6 unicast-routing을 빼면 라우터는 RA를 보내지 않고 IPv6 패킷도 넘기지 않는다. 인터페이스 주소만 넣고 이 줄을 잊는 것이 단골 함정이다.",
  commands: `R1(config)# ipv6 unicast-routing

R1(config)# interface g0/0
R1(config-if)# ipv6 address 2001:db8:1::1/64
R1(config-if)# ipv6 address 2001:db8:2::/64 eui-64
R1(config-if)# ipv6 address fe80::1 link-local
R1(config-if)# no shutdown

R1(config-if)# ipv6 enable

R1# show ipv6 interface brief
R1# show ipv6 interface g0/0
R1# show ipv6 neighbors
R1# show ipv6 route
R1# ping 2001:db8:1::2`,
  cliCards: [
    ["ipv6 unicast-routing", "전역 설정이다. 이 줄이 있어야 패킷을 넘기고 RA를 보낸다."],
    ["ipv6 address …/64", "Global Unicast를 손으로 넣는다. 주소와 프리픽스 길이를 같이 쓴다."],
    ["eui-64", "앞 64비트만 준다. 뒤 64비트는 MAC으로 계산한다."],
    ["link-local", "FE80:: 주소를 직접 정한다. 같은 선에서만 통한다."],
    ["ipv6 enable", "Global 주소 없이 Link-Local만 켠다. 라우팅을 켜는 명령이 아니다."],
    ["show ipv6 interface brief", "인터페이스마다 Link-Local과 Global, 그리고 up/down."],
    ["show ipv6 neighbors", "IPv6의 show arp다. 이웃의 IPv6와 MAC이 같이 있다."],
    ["ping 2001:db8:1::2", "그 주소까지 IPv6가 가는지 본다."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드를 누르면 뒷면이 나온다. 열두 문제는 오늘 규칙만 쓴다. 고른 다음, 왜 그 답이 맞는지 읽고 넘어간다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 4",
  title: "Shorten the long address, then let the host build it",
  lede: "IPv4's 32 bits are about 4.3 billion addresses, and that ran out. IPv6 is 128 bits, about 340 undecillion. Today is the two shortening rules, the address types you can name from the first digits, EUI-64 building an interface ID from a MAC, and SLAAC getting an address with no DHCP.",
  addressAlt: "A figure of IPv6 shortening and address types. 2001:0DB8:…:0001 drops its leading zeros and one :: becomes 2001:DB8::1. Four panels name Global Unicast 2000::/3, Unique Local FC00::/7, Link-Local FE80::/10, and Multicast FF00::/8.",
  addressCaption: "Drop leading zeros in each group. Collapse one run of zero groups with ::, once. The first digits name the type.",
  cards: [
    ["Length", "128 bits, eight groups of 16. Joined by colons, written with 0–9 and A–F."],
    ["Shortening", "Drop leading zeros. Collapse consecutive zero groups with ::, once."],
    ["Types", "2000::/3 worldwide, FC00::/7 inside, FE80::/10 on this link, FF00::/8 for a group."],
  ],
  shortenTitle: "Two rules for a shorter address",
  shortenBody: "The address is too long to copy by hand. There are exactly two shortening rules. Upper and lower case are the same digits. 2001:DB8::1 and 2001:db8::1 are one address.",
  rule1Title: "Rule 1. Leading zeros in each group",
  rule1: "Inside one four-digit group, drop only the zeros at the front. 0DB8 becomes DB8, 0001 becomes 1, and 00A0 becomes A0. A group of all zeros keeps a single 0. Do not drop a zero in the middle or at the end. Do not turn 2001 into 21.",
  rule2Title: "Rule 2. One :: for a run of zeros",
  rule2: "When two or more all-zero groups sit in a row, replace that run with ::. Use it once in the whole address. Twice, and you cannot tell which run was longer. If two runs have the same length, shorten the first one.",
  exampleTitle: "Ten-second drill",
  example: "2001:0DB8:0000:0000:0000:0000:0000:0001 drops its leading zeros to 2001:DB8:0:0:0:0:0:1, then the zero run becomes 2001:DB8::1. 2001:0DB8:0000:0000:00A0:0000:0000:0005 becomes 2001:DB8::A0:0:0:5. Do not spend a second :: on the zeros after A0.",
  shortenTrapTitle: "Trap",
  shortenTrap: "2001::DB8::1 is not a valid shortening. The :: appears twice. Shortening 00A0 to A is also wrong. Dropping only the leading zeros leaves A0.",
  typesTitle: "The first digits say the job",
  typesBody: "An IPv6 address tells you its job from the start. IPv6 has no broadcast. Multicast takes that job, and anycast sends one address to whichever copy is nearest.",
  typeHead: ["Type", "Prefix", "The IPv4 cousin", "The sentence to keep"],
  typeRows: [
    ["Global Unicast", "2000::/3 (2 or 3)", "Public IP", "It can leave for the world. 2001:DB8::/32 is the documentation and exam example."],
    ["Unique Local", "FC00::/7, in practice FD00::/8", "Private, RFC 1918", "Home and office. It does not walk onto the internet."],
    ["Link-Local", "FE80::/10", "APIPA 169.254", "This link only. IPv6 creates it on its own. It does not cross a router. It is a common next hop."],
    ["Multicast", "FF00::/8", "224–239", "A shout to one group. It replaces the broadcast."],
    ["Anycast", "No separate range", "—", "The same address on several hosts. The nearest one answers."],
    ["Loopback", "::1/128", "127.0.0.1", "Ping yourself. ping ::1."],
    ["Unspecified", "::/128", "0.0.0.0", "No address yet. The default route is ::/0."],
  ],
  multiTitle: "Four multicast addresses to memorize",
  multicast: [
    ["FF02::1", "Every node on this link. The job IPv4 broadcast used to do."],
    ["FF02::2", "Every router on this link. A PC asks here for the prefix."],
    ["FF02::5 / FF02::6", "All OSPFv3 routers, and the DR and BDR."],
    ["FF02::1:FFxx:xxxx", "Solicited-node. Append the last 24 bits of the address you are looking for, and only that neighbor hears it."],
  ],
  euiTitle: "EUI-64, 48 MAC bits into 64",
  euiBody: "The interface ID is 64 bits and a MAC is 48, so 16 bits are missing. Three steps fill them. Give the router only the first 64 bits and add eui-64, and IOS does this math.",
  euiAlt: "A figure of EUI-64 and SLAAC. A MAC is split in half, FF:FE is inserted, and the 7th bit flips. The PC sends an RS, and it joins the router's RA prefix to the interface ID to make a 128-bit address.",
  euiCaption: "A 64-bit EUI-64 interface ID plus a 64-bit prefix is the full address. No DHCP is required.",
  steps: [
    ["1. Split in half", "Split the 48-bit MAC into the first 24 bits and the last 24. AA:BB:CC | 11:22:33."],
    ["2. FF:FE in the middle", "Insert 16 bits between the halves. AA:BB:CC:FF:FE:11:22:33. That is 64 bits."],
    ["3. The 7th bit", "Flip bit 7, counting from the left, in the first octet. That bit sits inside the second hex digit."],
  ],
  pairTitle: "The 7th bit is the second digit's pair",
  pair: "0↔2, 1↔3, 4↔6, 5↔7, 8↔A, 9↔B, C↔E, D↔F. The second digit of AA is A, whose pair is 8, so AA becomes A8. The second digit of 00 is 0, whose pair is 2, so 00 becomes 02.",
  pairExample: "AA:BB:CC:11:22:33 becomes A8BB:CCFF:FE11:2233. 00:11:22:33:44:55 becomes 0211:22FF:FE33:4455. Joined to the prefix 2001:DB8:1234:ABCD, the address is 2001:DB8:1234:ABCD:A8BB:CCFF:FE11:2233.",
  ndpTitle: "NDP, finding a neighbor without ARP",
  ndpBody: "IPv6 has no ARP. ICMPv6 Neighbor Discovery does that work. SLAAC is joining the prefix from the router to the interface ID the host built. No DHCP.",
  ndp: [
    ["RS, Type 133", "The PC asks FF02::2. Are there any routers here, and what is our prefix?"],
    ["RA, Type 134", "The router answers. Our prefix is 2001:DB8:1::/64. The PC joins that to the EUI-64."],
    ["NS, Type 135 / NA, Type 136", "The IPv4 ARP request and reply. DAD, checking that the address is free, uses this pair too."],
  ],
  cliTitle: "Commands for today",
  cliBody: "Leave out ipv6 unicast-routing in global configuration and the router sends no RA and forwards no IPv6 packet. Putting an address on the interface and forgetting this line is the usual trap.",
  commands: ko.commands,
  cliCards: [
    ["ipv6 unicast-routing", "Global configuration. This line is what forwards packets and sends RAs."],
    ["ipv6 address …/64", "Type a global unicast by hand. The address and the prefix length go together."],
    ["eui-64", "Give only the first 64 bits. The last 64 are calculated from the MAC."],
    ["link-local", "Set an FE80:: address yourself. It works only on this link."],
    ["ipv6 enable", "Turn on a link-local with no global address. It does not turn on routing."],
    ["show ipv6 interface brief", "Link-local, global, and up/down on every interface."],
    ["show ipv6 neighbors", "The IPv6 show arp. A neighbor's IPv6 address and MAC sit together."],
    ["ping 2001:db8:1::2", "See whether IPv6 reaches that address."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Press a card to see the back. The twelve questions use only today's rules. After you choose, read why that answer is the one before you move on.",
};

export function day4Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
