import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "auto-auto",
    prompt: "스위치 1의 g0/24는 dynamic auto, 스위치 2의 g0/24도 dynamic auto다. 두 포트는?",
    choices: ["Trunk", "Access", "한쪽만 Trunk", "Native VLAN 99"],
    answer: 1,
    why: "auto와 auto는 둘 다 상대가 먼저 제안하기를 기다린다. 트렁크가 되지 않고 Access로 남는다.",
  },
  {
    id: "encap-first",
    prompt: "RoAS에서 서브인터페이스 g0/0.10에 IP를 넣기 전에 반드시 먼저 넣을 명령은?",
    choices: ["ip routing", "no shutdown", "encapsulation dot1q 10", "switchport mode trunk"],
    answer: 2,
    why: "서브인터페이스는 어느 VLAN 꼬리표를 붙일지 먼저 정한다. encapsulation dot1q 10 다음에 IP를 넣는다.",
  },
  {
    id: "brief-missing",
    prompt: "show vlan brief에 분명히 연결된 g0/24가 없다. 가장 흔한 이유는?",
    choices: ["포트가 shutdown", "포트가 Trunk라 brief에 Access만 보이기 때문", "VLAN 1이라 숨김", "CDP가 꺼져 있어서"],
    answer: 1,
    why: "show vlan brief는 Access 포트만 보인다. Trunk는 show interfaces trunk로 확인한다.",
  },
  {
    id: "vlan-dat",
    prompt: "Normal Range VLAN(1~1005)의 저장 위치는?",
    choices: ["startup-config만", "Flash의 vlan.dat", "running-config만", "NVRAM의 vlan.txt"],
    answer: 1,
    why: "Normal Range는 Flash의 vlan.dat에 따로 산다. erase startup-config만으로는 안 지워진다.",
  },
  {
    id: "vlan1",
    prompt: "VLAN 1에 대한 설명으로 맞는 것은?",
    choices: ["삭제하고 이름을 SALES로 바꾼다", "기본값이며 삭제·이름 변경이 불가하다", "Extended Range다", "트렁크에서만 쓴다"],
    answer: 1,
    why: "모든 포트는 처음에 VLAN 1이다. 기본 VLAN은 지우거나 이름을 바꿀 수 없다.",
  },
  {
    id: "access-tag",
    prompt: "Access 포트의 프레임에 802.1Q 꼬리표가 붙는가?",
    choices: ["항상 붙는다", "붙지 않는다. Data VLAN 하나만 받는다", "Native만 붙는다", "ISL 26바이트가 붙는다"],
    answer: 1,
    why: "Access는 한 Data VLAN만 받고 꼬리표를 붙이지 않는다. IP Phone Voice VLAN은 예외로 Tagged다.",
  },
  {
    id: "frame-1522",
    prompt: "802.1Q 꼬리표 4바이트가 붙으면 최대 프레임은?",
    choices: ["1518", "1522", "1500", "1526"],
    answer: 1,
    why: "보통 최대 1518에 태그 4바이트가 더해져 1522가 된다. MTU 1500과 헷갈리지 않는다.",
  },
  {
    id: "native-mismatch",
    prompt: "스위치 1 Native가 10이고 스위치 2 Native가 20이면?",
    choices: ["자동으로 맞춰진다", "CDP 경고와 VLAN Hopping 위험이 생긴다", "트렁크가 꺼진다", "Access로 바뀐다"],
    answer: 1,
    why: "양쪽 Native는 같아야 한다. 다르면 CDP가 경고하고, 꼬리표 없는 프레임이 잘못된 반으로 샐 수 있다.",
  },
  {
    id: "desirable-auto",
    prompt: "dynamic desirable + dynamic auto의 결과는?",
    choices: ["Access", "Trunk", "err-disabled", "Native만 통과"],
    answer: 1,
    why: "desirable이 먼저 제안하고 auto가 받아들인다. 결과는 Trunk다.",
  },
  {
    id: "parent-nos",
    prompt: "RoAS에서 서브인터페이스에 IP를 넣었는데 통신이 안 된다. 부모 g0/0에서 빠뜨린 것은?",
    choices: ["ip address", "no shutdown", "switchport mode trunk", "ip routing"],
    answer: 1,
    why: "부모 물리 포트에는 IP를 넣지 않고 no shutdown으로 켠다. 서브인터페이스만 up이어도 부모가 down이면 막힌다.",
  },
  {
    id: "ip-routing",
    prompt: "L3 스위치에 SVI를 만들었는데 VLAN 사이가 안 된다. 전역에서 필요한 명령은?",
    choices: ["ipv6 unicast-routing", "ip routing", "switchport nonegotiate", "encapsulation dot1q"],
    answer: 1,
    why: "SVI가 라우팅하려면 전역 ip routing이 켜져 있어야 한다. 이 줄이 없으면 L2처럼만 동작한다.",
  },
  {
    id: "voice",
    prompt: "IP 전화기와 그 뒤 PC를 한 포트에 둘 때 맞는 설정은?",
    choices: [
      "mode trunk만",
      "mode access + access vlan(데이터) + voice vlan(음성)",
      "native vlan만 두 개",
      "ISL 트렁크",
    ],
    answer: 1,
    why: "Access 모드에서 Data는 Untagged, Voice는 Tagged로 같이 둔다. 일반 트렁크로 열면 보안이 헐거워진다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "auto-auto",
    prompt: "Switch 1 g0/24 is dynamic auto, and Switch 2 g0/24 is also dynamic auto. What becomes of the link?",
    choices: ["Trunk", "Access", "Trunk on one side only", "Native VLAN 99"],
    answer: 1,
    why: "auto and auto both wait for the other side to offer. No trunk forms, so the ports stay Access.",
  },
  {
    id: "encap-first",
    prompt: "On RoAS, which command must come before the IP on subinterface g0/0.10?",
    choices: ["ip routing", "no shutdown", "encapsulation dot1q 10", "switchport mode trunk"],
    answer: 2,
    why: "The subinterface must name the VLAN tag first. Type encapsulation dot1q 10, then the IP.",
  },
  {
    id: "brief-missing",
    prompt: "show vlan brief does not list a connected g0/24. What is the usual reason?",
    choices: ["The port is shut", "The port is a trunk, and brief shows only access ports", "VLAN 1 hides it", "CDP is off"],
    answer: 1,
    why: "show vlan brief lists access ports. Trunks belong in show interfaces trunk.",
  },
  {
    id: "vlan-dat",
    prompt: "Where do normal-range VLANs (1–1005) live?",
    choices: ["Only in startup-config", "In vlan.dat on Flash", "Only in running-config", "In vlan.txt on NVRAM"],
    answer: 1,
    why: "Normal-range VLANs sit in vlan.dat on Flash. erase startup-config alone does not clear them.",
  },
  {
    id: "vlan1",
    prompt: "Which statement about VLAN 1 is right?",
    choices: ["Delete it and rename it SALES", "It is the default and cannot be deleted or renamed", "It is extended range", "It is used only on trunks"],
    answer: 1,
    why: "Every port starts in VLAN 1. The default VLAN cannot be deleted or renamed.",
  },
  {
    id: "access-tag",
    prompt: "Does an access port add an 802.1Q tag?",
    choices: ["Always", "No. It takes one data VLAN and leaves the frame untagged", "Only Native is tagged", "It adds a 26-byte ISL header"],
    answer: 1,
    why: "Access takes one data VLAN and does not tag. An IP phone voice VLAN is the tagged exception.",
  },
  {
    id: "frame-1522",
    prompt: "With a 4-byte 802.1Q tag, what is the maximum frame size?",
    choices: ["1518", "1522", "1500", "1526"],
    answer: 1,
    why: "The usual 1518 maximum plus 4 tag bytes is 1522. Do not confuse it with the 1500 MTU.",
  },
  {
    id: "native-mismatch",
    prompt: "Switch 1 Native is 10 and Switch 2 Native is 20. What happens?",
    choices: ["They match automatically", "CDP warns and VLAN hopping risk appears", "The trunk shuts", "Both become Access"],
    answer: 1,
    why: "Native must match on both ends. A mismatch brings a CDP warning and untagged frames can leak into the wrong VLAN.",
  },
  {
    id: "desirable-auto",
    prompt: "What is the result of dynamic desirable + dynamic auto?",
    choices: ["Access", "Trunk", "err-disabled", "Native only"],
    answer: 1,
    why: "desirable offers first and auto accepts. The result is a trunk.",
  },
  {
    id: "parent-nos",
    prompt: "RoAS has IPs on the subinterfaces but no traffic. What is missing on parent g0/0?",
    choices: ["ip address", "no shutdown", "switchport mode trunk", "ip routing"],
    answer: 1,
    why: "The parent physical port gets no IP. It needs no shutdown. If the parent is down, the subinterfaces cannot pass traffic.",
  },
  {
    id: "ip-routing",
    prompt: "An L3 switch has SVIs but VLANs still cannot talk. Which global command is required?",
    choices: ["ipv6 unicast-routing", "ip routing", "switchport nonegotiate", "encapsulation dot1q"],
    answer: 1,
    why: "SVI routing needs global ip routing. Without it the switch stays Layer 2 only.",
  },
  {
    id: "voice",
    prompt: "An IP phone and a PC share one switch port. Which setup is correct?",
    choices: [
      "mode trunk only",
      "mode access + access vlan (data) + voice vlan (voice)",
      "two native VLANs",
      "an ISL trunk",
    ],
    answer: 1,
    why: "Keep the port in access mode. Data stays untagged and voice is tagged. Opening a full trunk is the weaker security choice.",
  },
];

export const cards = [
  { front: "VLAN이 하는 일", back: "같은 스위치에 투명 유리벽을 세워 브로드캐스트 도메인을 가른다." },
  { front: "vlan.dat", back: "Normal Range VLAN(1~1005)이 Flash에 따로 저장되는 파일. erase startup-config만으로는 안 지워진다." },
  { front: "Access 포트", back: "Data VLAN 하나. 꼬리표 없음. PC·프린터. Voice VLAN은 예외로 Tagged." },
  { front: "802.1Q 태그", back: "Source MAC 뒤 4바이트. 최대 프레임 1518→1522." },
  { front: "Native VLAN", back: "트렁크에서 Untagged로 가는 반. 기본 VLAN 1. 양쪽이 같아야 한다." },
  { front: "auto + auto", back: "Access. 둘 다 기다리기만 해서 트렁크가 안 된다." },
  { front: "RoAS 함정", back: "서브인터페이스에 encapsulation dot1q 먼저. 부모 포트는 no shutdown." },
  { front: "SVI 함정", back: "interface vlan과 IP만으로는 부족하다. 전역 ip routing이 필요하다." },
];

const enCards = [
  { front: "What a VLAN does", back: "Invisible glass walls on one switch. Broadcast domains split." },
  { front: "vlan.dat", back: "Where normal-range VLANs (1–1005) live on Flash. erase startup-config alone does not clear them." },
  { front: "Access port", back: "One data VLAN. No tag. PCs and printers. Voice VLAN is the tagged exception." },
  { front: "802.1Q tag", back: "Four bytes after the source MAC. Maximum frame 1518→1522." },
  { front: "Native VLAN", back: "The untagged room on a trunk. Default VLAN 1. Both ends must match." },
  { front: "auto + auto", back: "Access. Both wait, so no trunk forms." },
  { front: "RoAS trap", back: "encapsulation dot1q before the IP on the subinterface. Parent port needs no shutdown." },
  { front: "SVI trap", back: "interface vlan and an IP are not enough. Global ip routing is required." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
