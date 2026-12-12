"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocale, type Locale } from "@/lib/locale";

type PortState = "record" | "in" | "flood" | "fwd" | "block" | "erase" | "idle" | "quiet";

const PORT_CLASS: Record<PortState, string> = {
  record: "bg-primary text-primary-foreground",
  in: "bg-primary text-primary-foreground",
  flood: "bg-amber-200 text-amber-950",
  fwd: "bg-emerald-200 text-emerald-950",
  block: "bg-red-200 text-red-950",
  erase: "bg-secondary text-muted-foreground line-through",
  idle: "bg-secondary text-muted-foreground",
  quiet: "bg-secondary text-muted-foreground",
};

function frameCopy(locale: Locale) {
  const ko = {
    hint: "칸을 누르면 그 바이트만 남는다",
    sum: "헤더 14 + 데이터 46~1500 + FCS 4 = 최소 64 ~ 최대 1518바이트. 802.1Q 태그 4바이트가 붙으면 최대 1522다.",
    fields: [
      { id: "preamble", name: "Preamble + SFD", size: "7B + 1B", note: "이제 편지가 시작된다고 박자를 맞추는 신호다. 프레임 크기 계산에서는 보통 빼므로 최소 64, 최대 1518에 들어가지 않는다." },
      { id: "dmac", name: "Destination MAC", size: "6 Bytes", note: "받는 장치의 이름표다. 스위치는 이 주소를 보고 포트를 고른다. 모두를 부를 때는 FF:FF:FF:FF:FF:FF다." },
      { id: "smac", name: "Source MAC", size: "6 Bytes", note: "보낸 장치의 이름표다. 스위치는 프레임이 들어온 포트에 이 주소를 적는다. 이것이 Learning이다." },
      { id: "type", name: "Type / Length", size: "2 Bytes", note: "봉투 안이 무엇인지 적는다. 0x0800은 IPv4, 0x0806은 ARP, 0x86DD는 IPv6다." },
      { id: "data", name: "Data", size: "46 ~ 1500 Bytes", note: "진짜 내용물이다. 최대 1500바이트가 MTU다. 46바이트보다 작으면 패딩으로 채운다." },
      { id: "fcs", name: "FCS", size: "4 Bytes", note: "배송 중 깨졌는지 보는 CRC다. 값이 틀리면 프레임을 버리고 고치려 하지 않는다." },
    ],
  };
  const en = {
    hint: "Press a field and only those bytes stay",
    sum: "Header 14 + data 46–1500 + FCS 4 = 64 bytes minimum to 1518 maximum. An 802.1Q tag of 4 bytes makes the maximum 1522.",
    fields: [
      { id: "preamble", name: "Preamble + SFD", size: "7B + 1B", note: "The beat that says the letter is starting. It is usually left out of the size, so it is not inside the 64 minimum or the 1518 maximum." },
      { id: "dmac", name: "Destination MAC", size: "6 Bytes", note: "The receiving device's name tag. The switch picks a port by this address. The call for everyone is FF:FF:FF:FF:FF:FF." },
      { id: "smac", name: "Source MAC", size: "6 Bytes", note: "The sending device's name tag. The switch writes this address on the port the frame arrived on. That is Learning." },
      { id: "type", name: "Type / Length", size: "2 Bytes", note: "It says what is inside the envelope. 0x0800 is IPv4, 0x0806 is ARP, and 0x86DD is IPv6." },
      { id: "data", name: "Data", size: "46 ~ 1500 Bytes", note: "The real payload. 1500 bytes is the MTU. Anything under 46 bytes is filled with padding." },
      { id: "fcs", name: "FCS", size: "4 Bytes", note: "The CRC that checks for damage in transit. A mismatch drops the frame. It is not repaired." },
    ],
  };
  return locale === "en" ? en : ko;
}

export function FramePlate() {
  const { locale } = useLocale();
  const copy = frameCopy(locale);
  const [id, setId] = useState(copy.fields[1].id);
  const field = copy.fields.find((item) => item.id === id) ?? copy.fields[0];

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {copy.fields.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === id}
            onClick={() => setId(item.id)}
            className={`rounded-xl px-3 py-2 text-left text-sm ring-1 ring-foreground/10 ${
              item.id === id ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            <span className="block font-semibold">{item.name}</span>
            <span className={item.id === id ? "text-primary-foreground/80" : "text-muted-foreground"}>{item.size}</span>
          </button>
        ))}
      </div>
      <p className="min-h-16 text-sm leading-7" aria-live="polite">
        {field.note}
      </p>
      <p className="text-sm leading-6 text-muted-foreground">{copy.sum}</p>
    </div>
  );
}

function arpCopy(locale: Locale) {
  const ko = {
    local: "같은 동네 192.168.1.2",
    remote: "다른 동네 8.8.8.8",
    prev: "이전",
    next: "다음 단계",
    scenes: {
      local: [
        { title: "수첩이 비어 있다", body: "A(192.168.1.1, MAC AA:AA)는 같은 서브넷의 192.168.1.2를 아는데, 그 MAC은 아직 모른다." },
        { title: "ARP Request, 확성기", body: "A가 목적지 MAC FF:FF:FF:FF:FF:FF로 외친다. 192.168.1.2를 쓰는 친구는 누구인가. 내 MAC은 AA:AA다." },
        { title: "ARP Reply, 귓속말", body: "192.168.1.2인 B만 A에게 유니캐스트로 답한다. 내 MAC은 BB:BB다. 나머지 호스트는 무시한다." },
        { title: "ARP 캐시에 적는다", body: "A는 192.168.1.2 → BB:BB를 수첩에 남긴다. 다음 프레임은 다시 묻지 않고 목적지 MAC BB:BB로 나간다." },
      ],
      remote: [
        { title: "다른 동네는 MAC을 묻지 않는다", body: "목적지 IP가 8.8.8.8이면 그 서버의 MAC은 이 링크에 없다. A는 구글 MAC을 ARP하지 않는다." },
        { title: "출구를 브로드캐스트로 묻는다", body: "A는 기본 게이트웨이의 IP를 FF:FF:FF:FF:FF:FF로 묻는다. 요청의 모양은 같은 동네를 물을 때와 같다." },
        { title: "라우터만 유니캐스트로 답한다", body: "게이트웨이 라우터가 자기 MAC을 A에게만 알려 준다. 8.8.8.8은 이 대화에 나오지 않는다." },
        { title: "MAC과 IP가 갈린다", body: "프레임의 목적지 MAC은 게이트웨이다. 패킷의 목적지 IP는 8.8.8.8 그대로다. 라우터를 넘으면 MAC은 다음 링크의 장치로 다시 쓰인다." },
      ],
    },
  };
  const en = {
    local: "Same neighborhood, 192.168.1.2",
    remote: "Another neighborhood, 8.8.8.8",
    prev: "Back",
    next: "Next step",
    scenes: {
      local: [
        { title: "The notebook is empty", body: "A (192.168.1.1, MAC AA:AA) knows 192.168.1.2 is on the same subnet, and does not know that MAC yet." },
        { title: "ARP request, the megaphone", body: "A shouts with destination MAC FF:FF:FF:FF:FF:FF. Who uses 192.168.1.2? My MAC is AA:AA." },
        { title: "ARP reply, the whisper", body: "Only B, who is 192.168.1.2, answers A with a unicast. My MAC is BB:BB. The other hosts ignore it." },
        { title: "Write it in the ARP cache", body: "A keeps 192.168.1.2 → BB:BB. The next frame leaves with destination MAC BB:BB and does not ask again." },
      ],
      remote: [
        { title: "Another neighborhood is not a MAC question", body: "If the destination IP is 8.8.8.8, that server's MAC is not on this link. A does not ARP for Google's MAC." },
        { title: "Ask the exit with a broadcast", body: "A asks for the default gateway's IP using FF:FF:FF:FF:FF:FF. The request looks the same as asking inside the neighborhood." },
        { title: "Only the router answers, in unicast", body: "The gateway router tells A its own MAC and nobody else. 8.8.8.8 never appears in this conversation." },
        { title: "MAC and IP go different ways", body: "The frame's destination MAC is the gateway. The packet's destination IP stays 8.8.8.8. Past the router, the MAC is rewritten for the next link's device." },
      ],
    },
  };
  return locale === "en" ? en : ko;
}

export function ArpWalk() {
  const { locale } = useLocale();
  const copy = arpCopy(locale);
  const [scope, setScope] = useState<"local" | "remote">("local");
  const [step, setStep] = useState(0);
  const scene = copy.scenes[scope][step];

  function choose(next: "local" | "remote") {
    setScope(next);
    setStep(0);
  }

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant={scope === "local" ? "default" : "outline"} onClick={() => choose("local")}>
          {copy.local}
        </Button>
        <Button type="button" variant={scope === "remote" ? "default" : "outline"} onClick={() => choose("remote")}>
          {copy.remote}
        </Button>
      </div>
      <p className="text-xs font-semibold tracking-wide text-muted-foreground">
        {step + 1} / {copy.scenes[scope].length}
      </p>
      <h3 className="text-lg font-bold">{scene.title}</h3>
      <p className="min-h-20 text-sm leading-7" aria-live="polite">
        {scene.body}
      </p>
      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
          {copy.prev}
        </Button>
        <Button
          type="button"
          onClick={() => setStep((value) => Math.min(copy.scenes[scope].length - 1, value + 1))}
          disabled={step === copy.scenes[scope].length - 1}
        >
          {copy.next}
        </Button>
      </div>
    </div>
  );
}

function switchCopy(locale: Locale) {
  const ko = {
    port: (n: number) => `포트 ${n}`,
    portHead: "포트",
    macHead: "MAC",
    empty: "비어 있음",
    states: {
      record: "기록",
      in: "입구",
      flood: "뿌림",
      fwd: "전달",
      block: "차단",
      erase: "지움",
      idle: "대기",
      quiet: "조용",
    } satisfies Record<PortState, string>,
    scenes: [
      {
        id: "learn",
        label: "Learning",
        title: "출발지 MAC을 출석부에 적는다",
        body: "A의 프레임이 1번 포트로 들어왔다. 스위치는 내용의 IP가 아니라 출발지 MAC AA:AA와 포트 1을 CAM 테이블에 적는다.",
        ports: ["record", "idle", "idle", "idle"] as PortState[],
        rows: [["1", "AA:AA"]],
      },
      {
        id: "flood",
        label: "Flooding",
        title: "모르면 들어온 곳만 빼고 뿌린다",
        body: "목적지 MAC이 테이블에 없거나 FF:FF:FF:FF:FF:FF이면 1번으로 들어온 프레임을 2, 3, 4번으로 플러딩한다. 들어온 포트로는 돌려보내지 않는다.",
        ports: ["in", "flood", "flood", "flood"] as PortState[],
        rows: [["1", "AA:AA"]],
      },
      {
        id: "forward",
        label: "Forwarding",
        title: "알면 그 포트 하나만",
        body: "목적지 MAC BB:BB가 3번에 적혀 있으면 프레임은 3번으로만 간다. 2번과 4번은 조용하다.",
        ports: ["in", "quiet", "fwd", "quiet"] as PortState[],
        rows: [
          ["1", "AA:AA"],
          ["3", "BB:BB"],
        ],
      },
      {
        id: "filter",
        label: "Filtering",
        title: "같은 포트면 밖으로 안 나간다",
        body: "출발지와 목적지가 둘 다 4번 방향이면, 허브에 같이 매달린 경우처럼, 스위치는 다른 포트로 내보내지 않고 막는다.",
        ports: ["quiet", "quiet", "quiet", "block"] as PortState[],
        rows: [
          ["4", "DD:DD"],
          ["4", "EE:EE"],
        ],
      },
      {
        id: "age",
        label: "Aging",
        title: "300초 동안 조용하면 지운다",
        body: "시스코 기본 에이징은 300초, 5분이다. AA:AA가 그 동안 출발지 MAC으로 다시 보이지 않으면 1번 칸을 지운다. 그 뒤 AA:AA를 찾는 프레임은 다시 플러딩된다.",
        ports: ["erase", "idle", "idle", "idle"] as PortState[],
        rows: [] as string[][],
      },
    ],
  };
  const en = {
    port: (n: number) => `Port ${n}`,
    portHead: "Port",
    macHead: "MAC",
    empty: "Empty",
    states: {
      record: "Learn",
      in: "In",
      flood: "Flood",
      fwd: "Send",
      block: "Block",
      erase: "Drop",
      idle: "Idle",
      quiet: "Quiet",
    } satisfies Record<PortState, string>,
    scenes: [
      {
        id: "learn",
        label: "Learning",
        title: "Write the source MAC in the attendance book",
        body: "A's frame arrived on port 1. The switch does not write the IP inside. It writes source MAC AA:AA and port 1 in the CAM table.",
        ports: ["record", "idle", "idle", "idle"] as PortState[],
        rows: [["1", "AA:AA"]],
      },
      {
        id: "flood",
        label: "Flooding",
        title: "Unknown means every port except the one it came in",
        body: "If the destination MAC is missing, or it is FF:FF:FF:FF:FF:FF, a frame that came in port 1 is flooded out ports 2, 3, and 4. It is not sent back out the arrival port.",
        ports: ["in", "flood", "flood", "flood"] as PortState[],
        rows: [["1", "AA:AA"]],
      },
      {
        id: "forward",
        label: "Forwarding",
        title: "Known means that one port",
        body: "If destination MAC BB:BB is written on port 3, the frame goes only there. Ports 2 and 4 stay quiet.",
        ports: ["in", "quiet", "fwd", "quiet"] as PortState[],
        rows: [
          ["1", "AA:AA"],
          ["3", "BB:BB"],
        ],
      },
      {
        id: "filter",
        label: "Filtering",
        title: "Same port means it does not leave",
        body: "If the source and the destination both sit toward port 4, as on a hub hanging off that port, the switch does not send the frame out any other port.",
        ports: ["quiet", "quiet", "quiet", "block"] as PortState[],
        rows: [
          ["4", "DD:DD"],
          ["4", "EE:EE"],
        ],
      },
      {
        id: "age",
        label: "Aging",
        title: "Quiet for 300 seconds, then it is erased",
        body: "Cisco's default aging time is 300 seconds, five minutes. If AA:AA is not seen again as a source MAC in that time, the port 1 entry is deleted. The next frame looking for AA:AA is flooded again.",
        ports: ["erase", "idle", "idle", "idle"] as PortState[],
        rows: [] as string[][],
      },
    ],
  };
  return locale === "en" ? en : ko;
}

export function SwitchBench() {
  const { locale } = useLocale();
  const copy = switchCopy(locale);
  const [id, setId] = useState(copy.scenes[0].id);
  const scene = copy.scenes.find((item) => item.id === id) ?? copy.scenes[0];

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <div className="flex flex-wrap gap-2">
        {copy.scenes.map((item) => (
          <Button key={item.id} type="button" variant={item.id === id ? "default" : "outline"} onClick={() => setId(item.id)}>
            {item.label}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {scene.ports.map((state, index) => (
          <div key={`${scene.id}-${index}`} className={`rounded-xl px-2 py-3 text-center text-sm font-semibold ${PORT_CLASS[state]}`}>
            <span className="block text-xs font-medium opacity-80">{copy.port(index + 1)}</span>
            {copy.states[state]}
          </div>
        ))}
      </div>
      <h3 className="font-bold">{scene.title}</h3>
      <p className="text-sm leading-7" aria-live="polite">
        {scene.body}
      </p>
      <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary">
            <tr>
              <th className="px-3 py-2 font-semibold">{copy.portHead}</th>
              <th className="px-3 py-2 font-semibold">{copy.macHead}</th>
            </tr>
          </thead>
          <tbody>
            {scene.rows.length === 0 ? (
              <tr className="border-t border-border">
                <td className="px-3 py-3 text-muted-foreground" colSpan={2}>
                  {copy.empty}
                </td>
              </tr>
            ) : (
              scene.rows.map(([port, mac]) => (
                <tr key={`${port}-${mac}`} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{port}</td>
                  <td className="px-3 py-3">{mac}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const ENDS = ["pc", "switch", "router"] as const;

function cableCopy(locale: Locale) {
  const ko = {
    hint: "양 끝을 고르면 케이블이 정해진다",
    left: "왼쪽",
    right: "오른쪽",
    note: "요즘 장비는 mdix auto, 곧 Auto-MDIX로 케이블 종류를 스스로 맞춘다. 시험의 핀 번호는 그 기능이 없을 때의 답이다.",
    ends: { pc: "PC", switch: "스위치", router: "라우터" },
    straight: "종류가 다른 장비다. 핀 1은 1, 핀 2는 2로 그대로 간다. 라우터↔스위치, 스위치↔PC가 이 쌍이다.",
    cross: "둘 다 1·2번으로 보내고 3·6번으로 받는 같은 그룹이다. 1·2번과 3·6번을 교차한다. 스위치↔스위치, 라우터↔라우터, PC↔PC, 라우터↔PC가 여기 들어간다.",
  };
  const en = {
    hint: "Pick both ends and the cable is decided",
    left: "Left",
    right: "Right",
    note: "Newer gear sets the cable type itself with mdix auto, which is Auto-MDIX. The exam's pin numbers are the answer when that feature is absent.",
    ends: { pc: "PC", switch: "Switch", router: "Router" },
    straight: "Unlike devices. Pin 1 stays on 1 and pin 2 stays on 2. Router to switch, and switch to PC, are this pair.",
    cross: "Both ends send on pins 1–2 and receive on 3–6, so those pairs cross. Switch to switch, router to router, PC to PC, and router to PC belong here.",
  };
  return locale === "en" ? en : ko;
}

function cableOf(left: string, right: string, copy: ReturnType<typeof cableCopy>) {
  const key = [left, right].sort().join("+");
  if (key === "pc+switch" || key === "router+switch") {
    return { name: "Straight-through", detail: copy.straight };
  }
  return { name: "Crossover", detail: copy.cross };
}

export function CableMatch() {
  const { locale } = useLocale();
  const copy = cableCopy(locale);
  const [left, setLeft] = useState<(typeof ENDS)[number]>("router");
  const [right, setRight] = useState<(typeof ENDS)[number]>("switch");
  const result = cableOf(left, right, copy);

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            ["left", copy.left, left, setLeft],
            ["right", copy.right, right, setRight],
          ] as const
        ).map(([id, label, value, setValue]) => (
          <div key={id}>
            <p className="mb-2 text-xs font-semibold text-muted-foreground">{label}</p>
            <div className="flex flex-wrap gap-2">
              {ENDS.map((end) => (
                <Button key={`${id}-${end}`} type="button" variant={value === end ? "default" : "outline"} onClick={() => setValue(end)}>
                  {copy.ends[end]}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="text-lg font-bold" aria-live="polite">
        {result.name}
      </p>
      <p className="text-sm leading-7">{result.detail}</p>
      <p className="text-sm leading-6 text-muted-foreground">{copy.note}</p>
    </div>
  );
}

function faultCopy(locale: Locale) {
  const ko = {
    hint: "show interfaces에 나온 칸을 누르면 원인을 읽는다",
    faults: [
      { id: "runts", name: "Runts", body: "64바이트보다 작은 깨진 프레임이다. 충돌이나 듀플렉스 불일치가 흔하다." },
      { id: "giants", name: "Giants", body: "1518바이트보다 큰 프레임이다. VLAN 태그 때문에 1522까지 커진 정상 프레임과 숫자를 섞지 않는다." },
      { id: "crc", name: "CRC / Input errors", body: "케이블 불량, 노이즈, 또는 한쪽은 half이고 한쪽은 full인 듀플렉스 불일치다. Late collision이 같이 오르면 듀플렉스를 먼저 본다." },
      { id: "up", name: "up / down", body: "물리 케이블은 연결됐다. 1계층은 올라왔고, 2계층 프로토콜이나 설정이 아직 문제다." },
      { id: "admin", name: "administratively down", body: "관리자가 shutdown으로 꺼 둔 상태다. 인터페이스 설정에서 no shutdown으로 연다." },
    ],
  };
  const en = {
    hint: "Press a counter from show interfaces and read the cause",
    faults: [
      { id: "runts", name: "Runts", body: "A damaged frame smaller than 64 bytes. A collision or a duplex mismatch is the usual cause." },
      { id: "giants", name: "Giants", body: "A frame larger than 1518 bytes. Do not mix that number with a normal frame that grew to 1522 because of a VLAN tag." },
      { id: "crc", name: "CRC / Input errors", body: "A bad cable, noise, or a duplex mismatch with one side half and the other full. If late collisions rise with them, look at duplex first." },
      { id: "up", name: "up / down", body: "The physical cable is connected. Layer 1 is up, and the Layer 2 protocol or the configuration is still the problem." },
      { id: "admin", name: "administratively down", body: "An administrator turned it off with shutdown. Open it with no shutdown in interface configuration." },
    ],
  };
  return locale === "en" ? en : ko;
}

export function FaultBench() {
  const { locale } = useLocale();
  const copy = faultCopy(locale);
  const [id, setId] = useState(copy.faults[0].id);
  const fault = copy.faults.find((item) => item.id === id) ?? copy.faults[0];

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {copy.faults.map((item) => (
          <Button key={item.id} type="button" variant={item.id === id ? "default" : "outline"} onClick={() => setId(item.id)}>
            {item.name}
          </Button>
        ))}
      </div>
      <p className="min-h-16 text-sm leading-7" aria-live="polite">
        {fault.body}
      </p>
    </div>
  );
}
