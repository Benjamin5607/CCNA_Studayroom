import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 5일차",
  title: "교실 나누고, 고속도로로 잇고, 다른 반끼리 말 걸기",
  lede: "오늘은 시험 비중 20%의 네트워크 액세스다. 스위치 한 대에 투명 유리벽을 세워 VLAN을 만들고, Access와 802.1Q 트렁크·Native VLAN으로 선을 나누며, 서로 다른 VLAN을 RoAS와 SVI로 잇는다. Lab에 자주 나오는 명령까지 한자리에 둔다.",
  trunkAlt: "VLAN과 트렁크를 교실과 고속도로로 그린 그림. 파란 반 VLAN 10과 빨간 반 VLAN 20은 Access에서 꼬리표 없이 나오고, 트렁크 고속도로에서는 TAG 10·TAG 20이 붙는다. Native VLAN은 꼬리표 없이 VLAN 1로 지나간다.",
  trunkCaption: "Access는 한 반만. Trunk는 한 선에 여러 반. Native만 꼬리표 없이 간다.",
  cards: [
    ["VLAN", "같은 스위치에 꽂혀도 논리적으로 다른 교실. 브로드캐스트가 벽을 넘지 못한다."],
    ["포트", "Access는 꼬리표 없음, Trunk는 802.1Q 4바이트. Native는 특별 반."],
    ["잇기", "다른 VLAN끼리 말하려면 L3가 필요하다. RoAS 또는 SVI."],
  ],
  vlanTitle: "VLAN, 큰 강당에 투명 유리벽",
  vlanBody: "스위치에 PC 20대가 꽂혀 있으면 원래는 브로드캐스트 도메인 하나다. 누군가 확성기를 켜면 20대가 다 듣는다. VLAN은 보이지 않는 유리벽을 세워, 물리적으로는 같은 스위치인데 논리적으로는 다른 교실로 나눈다.",
  vlanEffects: [
    ["브로드캐스트 분리", "파란 반(VLAN 10)에서 외쳐도 빨간 반(VLAN 20)에는 들리지 않는다."],
    ["보안과 비용", "부서마다 스위치를 새로 사지 않고도 영업팀과 개발팀을 가른다."],
  ],
  rangeTitle: "VLAN 번호와 저장 위치",
  rangeBody: "VLAN 번호는 12비트라 0부터 4095까지, 4096칸이다. 0과 4095는 예약이라 쓰지 않는다.",
  rangeRows: [
    ["Normal 1~1005", "vlan.dat(Flash)에 저장. erase startup-config만으로는 안 지워진다."],
    ["VLAN 1", "기본값. 모든 포트가 처음에 여기다. 삭제·이름 변경 불가."],
    ["1002~1005", "FDDI·Token Ring 예약. 삭제 불가."],
    ["Extended 1006~4094", "대규모용. running-config에 저장."],
  ],
  vlanTrapTitle: "함정",
  vlanTrap: "VLAN을 지우려면 delete flash:vlan.dat까지 해야 한다. erase startup-config만 치면 Normal Range VLAN은 남는다.",
  portsTitle: "Access, Trunk, Native VLAN",
  portsBody: "스위치 구멍은 역할이 둘로 갈린다. PC가 꽂히는 Access와, 스위치끼리 여러 VLAN을 한 선으로 실어 나르는 Trunk다.",
  accessTitle: "Access, 한 반만 들어가는 문",
  access: "PC·프린터·서버가 꽂힌다. Data VLAN 하나만 받고, 프레임에 꼬리표를 붙이지 않는다. 예외로 IP 전화기 뒤에 PC를 이을 때는 Data VLAN과 Voice VLAN을 같이 줄 수 있다.",
  trunkTitle: "Trunk, 색깔 꼬리표 고속도로",
  trunk: "스위치와 스위치 사이, 또는 스위치와 라우터 사이에 케이블 한 줄로 VLAN 10과 20을 함께 보낸다. 802.1Q는 Source MAC 바로 뒤에 4바이트 꼬리표를 붙여 섞이지 않게 한다. 최대 프레임은 1518에서 1522로 늘어난다. 시스코 전용 ISL은 시험의 본선이 아니고, IEEE 802.1Q가 핵심이다.",
  nativeTitle: "Native VLAN, 꼬리표 없이 가는 반",
  native: "트렁크에서 유일하게 Untagged로 지나가는 VLAN이다. 기본값은 VLAN 1이다. 보안상 VLAN 99처럼 쓰지 않는 번호로 바꾸는 것이 모범이다. 양쪽 스위치의 Native가 다르면 CDP 경고가 뜨고, 데이터가 잘못된 반으로 샐 수 있다. 이것을 Native VLAN Mismatch라 한다.",
  dtpTitle: "DTP 조합, 시험 단골",
  dtpBody: "시스코 스위치는 Dynamic Trunking Protocol로 트렁크를 자동 협상할 수 있다. 보안상 모드를 수동으로 고정한 뒤 switchport nonegotiate로 DTP를 끄는 것이 원칙이다.",
  dtpRows: [
    ["trunk + trunk/desirable/auto", "Trunk. access와 만나면 통신이 깨진다."],
    ["dynamic desirable + dynamic auto", "Trunk"],
    ["dynamic auto + dynamic auto", "Access. 둘 다 기다리기만 해서 트렁크가 안 된다."],
  ],
  routeTitle: "Inter-VLAN, 파란 반과 빨간 반이 말하는 법",
  routeBody: "VLAN을 나누면 192.168.10.0/24와 192.168.20.0/24처럼 다른 네트워크가 된다. L2 스위치만으로는 절대 넘지 못한다. L3 장비, 라우터나 L3 스위치가 필요하다.",
  interAlt: "Inter-VLAN 라우팅 두 방식을 그린 그림. 왼쪽은 Router-on-a-Stick으로 트렁크 한 줄(The Stick)이 라우터 서브인터페이스 g0/0.10·g0/0.20으로 올라갔다 내려온다. 오른쪽은 L3 스위치 SVI로 ip routing을 켠 뒤 interface vlan 10·20이 스위치 안에서 라우팅한다.",
  interCaption: "RoAS는 선 한 줄의 병목. SVI는 스위치 안 하드웨어 라우팅과 ip routing.",
  routeRows: [
    ["Router-on-a-Stick", "스위치와 라우터를 트렁크 한 줄로 잇고, 라우터 포트 하나를 g0/0.10·g0/0.20처럼 가상으로 가른다. 싸다. 모든 반의 트래픽이 그 선으로 올라갔다 내려와 병목이 난다. 부모 포트 g0/0에 no shutdown이 필수다."],
    ["L3 Switch (SVI)", "외부 라우터 없이 interface vlan 10처럼 가상 문을 만들고 하드웨어로 라우팅한다. 빠르고 기업 표준이다. 전역에서 ip routing을 켜야 동작한다."],
  ],
  cliTitle: "오늘의 명령",
  cliBody: "Lab 시뮬레이션에 가장 자주 나온다. VLAN을 만들고, Access·Voice·Trunk를 고정하며, RoAS와 SVI로 반을 잇고, show로 확인한다.",
  commands: `SW1(config)# vlan 10
SW1(config-vlan)# name SALES
SW1(config-vlan)# vlan 20
SW1(config-vlan)# name IT
SW1(config-vlan)# exit

SW1(config)# interface g0/1
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10
SW1(config-if)# switchport voice vlan 100

SW1(config)# interface g0/24
SW1(config-if)# switchport trunk encapsulation dot1q
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk native vlan 99
SW1(config-if)# switchport trunk allowed vlan 10,20,99
SW1(config-if)# switchport nonegotiate

R1(config)# interface g0/0
R1(config-if)# no shutdown
R1(config-if)# exit
R1(config)# interface g0/0.10
R1(config-subif)# encapsulation dot1q 10
R1(config-subif)# ip address 192.168.10.1 255.255.255.0
R1(config)# interface g0/0.20
R1(config-subif)# encapsulation dot1q 20
R1(config-subif)# ip address 192.168.20.1 255.255.255.0

MLS(config)# ip routing
MLS(config)# interface vlan 10
MLS(config-if)# ip address 192.168.10.1 255.255.255.0
MLS(config-if)# no shutdown
MLS(config)# interface vlan 20
MLS(config-if)# ip address 192.168.20.1 255.255.255.0
MLS(config-if)# no shutdown

SW1# show vlan brief
SW1# show interfaces trunk
SW1# show interfaces g0/1 switchport`,
  cliCards: [
    ["vlan 10 / name", "VLAN을 만들고 이름을 붙인다. Normal은 vlan.dat에 남는다."],
    ["mode access + access vlan", "한 포트에 Data VLAN 하나만. 꼬리표는 없다."],
    ["voice vlan", "IP 전화기용 Tagged VLAN. Access 포트에 Data와 같이 둔다."],
    ["mode trunk + native", "트렁크를 수동으로 고정하고 Native를 양쪽에 맞춘다."],
    ["nonegotiate", "DTP를 끈다. 자동 협상 함정을 막는다."],
    ["encapsulation dot1q", "RoAS 서브인터페이스에서 IP보다 먼저 넣는다."],
    ["ip routing", "L3 스위치 SVI가 라우팅하려면 전역에서 켠다."],
    ["show vlan brief / trunk", "Access 포트는 brief, Trunk와 Native는 trunk로 본다."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드를 누르면 뒷면이 나온다. 열두 문제는 오늘 VLAN·트렁크·Inter-VLAN만 쓴다. 고른 다음, 왜 그 답이 맞는지 읽고 넘어간다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 5",
  title: "Split the rooms, share one highway, then let the rooms talk",
  lede: "Today is Network Access, about 20% of the exam. Build VLANs as glass walls inside one switch, separate Access from 802.1Q trunks and the Native VLAN, and join different VLANs with RoAS or an SVI. The Lab commands sit in one place.",
  trunkAlt: "A figure of VLANs and trunks as classrooms and a highway. Blue VLAN 10 and red VLAN 20 leave Access with no tag. On the trunk highway they ride with TAG 10 and TAG 20. The Native VLAN crosses untagged as VLAN 1.",
  trunkCaption: "Access is one room. A trunk is one cable for many rooms. Only Native rides without a tag.",
  cards: [
    ["VLAN", "Same switch, different logical classrooms. A broadcast does not cross the wall."],
    ["Ports", "Access has no tag. A trunk carries an 802.1Q 4-byte tag. Native is the special room."],
    ["Joining", "Different VLANs need Layer 3. RoAS or an SVI."],
  ],
  vlanTitle: "VLAN, glass walls in one hall",
  vlanBody: "Twenty PCs on one switch start as one broadcast domain. One loudspeaker and all twenty hear it. A VLAN puts up invisible glass walls so the same physical switch becomes separate logical classrooms.",
  vlanEffects: [
    ["Broadcast split", "A shout in blue VLAN 10 never reaches red VLAN 20."],
    ["Security and cost", "Sales and engineering stay apart without buying a switch per department."],
  ],
  rangeTitle: "VLAN numbers and where they live",
  rangeBody: "A VLAN ID is 12 bits, so the space is 0 through 4095. 0 and 4095 are reserved.",
  rangeRows: [
    ["Normal 1–1005", "Stored in vlan.dat on Flash. erase startup-config alone does not clear them."],
    ["VLAN 1", "Default. Every port starts here. It cannot be deleted or renamed."],
    ["1002–1005", "Reserved for FDDI and Token Ring. They cannot be deleted."],
    ["Extended 1006–4094", "For large networks. Stored in running-config."],
  ],
  vlanTrapTitle: "Trap",
  vlanTrap: "Clearing VLANs needs delete flash:vlan.dat as well. erase startup-config alone leaves normal-range VLANs behind.",
  portsTitle: "Access, Trunk, and Native VLAN",
  portsBody: "A switch port has two jobs. Access faces a PC. A trunk carries many VLANs on one cable between switches, or between a switch and a router.",
  accessTitle: "Access, the door for one room",
  access: "PCs, printers, and servers plug in here. One data VLAN only, and the frame carries no tag. The exception is an IP phone with a PC behind it: one data VLAN plus one voice VLAN on the same access port.",
  trunkTitle: "Trunk, the tagged highway",
  trunk: "One cable between switches, or switch and router, carries VLAN 10 and VLAN 20 together. 802.1Q inserts a 4-byte tag right after the source MAC. The maximum frame grows from 1518 to 1522. Cisco-only ISL is not the main exam path. IEEE 802.1Q is.",
  nativeTitle: "Native VLAN, the room with no tag",
  native: "On a trunk, only this VLAN rides untagged. The default is VLAN 1. Best practice moves it to something unused, such as VLAN 99. If the two ends disagree, CDP warns and frames can leak into the wrong VLAN. That is a Native VLAN mismatch.",
  dtpTitle: "DTP pairs, exam favorites",
  dtpBody: "Cisco switches can negotiate a trunk with Dynamic Trunking Protocol. Best practice sets the mode by hand, then turns DTP off with switchport nonegotiate.",
  dtpRows: [
    ["trunk + trunk/desirable/auto", "Trunk. Pairing trunk with access breaks the link."],
    ["dynamic desirable + dynamic auto", "Trunk"],
    ["dynamic auto + dynamic auto", "Access. Both wait, so no trunk forms."],
  ],
  routeTitle: "Inter-VLAN, how the rooms talk",
  routeBody: "Separate VLANs become separate networks, such as 192.168.10.0/24 and 192.168.20.0/24. A Layer 2 switch alone never joins them. You need Layer 3: a router or a Layer 3 switch.",
  interAlt: "A figure of two Inter-VLAN methods. Left is Router-on-a-Stick: one trunk, The Stick, climbs to router subinterfaces g0/0.10 and g0/0.20 and comes back down. Right is a Layer 3 switch with SVIs: ip routing is on, and interface vlan 10 and 20 route inside the switch.",
  interCaption: "RoAS bottlenecks on one cable. An SVI routes in hardware after ip routing.",
  routeRows: [
    ["Router-on-a-Stick", "One trunk to the router, then split that port into g0/0.10 and g0/0.20. Cheap. Every VLAN climbs and descends the same cable, so it bottlenecks. The parent g0/0 needs no shutdown."],
    ["L3 Switch (SVI)", "No external router. Build interface vlan 10 as a virtual doorway and route in hardware. Fast, the enterprise default. Global ip routing must be on."],
  ],
  cliTitle: "Commands for today",
  cliBody: "These lines show up most often in Lab sims. Create VLANs, pin Access, Voice, and Trunk, join rooms with RoAS or an SVI, then verify with show.",
  commands: ko.commands,
  cliCards: [
    ["vlan 10 / name", "Create the VLAN and name it. Normal range lives in vlan.dat."],
    ["mode access + access vlan", "One data VLAN on the port. No tag."],
    ["voice vlan", "Tagged VLAN for the IP phone. Sits with data on an access port."],
    ["mode trunk + native", "Force a trunk and match Native on both ends."],
    ["nonegotiate", "Turn DTP off. Avoid the auto-negotiation traps."],
    ["encapsulation dot1q", "On a RoAS subinterface, type this before the IP."],
    ["ip routing", "Turn this on globally or the Layer 3 switch SVI will not route."],
    ["show vlan brief / trunk", "Access ports appear in brief. Trunks and Native appear in trunk."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Press a card to see the back. The twelve questions use only today's VLAN, trunk, and Inter-VLAN rules. After you choose, read why that answer is the one before you move on.",
};

export function day5Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
