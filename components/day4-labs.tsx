"use client";

import { useState } from "react";
import { useLocale, type Locale } from "@/lib/locale";

const FULL = [
  "2001:0DB8:0000:0000:0000:0000:0000:0001",
  "2001:0DB8:0000:0000:00A0:0000:0000:0005",
  "2001:0DB8:0000:0001:0000:0000:0000:0001",
] as const;

function dropLeading(address: string) {
  return address
    .split(":")
    .map((part) => {
      const trimmed = part.replace(/^0+/, "");
      return trimmed === "" ? "0" : trimmed;
    })
    .join(":");
}

function collapseZeros(address: string) {
  const parts = address.split(":");
  let bestStart = -1;
  let bestLength = 0;
  let index = 0;
  while (index < parts.length) {
    if (parts[index] !== "0") {
      index += 1;
      continue;
    }
    let end = index;
    while (end < parts.length && parts[end] === "0") end += 1;
    const length = end - index;
    if (length > bestLength) {
      bestLength = length;
      bestStart = index;
    }
    index = end;
  }
  if (bestLength < 2 || bestStart < 0) return address;
  const left = parts.slice(0, bestStart).join(":");
  const right = parts.slice(bestStart + bestLength).join(":");
  if (!left && !right) return "::";
  if (!left) return `::${right}`;
  if (!right) return `${left}::`;
  return `${left}::${right}`;
}

export function ShortenBench() {
  const { locale } = useLocale();
  const [address, setAddress] = useState<(typeof FULL)[number]>(FULL[0]);
  const dropped = dropLeading(address);
  const short = collapseZeros(dropped);
  const copy = locale === "en"
    ? { hint: "Press a full address", lead: "Leading zeros dropped", once: "One ::", warn: ":: is used once. A second one cannot be restored." }
    : { hint: "줄이기 전 주소를 누르면 두 규칙이 순서대로 적용된다", lead: "앞자리 0을 뺀 뒤", once: ":: 한 번", warn: ":: 는 한 번만 쓴다. 두 번이면 어느 쪽이 길었는지 복원할 수 없다." };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-col gap-2">
        {FULL.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === address}
            onClick={() => setAddress(item)}
            className={`rounded-full px-3 py-1 text-left font-mono text-xs font-semibold sm:text-sm ${
              item === address ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <dl className="grid gap-2 text-sm" aria-live="polite">
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.lead}</dt>
          <dd className="font-mono font-semibold">{dropped}</dd>
        </div>
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.once}</dt>
          <dd className="font-mono font-semibold">{short}</dd>
        </div>
      </dl>
      <p className="text-sm leading-7">{copy.warn}</p>
    </div>
  );
}

const TYPES = ["2001:DB8::1", "FD12:3456::1", "FE80::1", "FF02::1", "FF02::2", "::1", "::"] as const;

function classify(address: (typeof TYPES)[number], locale: Locale) {
  const ko: Record<(typeof TYPES)[number], string> = {
    "2001:DB8::1": "Global Unicast다. 2000::/3이라 2 또는 3으로 시작한다. 2001:DB8::/32는 문서와 시험의 예다.",
    "FD12:3456::1": "Unique Local이다. FC00::/7이고 실무는 FD로 시작한다. 집과 회사 안이고 인터넷으로 바로 나가지 못한다.",
    "FE80::1": "Link-Local이다. FE80::/10, 같은 선에서만 통한다. IPv4의 169.254와 닮았고 라우터를 넘지 못한다.",
    "FF02::1": "멀티캐스트다. 이 링크의 모든 노드. IPv4 브로드캐스트가 하던 일을 한다.",
    "FF02::2": "멀티캐스트다. 이 링크의 모든 라우터. SLAAC의 RS가 여기를 부른다.",
    "::1": "루프백이다. ::1/128, IPv4의 127.0.0.1. ping ::1은 나 자신을 본다.",
    "::": "미지정 주소다. ::/128, 아직 주소가 없다. 기본 경로는 끝이 다른 ::/0이다.",
  };
  const en: Record<(typeof TYPES)[number], string> = {
    "2001:DB8::1": "Global unicast. 2000::/3, so it starts with 2 or 3. 2001:DB8::/32 is the documentation and exam example.",
    "FD12:3456::1": "Unique local. FC00::/7, and in practice it starts with FD. Home and office, and it does not walk onto the internet.",
    "FE80::1": "Link-local. FE80::/10, this link only. It is the cousin of 169.254 and it does not cross a router.",
    "FF02::1": "Multicast. Every node on this link. The job IPv4 broadcast used to do.",
    "FF02::2": "Multicast. Every router on this link. SLAAC's RS is sent here.",
    "::1": "Loopback. ::1/128, the cousin of 127.0.0.1. ping ::1 talks to yourself.",
    "::": "Unspecified. ::/128 means no address yet. The default route is ::/0, which is not the same ending.",
  };
  return (locale === "en" ? en : ko)[address];
}

export function TypeBench() {
  const { locale } = useLocale();
  const [address, setAddress] = useState<(typeof TYPES)[number]>("FE80::1");
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{locale === "en" ? "Press an address" : "주소를 누르면 종류가 나온다"}</p>
      <div className="flex flex-wrap gap-2">
        {TYPES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === address}
            onClick={() => setAddress(item)}
            className={`rounded-full px-3 py-1 font-mono text-sm font-semibold ${
              item === address ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="min-h-12 text-sm leading-7" aria-live="polite">
        {classify(address, locale)}
      </p>
    </div>
  );
}

const FLIP: Record<string, string> = {
  "0": "2",
  "1": "3",
  "2": "0",
  "3": "1",
  "4": "6",
  "5": "7",
  "6": "4",
  "7": "5",
  "8": "A",
  "9": "B",
  A: "8",
  B: "9",
  C: "E",
  D: "F",
  E: "C",
  F: "D",
};

const MACS = ["00:11:22:33:44:55", "AA:BB:CC:11:22:33"] as const;

function eui64(mac: string) {
  const hex = mac.replace(/:/g, "").toUpperCase();
  const head = hex.slice(0, 6);
  const tail = hex.slice(6);
  const pairs = (value: string) => value.match(/.{2}/g)?.join(":") ?? value;
  const inserted = `${pairs(head)}:FF:FE:${pairs(tail)}`;
  const flat = `${head}FFFE${tail}`;
  const second = flat[1] ?? "0";
  const flipped = `${flat[0]}${FLIP[second] ?? second}${flat.slice(2)}`;
  const groups = flipped.match(/.{4}/g)?.join(":") ?? flipped;
  return { split: `${pairs(head)} | ${pairs(tail)}`, inserted, second, pair: FLIP[second] ?? second, groups };
}

export function EuiBench() {
  const { locale } = useLocale();
  const [mac, setMac] = useState<(typeof MACS)[number]>(MACS[0]);
  const built = eui64(mac);
  const copy = locale === "en"
    ? { hint: "Press a MAC", split: "Split", middle: "FF:FE in the middle", flip: `Flip the second digit ${built.second} ↔ ${built.pair}` }
    : { hint: "MAC을 누르면 세 단계가 나온다", split: "반으로 가르기", middle: "가운데 FF:FE", flip: `두 번째 글자 ${built.second} ↔ ${built.pair}` };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {MACS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === mac}
            onClick={() => setMac(item)}
            className={`rounded-full px-3 py-1 font-mono text-sm font-semibold ${
              item === mac ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <dl className="grid gap-2 text-sm" aria-live="polite">
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.split}</dt>
          <dd className="font-mono font-semibold">{built.split}</dd>
        </div>
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.middle}</dt>
          <dd className="font-mono font-semibold">{built.inserted}</dd>
        </div>
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.flip}</dt>
          <dd className="font-mono font-semibold">{built.groups}</dd>
        </div>
      </dl>
    </div>
  );
}
