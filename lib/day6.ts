import type { Locale } from "@/lib/locale";
import type { Question } from "@/lib/day2";

export const questions: Question[] = [
  {
    id: "root-mac",
    prompt: "스위치 A(Priority 32768, MAC AAAA.1111.1111)와 B(Priority 32768, MAC BBBB.2222.2222). Root는?",
    choices: ["스위치 B", "스위치 A", "둘 다 Root", "Priority를 4096으로 바꿔야 한다"],
    answer: 1,
    why: "Priority가 같으면 MAC이 더 낮은 쪽이 Root다. AAAA가 BBBB보다 작아 A가 대장이다.",
  },
  {
    id: "discarding",
    prompt: "구형 STP의 Blocking·Listening·Disabled가 RSTP에서 합쳐진 상태는?",
    choices: ["Learning", "Forwarding", "Discarding", "Alternate"],
    answer: 2,
    why: "RSTP는 Discarding → Learning → Forwarding 세 상태다. 막거나 기다리는 자리는 Discarding이다.",
  },
  {
    id: "bpdu-guard",
    prompt: "PortFast Access에 다른 스위치가 붙어 BPDU가 올 때 포트를 err-disabled로 끄는 기능은?",
    choices: ["Root Guard", "BPDU Guard", "Loop Guard", "UDLD"],
    answer: 1,
    why: "BPDU Guard는 PortFast 포트로 BPDU가 들어오면 즉시 차단한다. Trunk에는 켜지 않는다.",
  },
  {
    id: "bpdu-hello",
    prompt: "스위치가 주고받는 STP 쪽지와 기본 Hello 간격은?",
    choices: ["ARP, 30초", "BPDU, 2초", "CDP, 60초", "LLDP, 15초"],
    answer: 1,
    why: "BPDU를 2초마다 교환하며 트리를 맞춘다.",
  },
  {
    id: "priority-step",
    prompt: "Bridge Priority를 바꿀 때 쓰는 간격은?",
    choices: ["1", "100", "4096의 배수", "32768만"],
    answer: 2,
    why: "0, 4096, 8192, …, 61440처럼 4096의 배수만 쓴다.",
  },
  {
    id: "cost-1g",
    prompt: "구형 STP(802.1D)에서 1 Gbps 링크 Cost는?",
    choices: ["19", "4", "2", "100"],
    answer: 1,
    why: "10M=100, 100M=19, 1G=4, 10G=2가 시험에 자주 나온다.",
  },
  {
    id: "root-ports",
    prompt: "Root Bridge의 포트 역할은?",
    choices: ["모두 Root Port", "모두 Designated Port", "모두 Blocked", "반은 Alternate"],
    answer: 1,
    why: "Root의 모든 포트는 DP로 열린다. RP는 대장이 아닌 스위치가 고른다.",
  },
  {
    id: "rstp-time",
    prompt: "RSTP의 일반적인 수렴 시간은?",
    choices: ["30~50초", "1~2초", "5분", "Hello 20초"],
    answer: 1,
    why: "Proposal/Agreement로 1~2초에 맞춘다. 옛 STP는 30~50초다.",
  },
  {
    id: "portfast-where",
    prompt: "PortFast를 켜도 되는 포트는?",
    choices: ["스위치-스위치 Trunk", "PC·프린터가 꽂힌 Access", "모든 포트", "루트 포트만"],
    answer: 1,
    why: "Access에만 켠다. Trunk에 켜면 루프가 열려도 바로 Forwarding이 된다.",
  },
  {
    id: "primary",
    prompt: "spanning-tree vlan 10 root primary가 맞추는 Priority는?",
    choices: ["32768", "24576", "28672", "4096"],
    answer: 1,
    why: "primary 매크로는 24576, secondary는 28672다.",
  },
  {
    id: "err-disable",
    prompt: "BPDU Guard로 err-disabled가 된 포트를 살리는 시험 단골은?",
    choices: ["clear arp", "shutdown 후 no shutdown", "reload만", "no vlan 1"],
    answer: 1,
    why: "인터페이스에서 shutdown 다음 no shutdown으로 다시 올린다.",
  },
  {
    id: "tie-cost",
    prompt: "Root Port 선출에서 가장 먼저 보는 값은?",
    choices: ["내 Port ID", "Root Path Cost", "상대 MAC만", "VLAN 이름"],
    answer: 1,
    why: "먼저 Root까지의 Cost 합이 낮은 포트다. 그다음이 Bridge ID와 Port ID다.",
  },
];

const enQuestions: Question[] = [
  {
    id: "root-mac",
    prompt: "Switch A (priority 32768, MAC AAAA.1111.1111) and B (32768, BBBB.2222.2222). Who is Root?",
    choices: ["Switch B", "Switch A", "Both are Root", "Priority must change to 4096 first"],
    answer: 1,
    why: "Equal priority means the lower MAC wins. AAAA is lower than BBBB, so A is Root.",
  },
  {
    id: "discarding",
    prompt: "In RSTP, Blocking, Listening, and Disabled collapse into which state?",
    choices: ["Learning", "Forwarding", "Discarding", "Alternate"],
    answer: 2,
    why: "RSTP uses Discarding → Learning → Forwarding. The waiting or blocked seat is Discarding.",
  },
  {
    id: "bpdu-guard",
    prompt: "Which feature err-disables a PortFast access port when a BPDU arrives?",
    choices: ["Root Guard", "BPDU Guard", "Loop Guard", "UDLD"],
    answer: 1,
    why: "BPDU Guard shuts the PortFast port at once. Never enable it on a trunk.",
  },
  {
    id: "bpdu-hello",
    prompt: "What note do switches exchange for STP, and how often by default?",
    choices: ["ARP every 30 seconds", "BPDUs every 2 seconds", "CDP every 60 seconds", "LLDP every 15 seconds"],
    answer: 1,
    why: "BPDUs every 2 seconds keep the tree aligned.",
  },
  {
    id: "priority-step",
    prompt: "Bridge Priority must change in steps of?",
    choices: ["1", "100", "Multiples of 4096", "32768 only"],
    answer: 2,
    why: "Use 0, 4096, 8192, …, 61440.",
  },
  {
    id: "cost-1g",
    prompt: "Classic STP (802.1D) cost for a 1 Gbps link is?",
    choices: ["19", "4", "2", "100"],
    answer: 1,
    why: "10M=100, 100M=19, 1G=4, 10G=2 show up most often on the exam.",
  },
  {
    id: "root-ports",
    prompt: "What role do all ports on the Root Bridge take?",
    choices: ["All Root Ports", "All Designated Ports", "All Blocked", "Half Alternate"],
    answer: 1,
    why: "Every Root port is DP and open. Non-root switches choose the RP.",
  },
  {
    id: "rstp-time",
    prompt: "Typical RSTP convergence time is?",
    choices: ["30–50 seconds", "1–2 seconds", "5 minutes", "Hello 20 seconds"],
    answer: 1,
    why: "Proposal/Agreement finishes in 1–2 seconds. Classic STP needs 30–50.",
  },
  {
    id: "portfast-where",
    prompt: "Where may PortFast be enabled?",
    choices: ["Switch-to-switch trunks", "Access ports for PCs and printers", "Every port", "Root ports only"],
    answer: 1,
    why: "Access only. On a trunk it would forward before a loop could be blocked.",
  },
  {
    id: "primary",
    prompt: "spanning-tree vlan 10 root primary sets priority to?",
    choices: ["32768", "24576", "28672", "4096"],
    answer: 1,
    why: "The primary macro uses 24576; secondary uses 28672.",
  },
  {
    id: "err-disable",
    prompt: "Usual exam fix for a port err-disabled by BPDU Guard?",
    choices: ["clear arp", "shutdown then no shutdown", "reload only", "no vlan 1"],
    answer: 1,
    why: "On the interface, shutdown followed by no shutdown brings it back.",
  },
  {
    id: "tie-cost",
    prompt: "First value checked when electing a Root Port?",
    choices: ["Local Port ID", "Root Path Cost", "Neighbor MAC only", "VLAN name"],
    answer: 1,
    why: "Lowest cost to the Root wins first, then Bridge ID and Port ID.",
  },
];

export const cards = [
  { front: "브로드캐스트 스톰", back: "L2 프레임에 TTL이 없어 스위치 고리를 영원히 돌며 복제된다." },
  { front: "Bridge ID", back: "Priority(기본 32768) + VLAN + MAC. 가장 낮은 스위치가 Root." },
  { front: "Priority 간격", back: "4096의 배수만. root primary는 24576, secondary는 28672." },
  { front: "1 Gbps Cost", back: "구형 STP에서 4. 100M은 19, 10M은 100, 10G는 2." },
  { front: "Root Port", back: "Non-Root 스위치마다 대장으로 가는 가장 싼 출구 하나." },
  { front: "RSTP 상태", back: "Discarding → Learning → Forwarding. Blocking·Listening이 Discarding으로 합쳐진다." },
  { front: "PortFast", back: "Access에서 즉시 Forwarding. Trunk에는 켜지 않는다." },
  { front: "BPDU Guard", back: "PortFast 포트로 BPDU가 오면 err-disabled. shutdown / no shutdown으로 살린다." },
];

const enCards = [
  { front: "Broadcast storm", back: "Layer 2 frames have no TTL, so they clone forever around a switch ring." },
  { front: "Bridge ID", back: "Priority (default 32768) + VLAN + MAC. Lowest switch is Root." },
  { front: "Priority steps", back: "Multiples of 4096 only. root primary is 24576; secondary is 28672." },
  { front: "1 Gbps cost", back: "4 in classic STP. 100M is 19, 10M is 100, 10G is 2." },
  { front: "Root Port", back: "One cheapest exit toward the Root on each non-root switch." },
  { front: "RSTP states", back: "Discarding → Learning → Forwarding. Blocking and Listening collapse into Discarding." },
  { front: "PortFast", back: "Instant Forwarding on access. Never on a trunk." },
  { front: "BPDU Guard", back: "A BPDU on a PortFast port means err-disabled. Clear with shutdown / no shutdown." },
];

export function questionsFor(locale: Locale) {
  return locale === "en" ? enQuestions : questions;
}

export function cardsFor(locale: Locale) {
  return locale === "en" ? enCards : cards;
}
