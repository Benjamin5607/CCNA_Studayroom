"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale";

const SPEEDS = ["10", "100", "1000", "10000"] as const;

export function CostBench() {
  const { locale } = useLocale();
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>("1000");
  const [raised, setRaised] = useState(false);
  const mbps = Number(speed);
  const ref = raised ? 10000 : 100;
  const raw = ref / mbps;
  const cost = raw < 1 ? 1 : raw;
  const copy =
    locale === "en"
      ? {
          hint: "Press a link speed, then raise the reference bandwidth",
          labels: { "10": "10 Mbps", "100": "100 Mbps", "1000": "1 Gbps", "10000": "10 Gbps" },
          ref: raised ? "Reference 10,000 Mbps" : "Reference 100 Mbps (default)",
          line: `Cost = ${ref} / ${mbps} = ${raw}${raw < 1 ? " → rounded up to 1" : ""}. Installed cost ${cost}.`,
        }
      : {
          hint: "속도를 누르고, 기준 대역폭을 올려 본다",
          labels: { "10": "10 Mbps", "100": "100 Mbps", "1000": "1 Gbps", "10000": "10 Gbps" },
          ref: raised ? "기준 10,000 Mbps" : "기준 100 Mbps (기본)",
          line: `Cost = ${ref} / ${mbps} = ${raw}${raw < 1 ? " → 1로 올림" : ""}. 설치 Cost ${cost}.`,
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {SPEEDS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === speed}
            onClick={() => setSpeed(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === speed ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={raised}
          onClick={() => setRaised((value) => !value)}
          className={`rounded-full px-3 py-1 text-sm font-semibold ${raised ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
        >
          {copy.ref}
        </button>
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.line}
      </p>
    </div>
  );
}

const RIDS = ["manual", "loop", "phys"] as const;

export function RidBench() {
  const { locale } = useLocale();
  const [pick, setPick] = useState<(typeof RIDS)[number]>("loop");
  const copy =
    locale === "en"
      ? {
          hint: "Press a router-ID source",
          labels: { manual: "1 Manual", loop: "2 Loopback", phys: "3 Physical" },
          lines: {
            manual: "router-id 1.1.1.1 always wins, even if a loopback IP is higher.",
            loop: "No manual ID: highest up/up loopback. 10.1.1.1 beats physical 192.168.100.1.",
            phys: "Only if there is no manual ID and no up loopback: highest up/up physical IP.",
          },
        }
      : {
          hint: "Router ID 출처를 누른다",
          labels: { manual: "1 수동", loop: "2 Loopback", phys: "3 물리" },
          lines: {
            manual: "router-id 1.1.1.1은 Loopback이 더 커도 무조건 이긴다.",
            loop: "수동이 없으면 up/up Loopback 중 최고. 10.1.1.1이 물리 192.168.100.1을 이긴다.",
            phys: "수동도 up Loopback도 없을 때만, up/up 물리 중 최고 IP.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {RIDS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === pick}
            onClick={() => setPick(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === pick ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[pick]}
      </p>
    </div>
  );
}

const DRS = ["elect", "zero", "stay", "p2p"] as const;

export function DrBench() {
  const { locale } = useLocale();
  const [mode, setMode] = useState<(typeof DRS)[number]>("stay");
  const copy =
    locale === "en"
      ? {
          hint: "Press a DR rule",
          labels: { elect: "Election", zero: "Priority 0", stay: "Non-preemptive", p2p: "Point-to-point" },
          lines: {
            elect: "Highest priority wins. A tie uses the highest router ID. Second place is BDR. Unlike STP, bigger wins.",
            zero: "Priority 0 never runs and stays DROTHER.",
            stay: "R1 is already DR. Raising R2 to priority 200 does nothing until the DR dies or clear ip ospf process runs.",
            p2p: "A point-to-point link elects no DR or BDR.",
          },
        }
      : {
          hint: "DR 규칙을 누른다",
          labels: { elect: "선출", zero: "Priority 0", stay: "비선점", p2p: "점대점" },
          lines: {
            elect: "Priority가 높은 쪽이 이긴다. 동점이면 RID가 높은 쪽. 두 번째가 BDR. STP와 달리 큰 숫자가 이긴다.",
            zero: "Priority 0은 선거에 안 나가고 DROTHER로 남는다.",
            stay: "R1이 이미 DR이면 R2를 200으로 올려도, DR이 죽거나 clear ip ospf process 전에는 안 바뀐다.",
            p2p: "점대점 링크는 DR과 BDR을 뽑지 않는다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {DRS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === mode}
            onClick={() => setMode(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === mode ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[mode]}
      </p>
    </div>
  );
}
