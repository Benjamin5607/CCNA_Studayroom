"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Mode = "unicast" | "broadcast";
type Kind = "hub" | "switch" | "router";
type HostId = "A" | "B" | "C" | "D";

const HOSTS: { id: HostId; x: number }[] = [
  { id: "A", x: 48 },
  { id: "B", x: 122 },
  { id: "C", x: 218 },
  { id: "D", x: 292 },
];

const META: Record<
  Kind,
  {
    layer: string;
    title: string;
    metaphor: string;
    tint: string;
    collision: string;
    broadcast: string;
  }
> = {
  hub: {
    layer: "1계층 · Physical",
    title: "허브",
    metaphor: "메아리 상자. 들은 신호를 모든 포트로 반복한다.",
    tint: "var(--hub)",
    collision: "충돌 도메인 1",
    broadcast: "브로드캐스트 도메인 1",
  },
  switch: {
    layer: "2계층 · Data Link",
    title: "스위치",
    metaphor: "교통 정리. MAC을 보고 필요한 포트로만 보낸다.",
    tint: "var(--sw)",
    collision: "충돌 도메인 4 (포트마다)",
    broadcast: "브로드캐스트 도메인 1",
  },
  router: {
    layer: "3계층 · Network",
    title: "라우터",
    metaphor: "우체국이자 경계. IP로 네트워크를 잇고 함성은 막는다.",
    tint: "var(--rtr)",
    collision: "충돌 도메인 4 (포트마다)",
    broadcast: "브로드캐스트 도메인 2",
  },
};

function outputs(kind: Kind, mode: Mode, known: boolean): Set<HostId> {
  if (kind === "hub") return new Set(["A", "B", "C", "D"]);
  if (kind === "switch") {
    if (mode === "broadcast" || !known) return new Set(["B", "C", "D"]);
    return new Set(["C"]);
  }
  if (mode === "broadcast") return new Set(["B"]);
  return new Set(["C"]);
}

function blurb(kind: Kind, mode: Mode, known: boolean): string {
  if (kind === "hub") {
    return mode === "unicast"
      ? "A가 C에게만 말하려 해도 허브는 목적지를 보지 않는다. B, C, D까지 같은 신호를 받는다. 네 대가 도로 하나를 나눠 쓰므로 동시에 말하면 부딪힌다."
      : "함성도 마찬가지다. 허브는 유니캐스트와 브로드캐스트를 구분하지 못하고, 둘 다 모든 포트로 반복한다.";
  }
  if (kind === "switch") {
    if (mode === "broadcast") {
      return "목적지 MAC이 FF:FF:FF:FF:FF:FF이면 들어온 포트를 뺀 모든 포트로 나간다. 같은 층의 함성은 여전히 모두에게 닿는다. 충돌 도메인은 포트마다 나뉜 채다.";
    }
    if (!known) {
      return "C의 MAC을 아직 모른다. 들어온 포트를 제외한 모든 포트로 플러딩하고, 프레임의 출발지 MAC(PC-A)은 1번 포트에 기록한다.";
    }
    return "테이블에 C가 3번 포트로 있다. 프레임은 그 포트로만 나간다. B와 D의 링크는 조용하다.";
  }
  if (mode === "broadcast") {
    return "A의 함성은 네트워크 A에만 머문다. 라우터는 브로드캐스트를 네트워크 B로 넘기지 않는다. C와 D는 듣지 못한다.";
  }
  return "목적지 IP가 다른 네트워크다. 라우터는 IP를 보고 C 쪽으로 패킷을 넘긴다. 건넌 뒤의 이더넷 헤더는 그 링크에 맞게 다시 붙는다.";
}

function Host({
  x,
  label,
  source,
  hot,
}: {
  x: number;
  label: string;
  source: boolean;
  hot: boolean;
}) {
  const stroke = source ? "#1e3a4c" : hot ? "#c2410c" : "#8a8175";
  const fill = source ? "#1e3a4c" : hot ? "#ffedd5" : "#fffdf8";
  return (
    <g transform={`translate(${x} 168)`}>
      <rect
        x={-16}
        y={0}
        width={32}
        height={22}
        rx={3}
        fill={fill}
        stroke={stroke}
        strokeWidth={source || hot ? 2 : 1.4}
      />
      <path d="M-10 22 H10 L7 27 H-7 Z" fill={stroke} />
      <text
        y={42}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill="#1d1a16"
      >
        {label}
      </text>
    </g>
  );
}

function Stage({
  kind,
  mode,
  known,
  sent,
}: {
  kind: Kind;
  mode: Mode;
  known: boolean;
  sent: boolean;
}) {
  const tint = META[kind].tint;
  const out = sent ? outputs(kind, mode, known) : new Set<HostId>();
  const deviceY = 46;

  return (
    <svg
      viewBox="0 0 340 230"
      className="h-auto w-full"
      role="img"
      aria-label={
        kind === "hub"
          ? "허브 하나에 PC 네 대가 연결되어 있고, 충돌 도메인과 브로드캐스트 도메인이 각각 하나다."
          : kind === "switch"
            ? "스위치에 PC 네 대가 연결되어 있다. 충돌 도메인은 포트마다 나뉘고 브로드캐스트 도메인은 하나다."
            : "라우터 왼쪽에 네트워크 A, 오른쪽에 네트워크 B가 있다. 브로드캐스트 도메인은 두 개다."
      }
    >
      {kind === "router" ? (
        <>
          <ellipse cx="85" cy="156" rx="78" ry="62" fill="#534dbd" opacity="0.1" />
          <ellipse cx="255" cy="156" rx="78" ry="62" fill="#534dbd" opacity="0.1" />
          <line
            x1="170"
            y1="108"
            x2="170"
            y2="214"
            stroke="#534dbd"
            strokeDasharray="3 4"
            strokeWidth="1.5"
          />
        </>
      ) : (
        <ellipse
          cx="170"
          cy="148"
          rx="156"
          ry="78"
          fill="#534dbd"
          opacity="0.1"
        />
      )}
      {kind === "hub" ? (
        <ellipse
          cx="170"
          cy="148"
          rx="148"
          ry="70"
          fill="none"
          stroke="#e07d2f"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
      ) : (
        HOSTS.map((host) => (
          <rect
            key={host.id}
            x={host.x - 28}
            y={150}
            width={56}
            height={62}
            rx={12}
            fill="none"
            stroke="#e07d2f"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
        ))
      )}
      {HOSTS.map((host) => {
        const active = sent && (host.id === "A" || out.has(host.id));
        return (
          <line
            key={host.id}
            x1="170"
            y1={deviceY + 28}
            x2={host.x}
            y2="168"
            stroke={active ? tint : "#cbbba6"}
            strokeWidth={active ? 3.2 : 1.8}
            strokeLinecap="round"
            className={active ? "cable-flow" : undefined}
          />
        );
      })}
      <rect
        x="128"
        y={deviceY}
        width="84"
        height="32"
        rx="7"
        fill={tint}
      />
      {[0, 1, 2, 3].map((port) => (
        <rect
          key={port}
          x={138 + port * 16}
          y={deviceY + 22}
          width="10"
          height="6"
          rx="1"
          fill="#fffdf8"
          opacity="0.9"
        />
      ))}
      <text
        x="170"
        y={deviceY + 16}
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#fffdf8"
      >
        {META[kind].title}
      </text>
      {HOSTS.map((host) => (
        <Host
          key={host.id}
          x={host.x}
          label={`PC-${host.id}`}
          source={sent && host.id === "A"}
          hot={sent && out.has(host.id) && host.id !== "A"}
        />
      ))}
      {kind === "router" ? (
        <>
          <text x="85" y="118" textAnchor="middle" fontSize="11" fill="#534dbd" fontWeight="700">
            네트워크 A
          </text>
          <text x="255" y="118" textAnchor="middle" fontSize="11" fill="#534dbd" fontWeight="700">
            네트워크 B
          </text>
        </>
      ) : null}
    </svg>
  );
}

const DRILLS = [
  {
    id: "d1",
    q: "4포트 허브에 PC 4대. 충돌 도메인과 브로드캐스트 도메인은?",
    a: "1개, 1개. 허브는 둘 다 나누지 않는다.",
  },
  {
    id: "d2",
    q: "24포트 스위치, VLAN은 기본 1개. 충돌과 브로드캐스트는?",
    a: "충돌 24, 브로드캐스트 1. 포트마다 충돌이 갈라지고 함성은 스위치 전체로 퍼진다.",
  },
  {
    id: "d3",
    q: "라우터 인터페이스 3개가 서로 다른 네트워크다. 브로드캐스트 도메인은?",
    a: "3개. 인터페이스 하나당 브로드캐스트 도메인 하나다.",
  },
  {
    id: "d4",
    q: "스위치 두 대를 케이블 하나로 잇고 VLAN은 양쪽 다 하나뿐이다. 브로드캐스트 도메인은?",
    a: "1개. 스위치는 브로드캐스트를 다음 스위치로 전달한다. 장비가 두 대여도 도메인은 하나다.",
  },
];

export function DeviceLab() {
  const [mode, setMode] = useState<Mode>("unicast");
  const [known, setKnown] = useState(true);
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  function retell(next: { mode?: Mode; known?: boolean }) {
    if (next.mode) setMode(next.mode);
    if (typeof next.known === "boolean") setKnown(next.known);
    setSent(false);
  }

  return (
    <div id="fig-lab" className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl bg-secondary/70 p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant={mode === "unicast" ? "default" : "outline"}
            onClick={() => retell({ mode: "unicast" })}
          >
            유니캐스트 · A에서 C로
          </Button>
          <Button
            type="button"
            variant={mode === "broadcast" ? "default" : "outline"}
            onClick={() => retell({ mode: "broadcast" })}
          >
            브로드캐스트 · A의 함성
          </Button>
        </div>
        <label className="flex items-center gap-2 text-sm text-foreground">
          <input
            type="checkbox"
            className="size-4 accent-[#128f98]"
            checked={known}
            disabled={mode === "broadcast"}
            onChange={(event) => retell({ known: event.target.checked })}
          />
          스위치가 PC-C의 MAC을 이미 안다
        </label>
        <Button type="button" onClick={() => setSent(true)}>
          보내기
        </Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {(["hub", "switch", "router"] as Kind[]).map((kind) => (
          <Card key={kind} className="gap-0 bg-paper py-0 ring-foreground/10">
            <div className="px-4 py-3 text-white" style={{ background: META[kind].tint }}>
              <p className="text-xs font-medium tracking-wide text-white/80">
                {META[kind].layer}
              </p>
              <p className="font-heading text-xl font-bold">{META[kind].title}</p>
              <p className="pb-1 text-sm leading-5 text-white/90">{META[kind].metaphor}</p>
            </div>
            <CardContent className="space-y-3 pt-3">
              <Stage kind={kind} mode={mode} known={known} sent={sent} />
              <p className="min-h-16 text-sm leading-6 text-foreground" aria-live="polite">
                {sent
                  ? blurb(kind, mode, known)
                  : "아직 조용하다. 보라색 면이 브로드캐스트 도메인, 주황 점선이 충돌 도메인이다. 보내기를 누르면 같은 문장이 장비마다 다르게 움직인다."}
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-[#e07d2f] text-[#9a4e10]">
                  {META[kind].collision}
                </Badge>
                <Badge variant="outline" className="border-[#534dbd] text-[#534dbd]">
                  {META[kind].broadcast}
                </Badge>
              </div>
              {kind === "switch" ? (
                <table className="w-full text-left text-xs">
                  <caption className="mb-1 text-left font-medium text-muted-foreground">
                    MAC 주소 테이블
                  </caption>
                  <thead>
                    <tr className="text-muted-foreground">
                      <th className="py-1 font-medium">포트</th>
                      <th className="py-1 font-medium">MAC</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-border">
                      <td className="py-1">1</td>
                      <td className="py-1">{sent ? "PC-A" : "비어 있음"}</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="py-1">3</td>
                      <td className="py-1">
                        {known ? "PC-C" : sent ? "아직 모름 → 플러딩" : "비어 있음"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {DRILLS.map((drill) => (
          <div key={drill.id} className="rounded-xl bg-secondary/80 px-3 py-3">
            <p className="text-sm leading-6">{drill.q}</p>
            {open === drill.id ? (
              <p className="mt-2 text-sm leading-6 font-medium">{drill.a}</p>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={() => setOpen(drill.id)}
              >
                정답 보기
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
