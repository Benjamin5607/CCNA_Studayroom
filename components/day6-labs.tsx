"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/lib/locale";

type SwitchId = "A" | "B";

const SWITCHES: { id: SwitchId; priority: number; mac: string }[] = [
  { id: "A", priority: 32768, mac: "AAAA.1111.1111" },
  { id: "B", priority: 32768, mac: "BBBB.2222.2222" },
];

export function RootBench() {
  const { locale } = useLocale();
  const [left, setLeft] = useState(32768);
  const [right, setRight] = useState(32768);
  const root = useMemo(() => {
    if (left < right) return "A";
    if (right < left) return "B";
    return SWITCHES[0].mac < SWITCHES[1].mac ? "A" : "B";
  }, [left, right]);
  const copy =
    locale === "en"
      ? {
          hint: "Change each priority. Lowest BID wins. Equal priority means lower MAC.",
          root: "Root Bridge",
          why:
            left === right
              ? `Priority ${left} on both. MAC ${SWITCHES[0].mac} beats ${SWITCHES[1].mac}.`
              : `Priority ${Math.min(left, right)} is lower, so that switch is Root.`,
        }
      : {
          hint: "Priority를 바꾼다. BID가 낮은 쪽이 Root. 같으면 MAC이 낮은 쪽.",
          root: "Root Bridge",
          why:
            left === right
              ? `Priority ${left}로 같다. MAC ${SWITCHES[0].mac}이 ${SWITCHES[1].mac}보다 낮다.`
              : `Priority ${Math.min(left, right)}가 더 낮아 그 스위치가 Root다.`,
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {SWITCHES.map((item, index) => {
          const value = index === 0 ? left : right;
          const setValue = index === 0 ? setLeft : setRight;
          return (
            <div key={item.id} className="rounded-xl bg-secondary px-3 py-3">
              <p className="font-semibold">
                Switch {item.id}
              </p>
              <p className="mt-1 font-mono text-xs">{item.mac}</p>
              <label className="mt-3 block text-xs text-muted-foreground">
                Priority
                <select
                  className="mt-1 w-full rounded-lg bg-paper px-2 py-1.5 text-sm font-semibold"
                  value={value}
                  onChange={(event) => setValue(Number(event.target.value))}
                >
                  {[32768, 28672, 24576, 4096, 0].map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          );
        })}
      </div>
      <div className="rounded-xl bg-secondary px-3 py-2 text-sm" aria-live="polite">
        <p className="font-semibold">
          {copy.root}: Switch {root}
        </p>
        <p className="mt-1 leading-7">{copy.why}</p>
      </div>
    </div>
  );
}

const COSTS = [
  { speed: "10 Mbps", classic: "100", modern: "2,000,000" },
  { speed: "100 Mbps", classic: "19", modern: "200,000" },
  { speed: "1 Gbps", classic: "4", modern: "20,000" },
  { speed: "10 Gbps", classic: "2", modern: "2,000" },
] as const;

export function CostBench() {
  const { locale } = useLocale();
  const [speed, setSpeed] = useState<(typeof COSTS)[number]["speed"]>("1 Gbps");
  const row = COSTS.find((item) => item.speed === speed) ?? COSTS[2];
  const copy =
    locale === "en"
      ? { hint: "Press a link speed. Exam answers use classic 802.1D cost.", classic: "802.1D cost", modern: "Newer scale" }
      : { hint: "링크 속도를 누르면 Cost가 나온다. 시험은 구형 802.1D 값을 묻는다.", classic: "802.1D Cost", modern: "신형 참고" };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {COSTS.map((item) => (
          <button
            key={item.speed}
            type="button"
            aria-pressed={item.speed === speed}
            onClick={() => setSpeed(item.speed)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item.speed === speed ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {item.speed}
          </button>
        ))}
      </div>
      <dl className="grid gap-2 text-sm sm:grid-cols-2" aria-live="polite">
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.classic}</dt>
          <dd className="font-mono text-lg font-semibold">{row.classic}</dd>
        </div>
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.modern}</dt>
          <dd className="font-mono text-lg font-semibold">{row.modern}</dd>
        </div>
      </dl>
    </div>
  );
}

const FEATURES = ["portfast", "guard", "trunk"] as const;

export function GuardBench() {
  const { locale } = useLocale();
  const [feature, setFeature] = useState<(typeof FEATURES)[number]>("portfast");
  const copy =
    locale === "en"
      ? {
          hint: "Press a protection line",
          labels: { portfast: "PortFast", guard: "BPDU Guard", trunk: "On a trunk?" },
          lines: {
            portfast: "Access only. Skip the 30-second wait and open Forwarding at once.",
            guard: "A BPDU on a PortFast port means err-disabled before a loop can form.",
            trunk: "Never enable PortFast or BPDU Guard on switch-to-switch trunks.",
          },
        }
      : {
          hint: "보호 줄을 누르면 규칙이 나온다",
          labels: { portfast: "PortFast", guard: "BPDU Guard", trunk: "Trunk에는?" },
          lines: {
            portfast: "Access만. 30초를 건너뛰고 즉시 Forwarding을 연다.",
            guard: "PortFast 포트로 BPDU가 오면 루프 전에 err-disabled.",
            trunk: "스위치끼리 Trunk에는 PortFast와 BPDU Guard를 절대 켜지 않는다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {FEATURES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === feature}
            onClick={() => setFeature(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === feature ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[feature]}
      </p>
    </div>
  );
}
