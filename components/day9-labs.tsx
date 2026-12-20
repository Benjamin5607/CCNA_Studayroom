"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale";

const RULES = ["lpm", "ad", "metric"] as const;

export function RuleBench() {
  const { locale } = useLocale();
  const [rule, setRule] = useState<(typeof RULES)[number]>("lpm");
  const copy =
    locale === "en"
      ? {
          hint: "Press a path-selection rule",
          labels: { lpm: "1 LPM", ad: "2 AD", metric: "3 Metric" },
          lines: {
            lpm: "Most specific prefix wins. 192.168.10.45 matches /29 before /24 even if OSPF AD 110 loses to Static AD 1 on a later tie.",
            ad: "If prefix length ties, trust the source with the smaller AD: Connected 0, Static 1, OSPF 110, RIP 120.",
            metric: "Same protocol and AD: pick the cheaper metric. Equal metric load-shares with ECMP.",
          },
        }
      : {
          hint: "규칙을 누르면 설명이 나온다",
          labels: { lpm: "1 LPM", ad: "2 AD", metric: "3 Metric" },
          lines: {
            lpm: "가장 구체적인 prefix가 이긴다. 192.168.10.45는 /24보다 /29. AD는 나중에 본다.",
            ad: "prefix 길이가 같으면 AD가 작은 출처: Connected 0, Static 1, OSPF 110, RIP 120.",
            metric: "같은 프로토콜·AD면 Metric이 싼 길. Metric까지 같으면 ECMP.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {RULES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === rule}
            onClick={() => setRule(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === rule ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[rule]}
      </p>
    </div>
  );
}

const STATICS = ["std", "def", "float"] as const;

export function StaticBench() {
  const { locale } = useLocale();
  const [kind, setKind] = useState<(typeof STATICS)[number]>("float");
  const copy =
    locale === "en"
      ? {
          hint: "Press a static-route kind",
          labels: { std: "Standard", def: "Default", float: "Floating" },
          lines: {
            std: "ip route 192.168.20.0 255.255.255.0 10.1.1.2 — one destination network via the next hop.",
            def: "ip route 0.0.0.0 0.0.0.0 10.1.1.2 — unknown destinations. Table code S*. Gateway of last resort.",
            float: "Same destination with a trailing AD such as 5. Hidden until the AD-1 primary dies, then it floats into the table.",
          },
        }
      : {
          hint: "종류를 누르면 명령이 나온다",
          labels: { std: "일반", def: "기본", float: "플로팅" },
          lines: {
            std: "ip route 192.168.20.0 255.255.255.0 10.1.1.2 — 특정 목적지.",
            def: "ip route 0.0.0.0 0.0.0.0 10.1.1.2 — 모르는 목적지. 테이블에 S*. Gateway of Last Resort.",
            float: "같은 목적지에 AD 5. 평소 숨었다가 주 경로(AD 1)가 죽으면 테이블로 떠오른다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {STATICS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === kind}
            onClick={() => setKind(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === kind ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[kind]}
      </p>
    </div>
  );
}

const HOPS = ["ip", "if"] as const;

export function HopBench() {
  const { locale } = useLocale();
  const [hop, setHop] = useState<(typeof HOPS)[number]>("ip");
  const copy =
    locale === "en"
      ? {
          hint: "Press how the static route points",
          labels: { ip: "Next-hop IP", if: "Exit interface" },
          lines: {
            ip: "10.1.1.2. Ethernet multi-access needs this so ARP can find the next router's MAC.",
            if: "GigabitEthernet0/0. Fine on a point-to-point link. On Ethernet it can flood Proxy ARP.",
          },
        }
      : {
          hint: "가리키는 방식을 누르면 차이가 나온다",
          labels: { ip: "Next-Hop IP", if: "출구 인터페이스" },
          lines: {
            ip: "10.1.1.2. 이더넷에서는 ARP로 다음 라우터 MAC을 찾아야 해서 이쪽이 권장.",
            if: "GigabitEthernet0/0. 점대점 1:1에 적합. 이더넷이면 Proxy ARP가 폭발할 수 있다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {HOPS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === hop}
            onClick={() => setHop(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === hop ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[hop]}
      </p>
    </div>
  );
}
