import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 11일차",
  title: "대문 두 명, IP 자판기, 주소 통역사",
  lede: "어제까지는 길을 찾고 지도를 맞췄다. 오늘부터는 시험 비중 10%인 IP 서비스다. PC가 대문(기본 게이트웨이)을 잃지 않게 하고, 주소를 자동으로 받고, 사설 IP를 공인 IP로 바꿔 인터넷에 나간다.",
  mapAlt:
    "HSRP와 DHCP 그림. 라우터 두 대가 가상 IP 192.168.1.1과 가상 MAC 0000.0c07.acXX를 공유한다. Active Priority 110, Standby 100. DHCP는 DORA 네 단계이고, 다른 서브넷의 서버에는 ip helper-address로 릴레이한다.",
  mapCaption: "PC는 가상 IP만 게이트웨이로 안다. Active가 죽으면 Standby가 같은 IP·MAC으로 이어받는다. DHCP 서버가 다른 동네면 헬퍼가 필요하다.",
  natAlt:
    "NAT와 PAT 그림. Static은 1:1 고정, Dynamic은 공인 풀, PAT는 공인 IP 하나에 포트 번호로 여러 PC를 구분한다. Inside Local 192.168.1.10, Inside Global 203.0.113.1, Outside는 보통 8.8.8.8.",
  natCaption: "Inside = 우리 편, Outside = 바깥. Local = 안쪽 눈으로 본 주소, Global = 인터넷 눈으로 본 주소.",
  cards: [
    ["FHRP", "가짜 IP 하나, 가짜 MAC 하나. 대문이 죽어도 PC는 그대로."],
    ["DHCP", "DORA. 서버 UDP 67, 클라이언트 UDP 68."],
    ["NAT/PAT", "사설을 공인으로. 집은 PAT(포트로 구분)."],
  ],
  fhrpTitle: "FHRP, 비상구 문지기 두 명이 한 명인 척",
  fhrpBody:
    "PC가 다른 네트워크로 나가려면 기본 게이트웨이를 거쳐야 한다. 라우터가 한 대뿐이면 그 라우터가 죽는 순간 LAN 전체가 끊긴다. FHRP(First Hop Redundancy Protocol)는 라우터 두 대 이상이 가상 IP 하나와 가상 MAC 하나를 나눠 갖게 한다. PC는 가상 IP만 알고, Active가 죽으면 Standby가 같은 주소로 이어받는다.",
  fhrpHead: ["프로토콜", "표준", "역할", "기본 선점", "시험 수치"],
  fhrpRows: [
    ["HSRP", "시스코 전용", "Active / Standby", "꺼짐", "Priority 기본 100. Hello 3초, Hold 10초. UDP 1985."],
    ["VRRP", "국제 표준", "Master / Backup", "켜짐", "멀티캐스트 224.0.0.18. 가상 MAC 0000.5e00.01XX."],
    ["GLBP", "시스코 전용", "AVG / AVF", "꺼짐", "게이트웨이 부하 분산. AVF 최대 4대."],
  ],
  hsrpTitle: "HSRP 가상 MAC과 멀티캐스트",
  hsrpCards: [
    ["Priority", "기본 100. 숫자가 클수록 Active가 된다. 같으면 IP가 높은 쪽."],
    ["HSRP v1", "가상 MAC 0000.0c07.acXX. XX는 그룹 번호의 16진수. Hello는 224.0.0.2."],
    ["HSRP v2", "가상 MAC 0000.0c9f.fXXX. XXX는 그룹 번호. Hello는 224.0.0.102. 그룹을 더 많이 쓴다."],
    ["타이머", "Hello 3초, Hold 10초. Hold 안에 Hello가 없으면 Standby가 Active가 된다."],
  ],
  preemptTrap:
    "HSRP 선점(preempt)은 기본으로 꺼져 있다. Priority 110인 Active가 죽었다가 살아나도, standby <그룹> preempt가 없으면 Standby가 계속 Active로 남는다. VRRP는 선점이 기본으로 켜져 있다.",
  dhcpTitle: "DHCP, 켜자마자 주소를 뽑아 주는 자판기",
  dhcpBody:
    "PC 수백 대에 IP, 마스크, 게이트웨이, DNS를 손으로 넣을 수 없다. DHCP(Dynamic Host Configuration Protocol)가 주소를 빌려 준다. 서버는 UDP 67, 클라이언트는 UDP 68이다.",
  doraHead: ["단계", "누가", "하는 말", "전달"],
  doraRows: [
    ["D Discover", "PC", "IP 줄 DHCP 서버 누구 없어요?", "브로드캐스트 255.255.255.255. 출발지 0.0.0.0"],
    ["O Offer", "서버", "이 IP 써 볼래?", "제안. 아직 확정 아님"],
    ["R Request", "PC", "그 IP 주세요!", "브로드캐스트. 다른 서버도 듣게"],
    ["A Acknowledge", "서버", "임대 완료", "Lease. 예: 24시간"],
  ],
  relayTitle: "DHCP Relay, 브로드캐스트 택배",
  relayBody:
    "라우터는 기본적으로 브로드캐스트를 다른 서브넷으로 넘기지 않는다. DHCP 서버가 다른 네트워크에 있으면 Discover가 게이트웨이에서 멈춘다. PC 쪽 인터페이스에 ip helper-address <서버 IP>를 넣으면, 라우터가 브로드캐스트를 유니캐스트로 바꿔 서버까지 배달한다.",
  relayTrap: "헬퍼는 서버 쪽이 아니라 클라이언트가 붙은 인터페이스에 넣는다. 그 포트가 PC의 기본 게이트웨이다.",
  natTitle: "NAT와 PAT, 집 주소를 바깥 주소로",
  natBody:
    "192.168.x.x, 10.x.x.x, 172.16–31.x.x 같은 사설 IP는 인터넷에서 쓸 수 없다. 출구 라우터가 사설 IP를 공인 IP로 바꾸는 일이 NAT(Network Address Translation)다.",
  natHead: ["방식", "짝", "쓰는 곳", "다 떨어지면"],
  natRows: [
    ["Static NAT", "사설 1 ↔ 공인 1, 고정", "밖에서 들어와야 하는 사내 서버", "해당 없음"],
    ["Dynamic NAT", "사설 여러 대 ↔ 공인 풀", "풀에서 선착순으로 빌림", "다음 사람은 대기"],
    ["PAT / Overload", "사설 여러 대 ↔ 공인 1개", "집·회사 기본", "포트 번호로 구분. 한 IP에 수만 연결"],
  ],
  addrTitle: "NAT 주소 네 이름",
  addrBody: "같은 주소를 누구 편인지(Inside/Outside)와 누구 눈으로 보는지(Local/Global)로 나눈다.",
  addrCards: [
    ["Inside Local", "우리 LAN PC의 진짜 사설 IP. 예: 192.168.1.10"],
    ["Inside Global", "그 PC가 인터넷에 나갈 때 쓰는 공인 IP. 예: 203.0.113.1"],
    ["Outside Local", "우리 안에서 본 외부 서버 주소. 보통 Outside Global과 같다. 예: 8.8.8.8"],
    ["Outside Global", "인터넷에 있는 외부 서버의 진짜 공인 IP. 예: 8.8.8.8"],
  ],
  trapTitle: "함정",
  trap: "HSRP preempt는 기본 꺼짐. helper-address는 클라이언트 포트. NAT는 ip nat inside와 ip nat outside를 둘 다 찍어야 한다. PAT는 overload 키워드. Inside Local은 사설, Inside Global은 그 PC의 공인이다.",
  cliTitle: "오늘의 HSRP · DHCP · NAT 명령",
  cliBody: "Lab은 PAT의 inside/outside와 overload, DHCP의 excluded·pool·helper가 자주 나온다. 손은 /lab에서 친다.",
  commands: `R1(config)# interface g0/0
R1(config-if)# standby version 2
R1(config-if)# standby 10 ip 192.168.1.1
R1(config-if)# standby 10 priority 110
R1(config-if)# standby 10 preempt
R1# show standby brief

R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10
R1(config)# ip dhcp pool OFFICE_LAN
R1(dhcp-config)# network 192.168.1.0 255.255.255.0
R1(dhcp-config)# default-router 192.168.1.1
R1(dhcp-config)# dns-server 8.8.8.8
R1(config)# interface g0/0
R1(config-if)# ip helper-address 10.1.1.100
R1(config)# interface g0/1
R1(config-if)# ip address dhcp
R1# show ip dhcp binding
R1# show ip dhcp pool

R1(config)# interface g0/0
R1(config-if)# ip nat inside
R1(config)# interface g0/1
R1(config-if)# ip nat outside
R1(config)# ip nat inside source static 192.168.1.50 203.0.113.50
R1(config)# access-list 1 permit 192.168.1.0 0.0.0.255
R1(config)# ip nat inside source list 1 interface g0/1 overload
R1# show ip nat translations
R1# show ip nat statistics
R1# clear ip nat translation *`,
  cliCards: [
    ["standby 10 ip", "그룹 10의 가상 게이트웨이. PC는 이 주소를 기본 게이트웨이로 쓴다."],
    ["standby 10 preempt", "복구된 높은 Priority가 Active를 되찾는다. 없으면 안 돌아온다."],
    ["excluded-address", "풀보다 먼저. 게이트웨이·서버처럼 나눠 주면 안 되는 주소를 뺀다."],
    ["ip helper-address", "클라이언트 인터페이스. 브로드캐스트 Discover를 서버로 유니캐스트한다."],
    ["ip nat inside / outside", "방향을 안 찍으면 변환이 시작되지 않는다."],
    ["overload", "PAT. ACL에 걸린 사설 대역이 바깥 인터페이스 공인 IP 하나를 나눠 쓴다."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드와 열두 문제는 오늘 HSRP 선점, DHCP DORA·헬퍼, NAT 네 주소, PAT overload만 쓴다.",
  reviewTitle: "모의 오답 복습",
  reviewBody:
    "지금까지 모의에서 틀린 자리를 열 줄로 모았다. 아래 영문 다섯 문항은 그 줄에서 바로 나온다. 화면에서만 풀고, 인쇄물에는 넣지 않는다.",
  reviewPrintNote: "이 절은 화면 공부용이다. 인쇄하면 빠진다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 11",
  title: "Two doormen, an IP vending machine, and an address translator",
  lede: "Until yesterday the job was finding roads and matching maps. Today starts IP Services, 10% of the exam. Keep the default gateway alive, hand out addresses automatically, and translate private IPs to public IPs.",
  mapAlt:
    "HSRP and DHCP figure. Two routers share virtual IP 192.168.1.1 and virtual MAC 0000.0c07.acXX. Active priority 110, standby 100. DHCP uses the four DORA steps, and a server on another subnet needs ip helper-address.",
  mapCaption: "PCs know only the virtual IP as the gateway. If Active dies, Standby keeps the same IP and MAC. A DHCP server on another network needs a helper.",
  natAlt:
    "NAT and PAT figure. Static is a permanent 1-to-1, Dynamic borrows from a public pool, and PAT shares one public IP by port number. Inside Local 192.168.1.10, Inside Global 203.0.113.1, Outside is usually 8.8.8.8.",
  natCaption: "Inside means our side, Outside means the far side. Local is the address as seen inside; Global is the address as seen on the internet.",
  cards: [
    ["FHRP", "One fake IP, one fake MAC. The gateway can die and PCs keep working."],
    ["DHCP", "DORA. Server UDP 67, client UDP 68."],
    ["NAT/PAT", "Private to public. Homes use PAT and tell flows apart by port."],
  ],
  fhrpTitle: "FHRP — two emergency doormen acting as one",
  fhrpBody:
    "A PC must use its default gateway to leave the LAN. If that router is the only one, the whole LAN dies with it. FHRP (First Hop Redundancy Protocol) lets two or more routers share one virtual IP and one virtual MAC. PCs know only the virtual IP. When Active dies, Standby takes the same addresses.",
  fhrpHead: ["Protocol", "Standard", "Roles", "Default preempt", "Exam numbers"],
  fhrpRows: [
    ["HSRP", "Cisco only", "Active / Standby", "Off", "Default priority 100. Hello 3s, Hold 10s. UDP 1985."],
    ["VRRP", "Open standard", "Master / Backup", "On", "Multicast 224.0.0.18. Virtual MAC 0000.5e00.01XX."],
    ["GLBP", "Cisco only", "AVG / AVF", "Off", "Gateway load balancing. Up to 4 AVFs."],
  ],
  hsrpTitle: "HSRP virtual MAC and multicast",
  hsrpCards: [
    ["Priority", "Default 100. The higher number becomes Active. A tie uses the higher IP."],
    ["HSRP v1", "Virtual MAC 0000.0c07.acXX. XX is the group in hex. Hellos go to 224.0.0.2."],
    ["HSRP v2", "Virtual MAC 0000.0c9f.fXXX. XXX is the group. Hellos go to 224.0.0.102. More groups."],
    ["Timers", "Hello 3 seconds, Hold 10 seconds. Miss Hellos through Hold and Standby becomes Active."],
  ],
  preemptTrap:
    "HSRP preemption is off by default. If the Active router with priority 110 dies and later returns, Standby keeps the Active seat unless standby <group> preempt is set. VRRP preemption is on by default.",
  dhcpTitle: "DHCP — the vending machine that lends an address at boot",
  dhcpBody:
    "Nobody types IP, mask, gateway, and DNS onto hundreds of PCs. DHCP (Dynamic Host Configuration Protocol) lends the address. The server uses UDP 67 and the client uses UDP 68.",
  doraHead: ["Step", "Who", "What it says", "How it travels"],
  doraRows: [
    ["D Discover", "PC", "Any DHCP server out there?", "Broadcast 255.255.255.255. Source 0.0.0.0"],
    ["O Offer", "Server", "Want this IP?", "An offer, not a lease yet"],
    ["R Request", "PC", "Please give me that IP", "Broadcast, so other servers hear"],
    ["A Acknowledge", "Server", "Lease granted", "Lease, for example 24 hours"],
  ],
  relayTitle: "DHCP relay — the broadcast courier",
  relayBody:
    "A router does not forward a broadcast into another subnet. If the DHCP server lives on another network, Discover stops at the gateway. Put ip helper-address <server IP> on the PC-facing interface and the router turns the broadcast into a unicast to that server.",
  relayTrap: "The helper belongs on the client interface, not the server side. That port is the PC default gateway.",
  natTitle: "NAT and PAT — turn the house address into the street address",
  natBody:
    "Private IPs such as 192.168.x.x, 10.x.x.x, and 172.16–31.x.x cannot travel the internet. NAT (Network Address Translation) is the exit router rewriting a private IP as a public IP.",
  natHead: ["Type", "Pairing", "Used for", "When it runs out"],
  natRows: [
    ["Static NAT", "One private ↔ one public, permanent", "An inside server that outsiders must reach", "Does not run out"],
    ["Dynamic NAT", "Many private ↔ a public pool", "First come, first served from the pool", "The next host waits"],
    ["PAT / Overload", "Many private ↔ one public", "Home and office default", "Ports tell flows apart. Tens of thousands per IP"],
  ],
  addrTitle: "The four NAT address names",
  addrBody: "The same packet is named by whose side it is on (Inside/Outside) and whose eyes see it (Local/Global).",
  addrCards: [
    ["Inside Local", "The real private IP of our LAN PC. Example: 192.168.1.10"],
    ["Inside Global", "The public IP that PC uses on the internet. Example: 203.0.113.1"],
    ["Outside Local", "The outside server as seen from inside. Usually the same as Outside Global. Example: 8.8.8.8"],
    ["Outside Global", "The outside server's real public IP. Example: 8.8.8.8"],
  ],
  trapTitle: "Trap",
  trap: "HSRP preempt is off by default. helper-address goes on the client port. NAT needs both ip nat inside and ip nat outside. PAT needs the overload keyword. Inside Local is private; Inside Global is that PC's public address.",
  cliTitle: "HSRP, DHCP, and NAT commands for today",
  cliBody: "Labs often ask for PAT inside/outside plus overload, and DHCP excluded, pool, and helper. Type them in /lab.",
  commands: ko.commands,
  cliCards: [
    ["standby 10 ip", "Virtual gateway for group 10. PCs use this as the default gateway."],
    ["standby 10 preempt", "A recovered higher priority takes Active back. Without it, the seat stays."],
    ["excluded-address", "Before the pool. Keep gateway and server addresses out of the hand-out."],
    ["ip helper-address", "On the client interface. Turns broadcast Discover into unicast toward the server."],
    ["ip nat inside / outside", "Without both directions, translation never starts."],
    ["overload", "PAT. The ACL's private subnet shares the outside interface public IP."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Cards and twelve questions use only today's HSRP preempt, DHCP DORA and helper, four NAT names, and PAT overload.",
  reviewTitle: "Mock-exam miss review",
  reviewBody:
    "Ten lines collect the misses from mock exams so far. The five English items below come straight from those lines. Solve them on screen; they stay off the printout.",
  reviewPrintNote: "This section is for screen study. Printing leaves it out.",
};

export function day11Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
