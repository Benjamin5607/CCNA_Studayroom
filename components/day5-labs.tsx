"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale";

const PORTS = ["access", "trunk", "native"] as const;

function portCopy(locale: "ko" | "en") {
  if (locale === "en") {
    return {
      hint: "Press a port role",
      access: "Access",
      trunk: "Trunk",
      native: "Native",
      lines: {
        access: "One data VLAN. No 802.1Q tag on the frame. PCs plug in here.",
        trunk: "Many VLANs on one cable. A 4-byte 802.1Q tag rides after the source MAC. Max frame 1522.",
        native: "On a trunk, this VLAN alone rides untagged. Default is VLAN 1. Both ends must match.",
      },
    };
  }
  return {
    hint: "포트 역할을 누르면 꼬리표 규칙이 나온다",
    access: "Access",
    trunk: "Trunk",
    native: "Native",
    lines: {
      access: "Data VLAN 하나. 프레임에 802.1Q 꼬리표가 없다. PC가 꽂히는 자리다.",
      trunk: "한 선에 여러 VLAN. Source MAC 뒤에 4바이트 802.1Q 꼬리표. 최대 프레임 1522.",
      native: "트렁크에서만 Untagged로 가는 반. 기본은 VLAN 1. 양쪽이 같아야 한다.",
    },
  };
}

export function PortBench() {
  const { locale } = useLocale();
  const [role, setRole] = useState<(typeof PORTS)[number]>("access");
  const copy = portCopy(locale);
  const labels = { access: copy.access, trunk: copy.trunk, native: copy.native };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {PORTS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === role}
            onClick={() => setRole(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === role ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[role]}
      </p>
    </div>
  );
}

type Mode = "trunk" | "desirable" | "auto" | "access";

const MODES: Mode[] = ["trunk", "desirable", "auto", "access"];

function dtpResult(left: Mode, right: Mode): "Trunk" | "Access" | "Broken" {
  if (left === "access" || right === "access") {
    if (left === "trunk" || right === "trunk") return "Broken";
    return "Access";
  }
  if (left === "auto" && right === "auto") return "Access";
  return "Trunk";
}

export function DtpBench() {
  const { locale } = useLocale();
  const [left, setLeft] = useState<Mode>("auto");
  const [right, setRight] = useState<Mode>("auto");
  const result = dtpResult(left, right);
  const copy =
    locale === "en"
      ? {
          hint: "Pick both sides. auto + auto stays Access.",
          left: "Switch 1",
          right: "Switch 2",
          result: "Result",
          note: {
            Trunk: "A trunk forms.",
            Access: "Both wait, or an access side wins. No trunk.",
            Broken: "trunk facing access breaks the link.",
          }[result],
        }
      : {
          hint: "양쪽 모드를 고른다. auto + auto는 Access로 남는다.",
          left: "스위치 1",
          right: "스위치 2",
          result: "결과",
          note: {
            Trunk: "트렁크가 된다.",
            Access: "둘 다 기다리거나 Access 쪽이 이겨 트렁크가 안 된다.",
            Broken: "trunk와 access가 만나면 통신이 깨진다.",
          }[result],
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
          <div key={label} className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground">{label}</p>
            <div className="flex flex-wrap gap-2">
              {MODES.map((mode) => (
                <button
                  key={`${label}-${mode}`}
                  type="button"
                  aria-pressed={mode === value}
                  onClick={() => setValue(mode)}
                  className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                    mode === value ? "bg-primary text-primary-foreground" : "bg-secondary"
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
        <p className="font-semibold">
          {copy.result}: {result}
        </p>
        <p className="mt-1 leading-7">{copy.note}</p>
      </div>
    </div>
  );
}

const METHODS = ["roas", "svi"] as const;

export function RouteBench() {
  const { locale } = useLocale();
  const [method, setMethod] = useState<(typeof METHODS)[number]>("roas");
  const copy =
    locale === "en"
      ? {
          hint: "Press a joining method",
          roas: "Router-on-a-Stick",
          svi: "L3 SVI",
          lines: {
            roas: "One trunk to the router. Subinterfaces need encapsulation dot1q before the IP. Parent g0/0 needs no shutdown.",
            svi: "No external router. interface vlan 10 and 20. Global ip routing must be on.",
          },
        }
      : {
          hint: "잇는 방법을 누르면 필수 줄이 나온다",
          roas: "Router-on-a-Stick",
          svi: "L3 SVI",
          lines: {
            roas: "라우터로 트렁크 한 줄. 서브인터페이스는 encapsulation dot1q를 IP보다 먼저. 부모 g0/0은 no shutdown.",
            svi: "외부 라우터 없음. interface vlan 10·20. 전역 ip routing이 켜져 있어야 한다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {METHODS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === method}
            onClick={() => setMethod(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === method ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {item === "roas" ? copy.roas : copy.svi}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[method]}
      </p>
    </div>
  );
}
