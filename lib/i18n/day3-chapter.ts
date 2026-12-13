import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 3일차",
  title: "주소, 피자, 그리고 IP 명령",
  lede: "MAC은 바뀌지 않는 이름표였다. 오늘은 이사하면 바뀌는 우편 주소, IPv4를 자른다. 아파트 이름과 호수, 집 안에서만 쓰는 사설 주소, 피자 한 판을 인원수에 맞게 나누는 서브네팅, 그리고 라우터 포트에 그 주소를 넣고 켜는 명령이다.",
  apartmentAlt: "IPv4를 아파트로 그린 그림. 192.168.1은 단지 이름이고 .25는 호수다. 사설 범위 10, 172.16, 192.168과 루프백 127.0.0.1, APIPA 169.254.0.0/16이 함께 있다.",
  apartmentCaption: "앞부분은 단지 이름, 뒷부분은 호수다. 사설 주소는 단지 안에서만 쓰고, 인터넷으로 나가려면 공유기를 거친다.",
  cards: [
    ["IPv4", "32비트, 8비트 옥텟 네 칸. 한 칸은 0부터 255."],
    ["사설", "10.0.0.0/8, 172.16.0.0~172.31.255.255, 192.168.0.0/16."],
    ["피자", "첫 주소는 단지 이름, 마지막은 확성기. 가운데만 PC에 준다."],
  ],
  ipv4Title: "IPv4, 단지 이름과 호수",
  ipv4Body: "IPv4는 32비트다. 8비트씩 네 덩어리로 나누고 점(.)으로 잇는다. 192.168.1.25처럼 쓴다. 각 칸은 옥텟이고 0부터 255까지다. 앞부분은 같은 동네가 공유하는 네트워크 ID, 뒷부분은 그 동네에서 겹치면 안 되는 호스트 ID다.",
  magicTitle: "8개의 마법 숫자",
  magic: "128, 64, 32, 16, 8, 4, 2, 1. 왼쪽에서 오른쪽으로 갈 때마다 정확히 절반이다. 여덟 개를 더하면 255다. 한 옥텟을 이진수로 바꿀 때 이 칸을 켠다.",
  bits: "128 | 64 | 32 | 16 | 8 | 4 | 2 | 1",
  privateTitle: "사설, 공인, 그리고 특수 주소",
  privateBody: "전 세계 주소가 모자라서, 집과 학교 안에서는 겹쳐도 되는 사설 주소를 따로 정했다. 공인 주소는 도로명처럼 세상에 하나다. 사설 주소는 안방과 거실이라 인터넷으로 바로 나가지 못하고 공유기, NAT를 거친다.",
  classHead: ["클래스", "첫 옥텟", "기본 마스크", "사설로 외울 범위"],
  classRows: [
    ["A", "1 ~ 126", "/8  255.0.0.0", "10.0.0.0 ~ 10.255.255.255"],
    ["B", "128 ~ 191", "/16  255.255.0.0", "172.16.0.0 ~ 172.31.255.255"],
    ["C", "192 ~ 223", "/24  255.255.255.0", "192.168.0.0 ~ 192.168.255.255"],
    ["D", "224 ~ 239", "멀티캐스트", "224.0.0.5는 OSPF 예"],
    ["E", "240 ~ 255", "실험용", "일반 호스트에 주지 않는다"],
  ],
  trapTitle: "함정",
  trap: "172.15.10.1과 172.32.0.1은 사설이 아니다. Class B 사설은 172.16부터 172.31까지만이다. Class A에서 127은 빠져 있다. 그 칸은 루프백이다.",
  specialTitle: "시험에 나오는 특수 주소 네 가지",
  specials: [
    ["127.0.0.1", "루프백. 거울을 보고 혼자 말한다. ping 127.0.0.1로 내 컴퓨터의 TCP/IP를 시험한다."],
    ["169.254.0.0/16", "APIPA. DHCP가 주소를 못 주면 PC가 임시로 만든다. 이 주소가 보이면 DHCP 장애다."],
    ["0.0.0.0/0", "기본 경로. 어디로 가야 할지 모르는 주소는 모두 여기로 보낸다."],
    ["255.255.255.255", "제한 브로드캐스트. 우리 동네 모두에게 외친다. 라우터를 넘지 못한다."],
  ],
  pizzaTitle: "서브네팅, 피자를 인원수대로 자르기",
  pizzaBody: "큰 주소 덩어리를 부서 인원에 맞게 작은 조각으로 나눈다. 어떤 크기로 잘라도 맨 앞과 맨 뒤는 PC에 주지 않는다. 앞은 네트워크 ID, 피자 박스의 이름표다. 뒤는 브로드캐스트, 그 조각 안의 확성기다. 가운데만 가용 호스트다.",
  pizzaAlt: "서브네팅을 피자 자르기로 그린 그림. /24는 통째, /25는 반, /26은 네 조각, /30은 라우터 둘을 잇는 작은 조각이다. 첫 주소는 예약, 가운데는 사용, 마지막은 브로드캐스트다.",
  pizzaCaption: "조각이 작아질수록 호스트가 줄고 조각 수는 늘어난다. /30은 라우터와 라우터를 잇는 2개짜리 조각이다.",
  hostRule: "가용 호스트 수 = 2^h − 2. h는 호스트 비트고 32에서 CIDR을 뺀 값이다. 블록 크기는 256에서 마지막 옥텟의 마스크 숫자를 뺀 값이고, 네트워크 ID는 0부터 그 간격으로 뛴다.",
  cidrHead: ["CIDR", "마스크", "블록", "가용 호스트", "어디에 쓰나"],
  cidrRows: [
    ["/24", "255.255.255.0", "256", "254", "기본 사무실 한 층"],
    ["/25", "255.255.255.128", "128", "126", "/24를 반으로"],
    ["/26", "255.255.255.192", "64", "62", "네 조각. .0 .64 .128 .192"],
    ["/27", "255.255.255.224", "32", "30", "30명 이하"],
    ["/28", "255.255.255.240", "16", "14", "14명 이하"],
    ["/29", "255.255.255.248", "8", "6", "서버 몇 대"],
    ["/30", "255.255.255.252", "4", "2", "라우터와 라우터"],
  ],
  exampleTitle: "10초 연습, 192.168.10.75/26",
  example: "/26의 블록은 64다. 0, 64, 128, 192. 75는 64와 128 사이다. 네트워크 ID는 192.168.10.64, 브로드캐스트는 192.168.10.127, 가용 범위는 192.168.10.65부터 192.168.10.126까지 62개다.",
  vlsmTitle: "VLSM은 큰 조각부터",
  vlsm: "영업 50명, 개발 20명, 라우터 연결 2개라면 인원이 많은 부서부터 자른다. 영업은 /26으로 0~63, 개발은 /27로 64~95, 라우터 링크는 /30으로 96~99. 작은 조각을 먼저 주면 주소가 겹친다.",
  cliTitle: "오늘 칠 명령",
  cliBody: "시스코 라우터의 물리 포트는 처음에 administratively down이다. IP를 넣은 뒤 no shutdown을 쳐야 켜진다. 루프백은 /32를 주면 스스로 올라온다. 스위치가 다른 네트워크와 말하려면 SVI 주소와 ip default-gateway가 둘 다 있어야 한다.",
  commands: `R1(config)# interface g0/0
R1(config-if)# description Link_to_LAN_Switch
R1(config-if)# ip address 192.168.10.1 255.255.255.192
R1(config-if)# no shutdown

R1(config)# interface loopback 0
R1(config-if)# ip address 1.1.1.1 255.255.255.255

SW1(config)# interface vlan 1
SW1(config-if)# ip address 192.168.10.2 255.255.255.192
SW1(config-if)# no shutdown
SW1(config)# ip default-gateway 192.168.10.1

R1# show ip interface brief
R1# show ip route connected
R1# ping 192.168.10.2
R1# traceroute 8.8.8.8`,
  cliCards: [
    ["ip address", "인터페이스에 주소와 마스크를 같이 넣는다. 192.168.10.1 255.255.255.192는 /26이다."],
    ["no shutdown", "물리 포트를 연다. 이 줄이 없으면 통신이 안 된다."],
    ["interface loopback 0", "꺼지지 않는 시험용 주소. /32 호스트 마스크를 주면 자동으로 up이다."],
    ["interface vlan 1", "L2 스위치의 관리 주소, SVI다. 여기도 no shutdown이 필요하다."],
    ["ip default-gateway", "스위치가 다른 네트워크로 나갈 출구다. 라우터의 그 쪽 주소."],
    ["show ip interface brief", "모든 포트의 IP와 Status/Protocol을 본다. 목표은 up/up이다."],
    ["show ip route connected", "직접 붙은 서브넷은 C, 그 인터페이스의 /32는 L이다."],
    ["ping / traceroute", "ping의 ! 는 성공, . 는 타임아웃, U는 목적지 도달 불가다. traceroute는 거쳐 가는 라우터를 보여 준다."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드를 누르면 뒷면이 나온다. 열두 문제는 오늘 범위와 블록 크기만으로 풀린다. 고른 뒤에는 왜 그 답이 되는지 먼저 읽고 넘어간다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 3",
  title: "Addresses, pizza, and the IP commands",
  lede: "A MAC was the name tag that does not change. Today we cut the postal address that changes when you move, IPv4. The apartment name and the room number, the private addresses that stay inside the building, subnetting that slices one pizza to the headcount, and the commands that put that address on a router port and turn it on.",
  apartmentAlt: "IPv4 drawn as an apartment. 192.168.1 is the complex name and .25 is the room. The private ranges 10, 172.16, and 192.168 sit with loopback 127.0.0.1 and APIPA 169.254.0.0/16.",
  apartmentCaption: "The front is the complex name and the back is the room. A private address stays inside the building and needs the router, NAT, to reach the internet.",
  cards: [
    ["IPv4", "32 bits, four 8-bit octets. One octet is 0 through 255."],
    ["Private", "10.0.0.0/8, 172.16.0.0–172.31.255.255, and 192.168.0.0/16."],
    ["Pizza", "The first address is the name tag, the last is the megaphone. Only the middle goes to a PC."],
  ],
  ipv4Title: "IPv4, the complex name and the room",
  ipv4Body: "IPv4 is 32 bits. Split it into four 8-bit pieces and join them with dots. You write it like 192.168.1.25. Each piece is an octet, 0 through 255. The front is the network ID the neighborhood shares. The back is the host ID that must not collide inside that neighborhood.",
  magicTitle: "The eight magic numbers",
  magic: "128, 64, 32, 16, 8, 4, 2, 1. Each step to the right is exactly half. All eight add up to 255. Turn these places on when you write one octet in binary.",
  bits: "128 | 64 | 32 | 16 | 8 | 4 | 2 | 1",
  privateTitle: "Private, public, and the special addresses",
  privateBody: "There were not enough addresses for every computer in the world, so homes and schools reuse private addresses. A public address is a street address, one in the world. A private address is a room inside the building. It cannot walk onto the internet by itself. It goes through the router, NAT.",
  classHead: ["Class", "First octet", "Default mask", "The private range to memorize"],
  classRows: [
    ["A", "1 – 126", "/8  255.0.0.0", "10.0.0.0 – 10.255.255.255"],
    ["B", "128 – 191", "/16  255.255.0.0", "172.16.0.0 – 172.31.255.255"],
    ["C", "192 – 223", "/24  255.255.255.0", "192.168.0.0 – 192.168.255.255"],
    ["D", "224 – 239", "Multicast", "224.0.0.5 is the OSPF example"],
    ["E", "240 – 255", "Experimental", "Do not give it to an ordinary host"],
  ],
  trapTitle: "Trap",
  trap: "172.15.10.1 and 172.32.0.1 are not private. Class B private is only 172.16 through 172.31. Class A skips 127. That slot is the loopback.",
  specialTitle: "Four special addresses the exam keeps",
  specials: [
    ["127.0.0.1", "Loopback. Talking to yourself in the mirror. ping 127.0.0.1 tests TCP/IP on this computer."],
    ["169.254.0.0/16", "APIPA. If DHCP cannot hand out an address, the PC makes a temporary one. Seeing it means DHCP failed."],
    ["0.0.0.0/0", "The default route. Every address you do not know a path for goes here."],
    ["255.255.255.255", "Limited broadcast. A shout to everyone in this neighborhood. It does not cross a router."],
  ],
  pizzaTitle: "Subnetting, slicing the pizza to the headcount",
  pizzaBody: "Take one big block of addresses and cut it into pieces that fit each department. Whatever size you cut, the first and last addresses do not go to a PC. The first is the network ID, the name on the pizza box. The last is the broadcast, the megaphone for that slice. Only the middle addresses are usable hosts.",
  pizzaAlt: "Subnetting drawn as slicing a pizza. /24 is the whole pie, /25 is half, /26 is four quarters, and /30 is the tiny piece between two routers. The first address is reserved, the middle is usable, and the last is the broadcast.",
  pizzaCaption: "A smaller slice means fewer hosts and more slices. /30 is the two-host piece that joins one router to another.",
  hostRule: "Usable hosts = 2^h − 2. h is the host bits, 32 minus the CIDR. The block size is 256 minus the mask's last octet, and network IDs start at 0 and jump by that block.",
  cidrHead: ["CIDR", "Mask", "Block", "Usable hosts", "Where it shows up"],
  cidrRows: [
    ["/24", "255.255.255.0", "256", "254", "One ordinary floor"],
    ["/25", "255.255.255.128", "128", "126", "Half of a /24"],
    ["/26", "255.255.255.192", "64", "62", "Four slices: .0 .64 .128 .192"],
    ["/27", "255.255.255.224", "32", "30", "30 people or fewer"],
    ["/28", "255.255.255.240", "16", "14", "14 people or fewer"],
    ["/29", "255.255.255.248", "8", "6", "A few servers"],
    ["/30", "255.255.255.252", "4", "2", "Router to router"],
  ],
  exampleTitle: "Ten-second drill, 192.168.10.75/26",
  example: "A /26 block is 64. The jumps are 0, 64, 128, 192. 75 sits between 64 and 128. The network ID is 192.168.10.64, the broadcast is 192.168.10.127, and the usable range is 192.168.10.65 through 192.168.10.126, 62 hosts.",
  vlsmTitle: "VLSM starts with the biggest slice",
  vlsm: "Sales needs 50, development needs 20, and a router link needs 2. Cut the largest group first. Sales gets a /26, 0–63. Development gets a /27, 64–95. The router link gets a /30, 96–99. A small slice first makes the addresses overlap.",
  cliTitle: "Commands for today",
  cliBody: "A Cisco router's physical ports start administratively down. After the IP address you still type no shutdown. A loopback with a /32 comes up by itself. A switch that must speak to another network needs both an SVI address and ip default-gateway.",
  commands: ko.commands,
  cliCards: [
    ["ip address", "Put the address and the mask on the interface together. 192.168.10.1 255.255.255.192 is a /26."],
    ["no shutdown", "Opens a physical port. Without this line there is no traffic."],
    ["interface loopback 0", "An address that does not go down. A /32 host mask brings it up on its own."],
    ["interface vlan 1", "The Layer 2 switch management address, the SVI. It also needs no shutdown."],
    ["ip default-gateway", "The switch's exit toward other networks. That is the router's address on this side."],
    ["show ip interface brief", "Every port's IP and Status/Protocol. The goal is up/up."],
    ["show ip route connected", "A directly connected subnet is C. That interface's /32 is L."],
    ["ping / traceroute", "In ping, ! is success, . is a timeout, and U is unreachable. traceroute shows the routers along the way."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Press a card to see the back. The twelve questions use only today's ranges and block sizes. After you choose, read why that answer is the one before you move on.",
};

export function day3Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
