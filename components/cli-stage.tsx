"use client";

import { useEffect, useId, useMemo, useState } from "react";
import type { CliLink, CliNode, CliPacket, CliVisualState, DeviceKind } from "@/lib/cli-labs/types";
import { useLocale } from "@/lib/locale";

const KIND_COLOR: Record<DeviceKind, string> = {
  pc: "#3d6b4f",
  phone: "#5a7a3a",
  hub: "#b45309",
  switch: "#0f766e",
  router: "#6d28d9",
  ap: "#0369a1",
  wlc: "#1d4ed8",
  server: "#334155",
  cloud: "#64748b",
  mls: "#0f766e",
};

function DeviceGlyph({ kind }: { kind: DeviceKind }) {
  const common = { fill: "currentColor", opacity: 0.95 };
  switch (kind) {
    case "pc":
      return (
        <g>
          <rect x="-14" y="-10" width="28" height="18" rx="2" {...common} />
          <rect x="-6" y="10" width="12" height="3" {...common} />
          <rect x="-10" y="13" width="20" height="2" {...common} />
        </g>
      );
    case "phone":
      return (
        <g>
          <rect x="-8" y="-14" width="16" height="28" rx="3" {...common} />
          <circle cx="0" cy="10" r="2" fill="#fffdf8" />
        </g>
      );
    case "hub":
      return (
        <g>
          <rect x="-18" y="-8" width="36" height="16" rx="3" {...common} />
          {[-12, -4, 4, 12].map((x) => (
            <rect key={x} x={x - 2} y="4" width="4" height="5" fill="#fffdf8" opacity="0.9" />
          ))}
        </g>
      );
    case "switch":
    case "mls":
      return (
        <g>
          <rect x="-20" y="-10" width="40" height="20" rx="3" {...common} />
          {[-14, -7, 0, 7, 14].map((x) => (
            <rect key={x} x={x - 2} y="2" width="4" height="5" fill="#fffdf8" opacity="0.9" />
          ))}
        </g>
      );
    case "router":
      return (
        <g>
          <circle cx="0" cy="0" r="14" {...common} />
          <path d="M-7 0h14M0-7v14M-5-5l10 10M-5 5l10-10" stroke="#fffdf8" strokeWidth="2" fill="none" />
        </g>
      );
    case "ap":
      return (
        <g>
          <rect x="-10" y="-4" width="20" height="12" rx="2" {...common} />
          <path d="M-12-8a16 16 0 0 1 24 0M-8-12a12 12 0 0 1 16 0" stroke="currentColor" strokeWidth="2" fill="none" />
        </g>
      );
    case "wlc":
      return (
        <g>
          <rect x="-18" y="-12" width="36" height="24" rx="3" {...common} />
          <rect x="-12" y="-6" width="24" height="10" rx="1" fill="#fffdf8" opacity="0.85" />
        </g>
      );
    case "server":
      return (
        <g>
          <rect x="-12" y="-16" width="24" height="32" rx="2" {...common} />
          <rect x="-8" y="-10" width="16" height="4" fill="#fffdf8" opacity="0.8" />
          <rect x="-8" y="-2" width="16" height="4" fill="#fffdf8" opacity="0.8" />
          <rect x="-8" y="6" width="16" height="4" fill="#fffdf8" opacity="0.8" />
        </g>
      );
    case "cloud":
      return (
        <g>
          <ellipse cx="0" cy="2" rx="18" ry="10" {...common} />
          <circle cx="-8" cy="-4" r="8" {...common} />
          <circle cx="8" cy="-2" r="9" {...common} />
        </g>
      );
    default:
      return <circle cx="0" cy="0" r="12" {...common} />;
  }
}

function linkTone(tone?: CliLink["tone"]) {
  if (tone === "blocked") return { stroke: "#b91c1c", dash: "6 4", width: 2.5 };
  if (tone === "warn") return { stroke: "#c2410c", dash: undefined, width: 2.5 };
  if (tone === "mute") return { stroke: "#94a3b8", dash: "4 4", width: 1.5 };
  return { stroke: "#3f4a3a", dash: undefined, width: 2.2 };
}

function packetColor(style?: CliPacket["style"]) {
  if (style === "broadcast") return "#c2410c";
  if (style === "blocked") return "#b91c1c";
  if (style === "tunnel") return "#1d4ed8";
  if (style === "control") return "#a16207";
  return "#15803d";
}

const EMPTY_LINKS: CliLink[] = [];
const EMPTY_PACKETS: CliPacket[] = [];

function nodeMap(nodes: CliNode[]) {
  return Object.fromEntries(nodes.map((node) => [node.id, node]));
}

export function CliStage({ visual, playKey }: { visual: CliVisualState; playKey: number }) {
  const { locale } = useLocale();
  const uid = useId().replace(/:/g, "");
  const title = locale === "en" ? visual.title.en : visual.title.ko;
  const subtitle = visual.subtitle ? (locale === "en" ? visual.subtitle.en : visual.subtitle.ko) : "";
  const nodes = visual.nodes;
  const links = visual.links ?? EMPTY_LINKS;
  const packets = visual.packets ?? EMPTY_PACKETS;
  const byId = useMemo(() => nodeMap(nodes), [nodes]);
  const [tick, setTick] = useState(0);

  // Remount packet animations only when the parent bumps playKey.
  // Do not depend on `packets`: `visual.packets || []` was a new array every
  // render and caused Maximum update depth / frozen nav clicks.
  useEffect(() => {
    setTick((value) => value + 1);
  }, [playKey]);

  return (
    <div className="flex h-full flex-col rounded-2xl bg-[#f3efe4] p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-bold">{title}</p>
      {subtitle ? <p className="mt-1 text-sm leading-6 text-foreground/75">{subtitle}</p> : null}
      <div className="relative mt-3 min-h-[260px] flex-1 overflow-hidden rounded-xl bg-[#fffdf8] ring-1 ring-foreground/10">
        <svg viewBox="0 0 100 70" className="h-full w-full" role="img" aria-label={title}>
          <defs>
            {packets.map((packet, index) => {
              const from = byId[packet.from];
              const to = byId[packet.to];
              if (!from || !to) return null;
              return (
                <path
                  key={`path-${index}-${tick}`}
                  id={`${uid}-p${index}-${tick}`}
                  d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
                  fill="none"
                />
              );
            })}
          </defs>
          {links.map((link) => {
            const from = byId[link.from];
            const to = byId[link.to];
            if (!from || !to) return null;
            const tone = linkTone(link.tone);
            const mx = (from.x + to.x) / 2;
            const my = (from.y + to.y) / 2;
            return (
              <g key={`${link.from}-${link.to}-${link.label || ""}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={tone.stroke}
                  strokeWidth={tone.width}
                  strokeDasharray={tone.dash}
                  strokeLinecap="round"
                />
                {link.label ? (
                  <text x={mx} y={my - 2.2} textAnchor="middle" fontSize="2.6" fill="#4b5563">
                    {link.label}
                  </text>
                ) : null}
                {link.tone === "blocked" ? (
                  <g transform={`translate(${mx} ${my})`}>
                    <circle r="2.4" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.5" />
                    <text textAnchor="middle" dominantBaseline="central" fontSize="2.4" fill="#b91c1c">
                      X
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })}
          {packets.map((packet, index) => {
            const from = byId[packet.from];
            const to = byId[packet.to];
            if (!from || !to) return null;
            const color = packetColor(packet.style);
            const delay = packet.delayMs || index * 180;
            return (
              <g key={`pkt-${index}-${tick}`}>
                <circle r="1.6" fill={color} opacity="0.95">
                  <animateMotion
                    dur="1.35s"
                    begin={`${delay}ms`}
                    repeatCount="1"
                    fill="freeze"
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="linear"
                  >
                    <mpath href={`#${uid}-p${index}-${tick}`} />
                  </animateMotion>
                </circle>
                {packet.label ? (
                  <text fontSize="2.3" fill={color} fontWeight="700">
                    <animateMotion
                      dur="1.35s"
                      begin={`${delay}ms`}
                      repeatCount="1"
                      fill="freeze"
                      keyPoints="0;1"
                      keyTimes="0;1"
                      calcMode="linear"
                    >
                      <mpath href={`#${uid}-p${index}-${tick}`} />
                    </animateMotion>
                    {packet.label}
                  </text>
                ) : null}
              </g>
            );
          })}
          {nodes.map((node) => {
            const glow =
              node.tone === "active"
                ? "#86efac"
                : node.tone === "warn"
                  ? "#fdba74"
                  : node.tone === "mute"
                    ? "#e2e8f0"
                    : "#fffdf8";
            return (
              <g key={node.id} transform={`translate(${node.x} ${node.y})`} style={{ color: KIND_COLOR[node.kind] }}>
                <circle r="5.2" fill={glow} opacity="0.95" />
                <g transform="scale(0.28)">
                  <DeviceGlyph kind={node.kind} />
                </g>
                <text y="8.2" textAnchor="middle" fontSize="2.8" fontWeight="700" fill="#1f2937">
                  {node.label}
                </text>
                <text y="11.2" textAnchor="middle" fontSize="2.2" fill="#6b7280">
                  {node.role}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {visual.chips && visual.chips.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {visual.chips.map((chip) => (
            <span
              key={`${chip.label}-${chip.value}`}
              className="rounded-full bg-white px-3 py-1 text-xs font-semibold ring-1 ring-foreground/10"
            >
              {chip.label}: <span className="font-mono">{chip.value}</span>
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
