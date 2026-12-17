"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/lib/locale";

const LACP_MODES = ["active", "passive"] as const;
type LacpMode = (typeof LACP_MODES)[number];

export function LacpBench() {
  const { locale } = useLocale();
  const [left, setLeft] = useState<LacpMode>("passive");
  const [right, setRight] = useState<LacpMode>("active");
  const ok = left === "active" || right === "active";
  const copy =
    locale === "en"
      ? {
          hint: "Pick LACP modes on both sides. Two passives never form a channel.",
          left: "SW1",
          right: "SW2",
          result: ok ? "Bundle forms." : "Bundle fails.",
          why: ok
            ? "Active + Active or Active + Passive succeeds."
            : "Passive + Passive means both wait and nobody speaks first.",
        }
      : {
          hint: "양쪽 LACP 모드를 고른다. Passive + Passive는 묶이지 않는다.",
          left: "SW1",
          right: "SW2",
          result: ok ? "묶인다." : "실패한다.",
          why: ok
            ? "Active + Active 또는 Active + Passive는 성공한다."
            : "Passive + Passive는 둘 다 기다리기만 해서 실패한다.",
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            [copy.left, left, setLeft],
            [copy.right, right, setRight],
          ] as const
        ).map(([label, value, setValue]) => (
          <div key={label} className="rounded-xl bg-secondary px-3 py-3">
            <p className="font-semibold">{label}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {LACP_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={value === mode}
                  onClick={() => setValue(mode)}
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    value === mode ? "bg-primary text-primary-foreground" : "bg-paper"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-secondary px-3 py-2 text-sm" aria-live="polite">
        <p className="font-semibold">{copy.result}</p>
        <p className="mt-1 leading-7">{copy.why}</p>
      </div>
    </div>
  );
}

const MATCH_KEYS = ["speed", "mode", "vlan", "native"] as const;

export function MatchBench() {
  const { locale } = useLocale();
  const [key, setKey] = useState<(typeof MATCH_KEYS)[number]>("speed");
  const copy =
    locale === "en"
      ? {
          hint: "Press a match rule",
          labels: {
            speed: "Speed / Duplex",
            mode: "Access / Trunk",
            vlan: "Access VLAN",
            native: "Trunk VLANs",
          },
          lines: {
            speed: "Every member needs the same speed and full duplex, for example 1 Gbps full.",
            mode: "All members are access together or trunk together — never mixed.",
            vlan: "On access, the VLAN number must match on every member.",
            native: "On trunks, allowed VLANs and the native VLAN must match exactly.",
          },
        }
      : {
          hint: "일치 규칙을 누르면 설명이 나온다",
          labels: {
            speed: "Speed / Duplex",
            mode: "Access / Trunk",
            vlan: "Access VLAN",
            native: "Trunk VLAN",
          },
          lines: {
            speed: "멤버는 모두 같은 속도와 Full Duplex여야 한다. 예: 전부 1Gbps Full.",
            mode: "전원 Access이거나 전원 Trunk. 섞이면 안 된다.",
            vlan: "Access면 VLAN 번호가 멤버마다 같아야 한다.",
            native: "Trunk면 Allowed VLAN과 Native VLAN이 정확히 같아야 한다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {MATCH_KEYS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === key}
            onClick={() => setKey(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === key ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[key]}
      </p>
    </div>
  );
}

const PROTOS = ["cdp", "lldp", "edge"] as const;

export function DiscoverBench() {
  const { locale } = useLocale();
  const [proto, setProto] = useState<(typeof PROTOS)[number]>("cdp");
  const copy =
    locale === "en"
      ? {
          hint: "Press a discovery line",
          labels: { cdp: "CDP", lldp: "LLDP", edge: "Edge ports" },
          lines: {
            cdp: "Cisco-only. Hello 60s, Holdtime 180s. show cdp neighbors; detail adds IP and IOS.",
            lldp: "Open IEEE 802.1ab. Hello 30s, Holdtime 120s. Needs lldp run; show lldp neighbors.",
            edge: "On WAN or user ports use no cdp enable and no lldp transmit / receive.",
          },
        }
      : {
          hint: "탐색 줄을 누르면 수치가 나온다",
          labels: { cdp: "CDP", lldp: "LLDP", edge: "가장자리 포트" },
          lines: {
            cdp: "시스코 전용. Hello 60초, Holdtime 180초. show cdp neighbors. detail이면 IP·IOS.",
            lldp: "국제 표준 IEEE 802.1ab. Hello 30초, Holdtime 120초. lldp run 필요. show lldp neighbors.",
            edge: "WAN·사용자 포트에는 no cdp enable과 no lldp transmit / receive.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {PROTOS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === proto}
            onClick={() => setProto(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === proto ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[proto]}
      </p>
    </div>
  );
}

export function PagpQuick() {
  const { locale } = useLocale();
  const pairs = useMemo(
    () =>
      locale === "en"
        ? [
            ["Desirable + Desirable", "Yes"],
            ["Desirable + Auto", "Yes"],
            ["Auto + Auto", "No"],
          ]
        : [
            ["Desirable + Desirable", "성공"],
            ["Desirable + Auto", "성공"],
            ["Auto + Auto", "실패"],
          ],
    [locale],
  );
  const title = locale === "en" ? "PAgP pairs (Cisco only)" : "PAgP 조합 (시스코 전용)";
  return (
    <div className="rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-2 text-sm">
        {pairs.map(([pair, result]) => (
          <li key={pair} className="flex justify-between gap-3 rounded-xl bg-secondary px-3 py-2">
            <span className="font-mono">{pair}</span>
            <span className="font-semibold">{result}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
