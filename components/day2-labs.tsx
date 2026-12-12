"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const FIELDS = [
  {
    id: "preamble",
    name: "Preamble + SFD",
    size: "7B + 1B",
    note: "이제 편지가 시작된다고 박자를 맞추는 신호다. 프레임 크기 계산에서는 보통 빼므로 최소 64, 최대 1518에 들어가지 않는다.",
  },
  {
    id: "dmac",
    name: "Destination MAC",
    size: "6 Bytes",
    note: "받는 장치의 이름표다. 스위치는 이 주소를 보고 포트를 고른다. 모두를 부를 때는 FF:FF:FF:FF:FF:FF다.",
  },
  {
    id: "smac",
    name: "Source MAC",
    size: "6 Bytes",
    note: "보낸 장치의 이름표다. 스위치는 프레임이 들어온 포트에 이 주소를 적는다. 이것이 Learning이다.",
  },
  {
    id: "type",
    name: "Type / Length",
    size: "2 Bytes",
    note: "봉투 안이 무엇인지 적는다. 0x0800은 IPv4, 0x0806은 ARP, 0x86DD는 IPv6다.",
  },
  {
    id: "data",
    name: "Data",
    size: "46 ~ 1500 Bytes",
    note: "진짜 내용물이다. 최대 1500바이트가 MTU다. 46바이트보다 작으면 패딩으로 채운다.",
  },
  {
    id: "fcs",
    name: "FCS",
    size: "4 Bytes",
    note: "배송 중 깨졌는지 보는 CRC다. 값이 틀리면 프레임을 버리고 고치려 하지 않는다.",
  },
];

export function FramePlate() {
  const [id, setId] = useState(FIELDS[1].id);
  const field = FIELDS.find((item) => item.id === id) ?? FIELDS[0];

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">칸을 누르면 그 바이트만 남는다</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {FIELDS.map((item) => (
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
            <span className={item.id === id ? "text-primary-foreground/80" : "text-muted-foreground"}>
              {item.size}
            </span>
          </button>
        ))}
      </div>
      <p className="min-h-16 text-sm leading-7" aria-live="polite">
        {field.note}
      </p>
      <p className="text-sm leading-6 text-muted-foreground">
        헤더 14 + 데이터 46~1500 + FCS 4 = 최소 64 ~ 최대 1518바이트. 802.1Q 태그 4바이트가 붙으면 최대 1522다.
      </p>
    </div>
  );
}

const ARP = {
  local: [
    {
      title: "수첩이 비어 있다",
      body: "A(192.168.1.1, MAC AA:AA)는 같은 서브넷의 192.168.1.2를 아는데, 그 MAC은 아직 모른다.",
    },
    {
      title: "ARP Request, 확성기",
      body: "A가 목적지 MAC FF:FF:FF:FF:FF:FF로 외친다. 192.168.1.2를 쓰는 친구는 누구인가. 내 MAC은 AA:AA다.",
    },
    {
      title: "ARP Reply, 귓속말",
      body: "192.168.1.2인 B만 A에게 유니캐스트로 답한다. 내 MAC은 BB:BB다. 나머지 호스트는 무시한다.",
    },
    {
      title: "ARP 캐시에 적는다",
      body: "A는 192.168.1.2 → BB:BB를 수첩에 남긴다. 다음 프레임은 다시 묻지 않고 목적지 MAC BB:BB로 나간다.",
    },
  ],
  remote: [
    {
      title: "다른 동네는 MAC을 묻지 않는다",
      body: "목적지 IP가 8.8.8.8이면 그 서버의 MAC은 이 링크에 없다. A는 구글 MAC을 ARP하지 않는다.",
    },
    {
      title: "출구를 브로드캐스트로 묻는다",
      body: "A는 기본 게이트웨이의 IP를 FF:FF:FF:FF:FF:FF로 묻는다. 요청의 모양은 같은 동네를 물을 때와 같다.",
    },
    {
      title: "라우터만 유니캐스트로 답한다",
      body: "게이트웨이 라우터가 자기 MAC을 A에게만 알려 준다. 8.8.8.8은 이 대화에 나오지 않는다.",
    },
    {
      title: "MAC과 IP가 갈린다",
      body: "프레임의 목적지 MAC은 게이트웨이다. 패킷의 목적지 IP는 8.8.8.8 그대로다. 라우터를 넘으면 MAC은 다음 링크의 장치로 다시 쓰인다.",
    },
  ],
} as const;

export function ArpWalk() {
  const [scope, setScope] = useState<keyof typeof ARP>("local");
  const [step, setStep] = useState(0);
  const scene = ARP[scope][step];

  function choose(next: keyof typeof ARP) {
    setScope(next);
    setStep(0);
  }

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant={scope === "local" ? "default" : "outline"} onClick={() => choose("local")}>
          같은 동네 192.168.1.2
        </Button>
        <Button type="button" variant={scope === "remote" ? "default" : "outline"} onClick={() => choose("remote")}>
          다른 동네 8.8.8.8
        </Button>
      </div>
      <p className="text-xs font-semibold tracking-wide text-muted-foreground">
        {step + 1} / {ARP[scope].length}
      </p>
      <h3 className="text-lg font-bold">{scene.title}</h3>
      <p className="min-h-20 text-sm leading-7" aria-live="polite">
        {scene.body}
      </p>
      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
          이전
        </Button>
        <Button
          type="button"
          onClick={() => setStep((value) => Math.min(ARP[scope].length - 1, value + 1))}
          disabled={step === ARP[scope].length - 1}
        >
          다음 단계
        </Button>
      </div>
    </div>
  );
}

const SWITCH_SCENES = [
  {
    id: "learn",
    label: "Learning",
    title: "출발지 MAC을 출석부에 적는다",
    body: "A의 프레임이 1번 포트로 들어왔다. 스위치는 내용의 IP가 아니라 출발지 MAC AA:AA와 포트 1을 CAM 테이블에 적는다.",
    ports: ["기록", "대기", "대기", "대기"],
    rows: [["1", "AA:AA"]],
  },
  {
    id: "flood",
    label: "Flooding",
    title: "모르면 들어온 곳만 빼고 뿌린다",
    body: "목적지 MAC이 테이블에 없거나 FF:FF:FF:FF:FF:FF이면 1번으로 들어온 프레임을 2, 3, 4번으로 플러딩한다. 들어온 포트로는 돌려보내지 않는다.",
    ports: ["입구", "뿌림", "뿌림", "뿌림"],
    rows: [["1", "AA:AA"]],
  },
  {
    id: "forward",
    label: "Forwarding",
    title: "알면 그 포트 하나만",
    body: "목적지 MAC BB:BB가 3번에 적혀 있으면 프레임은 3번으로만 간다. 2번과 4번은 조용하다.",
    ports: ["입구", "조용", "전달", "조용"],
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
    ports: ["조용", "조용", "조용", "차단"],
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
    ports: ["지움", "대기", "대기", "대기"],
    rows: [],
  },
];

const PORT_CLASS: Record<string, string> = {
  기록: "bg-primary text-primary-foreground",
  입구: "bg-primary text-primary-foreground",
  뿌림: "bg-amber-200 text-amber-950",
  전달: "bg-emerald-200 text-emerald-950",
  차단: "bg-red-200 text-red-950",
  지움: "bg-secondary text-muted-foreground line-through",
  대기: "bg-secondary text-muted-foreground",
  조용: "bg-secondary text-muted-foreground",
};

export function SwitchBench() {
  const [id, setId] = useState(SWITCH_SCENES[0].id);
  const scene = SWITCH_SCENES.find((item) => item.id === id) ?? SWITCH_SCENES[0];

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <div className="flex flex-wrap gap-2">
        {SWITCH_SCENES.map((item) => (
          <Button
            key={item.id}
            type="button"
            variant={item.id === id ? "default" : "outline"}
            onClick={() => setId(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {scene.ports.map((state, index) => (
          <div key={`${scene.id}-${index}`} className={`rounded-xl px-2 py-3 text-center text-sm font-semibold ${PORT_CLASS[state]}`}>
            <span className="block text-xs font-medium opacity-80">포트 {index + 1}</span>
            {state}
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
              <th className="px-3 py-2 font-semibold">포트</th>
              <th className="px-3 py-2 font-semibold">MAC</th>
            </tr>
          </thead>
          <tbody>
            {scene.rows.length === 0 ? (
              <tr className="border-t border-border">
                <td className="px-3 py-3 text-muted-foreground" colSpan={2}>
                  비어 있음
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

const ENDS = [
  { id: "pc", label: "PC" },
  { id: "switch", label: "스위치" },
  { id: "router", label: "라우터" },
] as const;

function cableOf(left: string, right: string) {
  const key = [left, right].sort().join("+");
  if (key === "pc+switch" || key === "router+switch") {
    return {
      name: "Straight-through",
      detail: "종류가 다른 장비다. 핀 1은 1, 핀 2는 2로 그대로 간다. 라우터↔스위치, 스위치↔PC가 이 쌍이다.",
    };
  }
  return {
    name: "Crossover",
    detail:
      "둘 다 1·2번으로 보내고 3·6번으로 받는 같은 그룹이다. 1·2번과 3·6번을 교차한다. 스위치↔스위치, 라우터↔라우터, PC↔PC, 라우터↔PC가 여기 들어간다.",
  };
}

export function CableMatch() {
  const [left, setLeft] = useState<(typeof ENDS)[number]["id"]>("router");
  const [right, setRight] = useState<(typeof ENDS)[number]["id"]>("switch");
  const result = cableOf(left, right);

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">양 끝을 고르면 케이블이 정해진다</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          ["왼쪽", left, setLeft],
          ["오른쪽", right, setRight],
        ].map(([label, value, setValue]) => (
          <div key={label as string}>
            <p className="mb-2 text-xs font-semibold text-muted-foreground">{label as string}</p>
            <div className="flex flex-wrap gap-2">
              {ENDS.map((end) => (
                <Button
                  key={`${label as string}-${end.id}`}
                  type="button"
                  variant={value === end.id ? "default" : "outline"}
                  onClick={() => (setValue as (id: (typeof ENDS)[number]["id"]) => void)(end.id)}
                >
                  {end.label}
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
      <p className="text-sm leading-6 text-muted-foreground">
        요즘 장비는 mdix auto, 곧 Auto-MDIX로 케이블 종류를 스스로 맞춘다. 시험의 핀 번호는 그 기능이 없을 때의 답이다.
      </p>
    </div>
  );
}

const FAULTS = [
  {
    id: "runts",
    name: "Runts",
    body: "64바이트보다 작은 깨진 프레임이다. 충돌이나 듀플렉스 불일치가 흔하다.",
  },
  {
    id: "giants",
    name: "Giants",
    body: "1518바이트보다 큰 프레임이다. VLAN 태그 때문에 1522까지 커진 정상 프레임과 숫자를 섞지 않는다.",
  },
  {
    id: "crc",
    name: "CRC / Input errors",
    body: "케이블 불량, 노이즈, 또는 한쪽은 half이고 한쪽은 full인 듀플렉스 불일치다. Late collision이 같이 오르면 듀플렉스를 먼저 본다.",
  },
  {
    id: "up",
    name: "up / down",
    body: "물리 케이블은 연결됐다. 1계층은 올라왔고, 2계층 프로토콜이나 설정이 아직 문제다.",
  },
  {
    id: "admin",
    name: "administratively down",
    body: "관리자가 shutdown으로 꺼 둔 상태다. 인터페이스 설정에서 no shutdown으로 연다.",
  },
];

export function FaultBench() {
  const [id, setId] = useState(FAULTS[0].id);
  const fault = FAULTS.find((item) => item.id === id) ?? FAULTS[0];

  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">show interfaces에 나온 칸을 누르면 원인을 읽는다</p>
      <div className="flex flex-wrap gap-2">
        {FAULTS.map((item) => (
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
