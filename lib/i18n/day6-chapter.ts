import type { Locale } from "@/lib/locale";

const ko = {
  eyebrow: "CCNA 200-301 · 6일차",
  title: "둥근 고리를 끊고, 나무로 길을 연다",
  lede: "스위치들을 삼각형으로 이중화하면 케이블 하나가 끊겨도 산다. 그런데 L2 프레임에는 TTL이 없어, 확성기 한 번이 영원히 돌며 네트워크를 마비시킨다. 오늘은 STP가 BPDU로 여분 길에 통행금지를 세우는 법, Root·RP·DP 선출, RSTP와 PortFast·BPDU Guard다.",
  loopAlt: "STP 유무를 비교한 그림. 왼쪽은 스위치 세 대가 삼각형으로 돌며 브로드캐스트 스톰이 나고, 오른쪽은 Root Bridge가 왕관을 쓰고 Root Port·Designated Port는 열고 Blocked/Alternate에 정지 표지판을 세워 나무를 만든다.",
  loopCaption: "STP는 여분 길 하나에 통행금지를 세워 고리를 끊고, 쓰던 길이 끊기면 비상 도로를 연다.",
  cards: [
    ["루프", "TTL 없는 브로드캐스트가 스위치를 영원히 돈다. MAC Flapping까지 난다."],
    ["선출", "작은 숫자가 이긴다. Root → RP → DP / Block."],
    ["빠르게", "RSTP 1~2초. Access에는 PortFast와 BPDU Guard."],
  ],
  loopTitle: "STP, 빙글빙글 도는 교통체증 막기",
  loopBody: "회사는 스위치들을 삼각형·사각형으로 이중화한다. 둥글게 이어지면 누군가 브로드캐스트를 한 번 외칠 때, L2 프레임은 수명이 없어 스위치 사이를 영원히 복제하며 돈다. 몇 초 만에 네트워크가 마비되고 MAC 테이블이 흔들린다.",
  loopEffects: [
    ["브로드캐스트 스톰", "TTL이 없는 프레임이 고리를 돌며 복제된다. 확성기가 꺼지지 않는 것과 같다."],
    ["STP의 해결", "BPDU를 2초마다 주고받으며 여분 길에 Block을 세워 나무(Tree)로 만든다. 본선이 끊기면 막아 둔 길을 연다."],
  ],
  electTitle: "선출 3단계, 작은 숫자가 이긴다",
  electBody: "시험은 스위치 3~4대 그림을 주고 Root와 Block 포트를 묻는다. 기준은 항상 가장 작은 값이다.",
  rootTitle: "1단계. Root Bridge, 네트워크에 딱 한 대",
  root: "Bridge ID가 가장 낮은 스위치가 대장이다. BID = Priority(기본 32768) + Extended System ID(VLAN 번호) + MAC. VLAN 10이면 기본 Priority는 32768+10=32778. Priority가 같으면 MAC이 낮은 쪽이 Root다. Priority는 4096의 배수만 쓴다(0, 4096, …, 61440). Root의 모든 포트는 Designated Port다.",
  rpTitle: "2단계. Root Port, 대장이 아닌 스위치마다 하나",
  rp: "Non-Root는 대장에게 가는 가장 가까운 출구(RP)를 하나 고른다. 동점이면 ① Root Path Cost → ② 상대 Bridge ID → ③ 상대 Port ID → ④ 내 Port ID 순으로 낮은 쪽이 이긴다.",
  costTitle: "링크 속도별 STP Cost (구형 802.1D — 시험 최다)",
  costHead: ["링크", "802.1D Cost", "참고(신형)"],
  costRows: [
    ["10 Mbps", "100", "2,000,000"],
    ["100 Mbps", "19", "200,000"],
    ["1 Gbps", "4", "20,000"],
    ["10 Gbps", "2", "2,000"],
  ],
  dpTitle: "3단계. Designated vs Blocked (Alternate)",
  dp: "각 케이블(세그먼트) 양쪽 중 Root까지 Cost가 더 낮은 쪽이 DP로 열린다. Cost가 같으면 Bridge ID가 낮은 쪽이다. RP도 DP도 아닌 마지막 포트에 Block을 걸어 루프를 끊는다. RSTP에서는 이 백업을 Alternate라 부른다.",
  rstpTitle: "STP vs RSTP, PortFast와 BPDU Guard",
  rstpBody: "옛 STP는 길이 끊긴 뒤 새 길을 여는 데 30~50초가 걸렸다. RSTP(IEEE 802.1w)는 Proposal/Agreement로 1~2초에 맞춘다. 시스코 기본은 Rapid-PVST+다.",
  rstpAlt: "STP와 RSTP, PortFast와 BPDU Guard를 그린 그림. 거북이 STP는 Blocking→Listening→Learning→Forwarding으로 30~50초, 치타 RSTP는 Discarding→Learning→Forwarding으로 1~2초. Access에는 PortFast와 BPDU Guard가 있고, Trunk에는 켜지 말라는 황금 규칙이 있다.",
  rstpCaption: "Access에만 PortFast와 BPDU Guard. Trunk에는 절대 켜지 않는다.",
  compareHead: ["구분", "STP 802.1D", "RSTP 802.1w"],
  compareRows: [
    ["수렴", "30~50초", "1~2초"],
    ["상태", "Blocking·Listening·Learning·Forwarding", "Discarding·Learning·Forwarding"],
    ["타이머", "Hello 2, FD 15, Max Age 20", "Hello 2, 3번(6초) 없으면 장애"],
    ["역할", "Root, Designated, Non-Designated", "Root, Designated, Alternate, Backup"],
  ],
  portfastTitle: "PortFast, 즉시 Forwarding",
  portfast: "PC·프린터가 꽂히는 Access는 루프가 안 생기므로 30초를 기다리지 않는다. spanning-tree portfast로 꽂자마자 Forwarding을 연다. DHCP 타임아웃을 막는다.",
  bpduguardTitle: "BPDU Guard, 불법 스위치 차단",
  bpduguard: "PortFast 포트로 BPDU가 들어오면 루프가 생기기 전에 포트를 err-disabled로 끈다. spanning-tree bpduguard enable. PortFast와 BPDU Guard는 Trunk에 켜면 안 된다.",
  trapTitle: "함정",
  trap: "Blocking·Listening·Disabled가 RSTP에서는 Discarding 하나로 합쳐진다. err-disabled 포트는 shutdown 후 no shutdown으로 살린다.",
  cliTitle: "오늘의 명령",
  cliBody: "Rapid-PVST+를 확인하고, Root를 손으로 정하며, Access에 PortFast·BPDU Guard를 걸고, show spanning-tree로 역할을 본다.",
  commands: `SW1(config)# spanning-tree mode rapid-pvst

SW1(config)# spanning-tree vlan 10 root primary
SW2(config)# spanning-tree vlan 10 root secondary
SW1(config)# spanning-tree vlan 10 priority 4096

SW1(config)# interface g0/1
SW1(config-if)# spanning-tree portfast
SW1(config-if)# spanning-tree bpduguard enable

SW1(config)# spanning-tree portfast default
SW1(config)# spanning-tree portfast bpduguard default

SW1(config)# interface g0/1
SW1(config-if)# shutdown
SW1(config-if)# no shutdown

SW1# show spanning-tree
SW1# show spanning-tree vlan 10
SW1# show spanning-tree summary`,
  cliCards: [
    ["mode rapid-pvst", "시스코 기본에 가까운 RSTP 모드. 시험장에서 먼저 확인한다."],
    ["root primary / secondary", "primary는 24576, secondary는 28672로 맞춘다."],
    ["priority 4096", "4096의 배수만. 작을수록 Root에 가깝다."],
    ["portfast", "Access에서 즉시 Forwarding. DHCP 타임아웃을 막는다."],
    ["bpduguard enable", "BPDU가 들어오면 err-disabled. Access 전용."],
    ["portfast default", "모든 Access 포트에 PortFast를 한 번에."],
    ["shutdown / no shutdown", "err-disabled 포트를 살리는 시험 단골."],
    ["show spanning-tree", "Root, BID, RP/Desg/Altn, FWD/BLK, Cost."],
  ],
  quizTitle: "확인하고 닫기",
  quizBody: "카드를 누르면 뒷면이 나온다. 열두 문제는 오늘 STP·RSTP·PortFast만 쓴다. 고른 다음, 왜 그 답이 맞는지 읽고 넘어간다.",
};

const en = {
  eyebrow: "CCNA 200-301 · Day 6",
  title: "Break the ring, then open the tree",
  lede: "Redundant triangle links keep the network up when one cable dies. Layer 2 frames have no TTL, so one broadcast can spin forever and freeze the network. Today is how STP plants a Block with BPDUs, elects Root, RP, and DP, then RSTP with PortFast and BPDU Guard.",
  loopAlt: "A figure comparing a network with and without STP. Left: three switches in a triangle form a broadcast storm. Right: the Root Bridge wears a crown, Root and Designated ports stay open, and a Blocked/Alternate port holds a stop sign so the topology is a tree.",
  loopCaption: "STP blocks one spare road to break the loop, then opens that backup when the main path fails.",
  cards: [
    ["Loops", "A TTL-less broadcast circles forever. MAC tables flap."],
    ["Election", "Lowest wins. Root → RP → DP / Block."],
    ["Faster", "RSTP in 1–2 seconds. PortFast and BPDU Guard on access."],
  ],
  loopTitle: "STP, stopping the roundabout jam",
  loopBody: "Sites dual-home switches in triangles and squares. Once the links form a ring, one broadcast is copied forever because Layer 2 frames have no TTL. In seconds the network freezes and MAC tables flap.",
  loopEffects: [
    ["Broadcast storm", "Frames with no TTL clone around the ring. The loudspeaker never stops."],
    ["STP's fix", "Switches exchange BPDUs every 2 seconds, plant a Block on a spare path, and shape a tree. When the main path dies, the blocked road opens."],
  ],
  electTitle: "Three election steps, lowest wins",
  electBody: "The exam shows three or four switches and asks for the Root and the blocked port. The rule is always the smallest value.",
  rootTitle: "Step 1. Root Bridge, one in the whole network",
  root: "The switch with the lowest Bridge ID is the boss. BID = Priority (default 32768) + Extended System ID (VLAN) + MAC. For VLAN 10 the default priority is 32768+10=32778. Equal priority means the lower MAC wins. Priority changes only in multiples of 4096 (0, 4096, …, 61440). Every port on the Root is a Designated Port.",
  rpTitle: "Step 2. Root Port, one per non-root switch",
  rp: "Each non-root picks one best exit toward the Root. Ties break in order: ① lowest Root Path Cost → ② lowest neighbor Bridge ID → ③ lowest neighbor Port ID → ④ lowest local Port ID.",
  costTitle: "STP cost by link speed (classic 802.1D — exam favorite)",
  costHead: ["Link", "802.1D cost", "Note (newer)"],
  costRows: [
    ["10 Mbps", "100", "2,000,000"],
    ["100 Mbps", "19", "200,000"],
    ["1 Gbps", "4", "20,000"],
    ["10 Gbps", "2", "2,000"],
  ],
  dpTitle: "Step 3. Designated versus Blocked (Alternate)",
  dp: "On each segment, the end with the lower cost to the Root becomes DP and stays open. Equal cost means the lower Bridge ID wins. The leftover port that is neither RP nor DP gets the Block. RSTP calls that backup Alternate.",
  rstpTitle: "STP versus RSTP, PortFast and BPDU Guard",
  rstpBody: "Classic STP needs 30–50 seconds to open a new path. RSTP (IEEE 802.1w) uses Proposal/Agreement and recovers in 1–2 seconds. Cisco's usual mode is Rapid-PVST+.",
  rstpAlt: "A figure of STP versus RSTP plus PortFast and BPDU Guard. Turtle STP walks Blocking→Listening→Learning→Forwarding in 30–50 seconds. Cheetah RSTP moves Discarding→Learning→Forwarding in 1–2 seconds. Access ports get PortFast and BPDU Guard; trunks must never get them.",
  rstpCaption: "PortFast and BPDU Guard only on access. Never on a trunk.",
  compareHead: ["Item", "STP 802.1D", "RSTP 802.1w"],
  compareRows: [
    ["Convergence", "30–50 seconds", "1–2 seconds"],
    ["States", "Blocking, Listening, Learning, Forwarding", "Discarding, Learning, Forwarding"],
    ["Timers", "Hello 2, FD 15, Max Age 20", "Hello 2; miss three (6s) and fail over"],
    ["Roles", "Root, Designated, Non-Designated", "Root, Designated, Alternate, Backup"],
  ],
  portfastTitle: "PortFast, forwarding at once",
  portfast: "Access ports for PCs and printers do not form loops, so they should not wait 30 seconds. spanning-tree portfast opens Forwarding as soon as the cable plugs in and stops DHCP timeouts.",
  bpduguardTitle: "BPDU Guard, stop a rogue switch",
  bpduguard: "If a BPDU arrives on a PortFast port, the port goes err-disabled before a loop can form. spanning-tree bpduguard enable. Never enable PortFast or BPDU Guard on a trunk.",
  trapTitle: "Trap",
  trap: "Blocking, Listening, and Disabled collapse into Discarding in RSTP. An err-disabled port comes back with shutdown then no shutdown.",
  cliTitle: "Commands for today",
  cliBody: "Confirm Rapid-PVST+, pick the Root by hand, put PortFast and BPDU Guard on access, then read roles with show spanning-tree.",
  commands: ko.commands,
  cliCards: [
    ["mode rapid-pvst", "The RSTP mode closest to Cisco defaults. Check it first in the Lab."],
    ["root primary / secondary", "primary sets 24576, secondary sets 28672."],
    ["priority 4096", "Multiples of 4096 only. Lower means closer to Root."],
    ["portfast", "Instant Forwarding on access. Stops DHCP timeouts."],
    ["bpduguard enable", "A BPDU means err-disabled. Access only."],
    ["portfast default", "PortFast on every access port at once."],
    ["shutdown / no shutdown", "The exam's usual way to clear err-disabled."],
    ["show spanning-tree", "Root, BID, RP/Desg/Altn, FWD/BLK, and cost."],
  ],
  quizTitle: "Check it and close",
  quizBody: "Press a card to see the back. The twelve questions use only today's STP, RSTP, and PortFast rules. After you choose, read why that answer is the one before you move on.",
};

export function day6Chapter(locale: Locale) {
  return locale === "en" ? en : ko;
}
