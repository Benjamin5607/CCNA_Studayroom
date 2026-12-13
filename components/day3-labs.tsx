"use client";

import { useState } from "react";
import { useLocale, type Locale } from "@/lib/locale";

const PREFIXES = [24, 25, 26, 27, 28, 29, 30] as const;

function blockCopy(locale: Locale) {
  const ko = {
    hint: "CIDR을 누르면 192.168.10.75가 어느 조각인지 계산된다",
    host: "호스트 192.168.10.75",
    network: "네트워크 ID",
    broadcast: "브로드캐스트",
    usable: "가용 범위",
    count: "가용 호스트",
    mask: "마스크",
  };
  const en = {
    hint: "Press a CIDR and see which slice holds 192.168.10.75",
    host: "Host 192.168.10.75",
    network: "Network ID",
    broadcast: "Broadcast",
    usable: "Usable range",
    count: "Usable hosts",
    mask: "Mask",
  };
  return locale === "en" ? en : ko;
}

export function BlockBench() {
  const { locale } = useLocale();
  const copy = blockCopy(locale);
  const [prefix, setPrefix] = useState<(typeof PREFIXES)[number]>(26);
  const block = 2 ** (32 - prefix);
  const network = Math.floor(75 / block) * block;
  const broadcast = network + block - 1;
  const mask = 256 - block;
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {PREFIXES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === prefix}
            onClick={() => setPrefix(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === prefix ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            /{item}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{copy.host}</p>
      <dl className="grid gap-2 text-sm sm:grid-cols-2" aria-live="polite">
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.mask}</dt>
          <dd className="font-semibold">255.255.255.{mask}</dd>
        </div>
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.count}</dt>
          <dd className="font-semibold">{block - 2}</dd>
        </div>
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.network}</dt>
          <dd className="font-semibold">192.168.10.{network}</dd>
        </div>
        <div className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-muted-foreground">{copy.broadcast}</dt>
          <dd className="font-semibold">192.168.10.{broadcast}</dd>
        </div>
        <div className="rounded-xl bg-secondary px-3 py-2 sm:col-span-2">
          <dt className="text-muted-foreground">{copy.usable}</dt>
          <dd className="font-semibold">192.168.10.{network + 1} ~ 192.168.10.{broadcast - 1}</dd>
        </div>
      </dl>
    </div>
  );
}

const SAMPLES = ["10.250.1.1", "172.16.5.5", "172.32.1.1", "172.15.10.1", "192.168.100.200", "127.0.0.1", "169.254.10.20", "224.0.0.5"] as const;

function classify(address: string, locale: Locale) {
  const ko: Record<string, string> = {
    "10.250.1.1": "사설이다. Class A의 10.0.0.0/8 안이다.",
    "172.16.5.5": "사설이다. 172.16부터 172.31까지만 Class B 사설이다.",
    "172.32.1.1": "공인이다. 172.32는 172.31을 넘어서 사설이 아니다.",
    "172.15.10.1": "공인이다. 172.15는 172.16보다 앞이라 사설이 아니다.",
    "192.168.100.200": "사설이다. 192.168.0.0/16 안이다.",
    "127.0.0.1": "루프백이다. 내 컴퓨터를 시험하는 주소이고 Class A 범위에서 빠져 있다.",
    "169.254.10.20": "APIPA다. DHCP가 주소를 못 줘서 PC가 임시로 만든 주소다.",
    "224.0.0.5": "멀티캐스트다. Class D이고 OSPF가 쓰는 예다. 사설 호스트 주소가 아니다.",
  };
  const en: Record<string, string> = {
    "10.250.1.1": "Private. It sits inside Class A's 10.0.0.0/8.",
    "172.16.5.5": "Private. Class B private is only 172.16 through 172.31.",
    "172.32.1.1": "Public. 172.32 is past 172.31, so it is not private.",
    "172.15.10.1": "Public. 172.15 is before 172.16, so it is not private.",
    "192.168.100.200": "Private. It sits inside 192.168.0.0/16.",
    "127.0.0.1": "Loopback. It tests this computer, and it is left out of the Class A range.",
    "169.254.10.20": "APIPA. DHCP could not hand out an address, so the PC made a temporary one.",
    "224.0.0.5": "Multicast. Class D, the OSPF example. It is not a private host address.",
  };
  return (locale === "en" ? en : ko)[address];
}

export function PrivateBench() {
  const { locale } = useLocale();
  const [address, setAddress] = useState<(typeof SAMPLES)[number]>("172.32.1.1");
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{locale === "en" ? "Press an address" : "주소를 누르면 종류가 나온다"}</p>
      <div className="flex flex-wrap gap-2">
        {SAMPLES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === address}
            onClick={() => setAddress(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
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

const ORDER = ["sales", "dev", "link"] as const;

export function VlsmBench() {
  const { locale } = useLocale();
  const labels = locale === "en"
    ? { sales: "Sales 50 → /26, 0–63", dev: "Dev 20 → /27, 64–95", link: "Link 2 → /30, 96–99", hint: "Largest group first", wrong: "Cut the larger group before this one." }
    : { sales: "영업 50명 → /26, 0~63", dev: "개발 20명 → /27, 64~95", link: "링크 2개 → /30, 96~99", hint: "인원이 많은 조각부터", wrong: "이 조각보다 큰 부서를 먼저 자른다." };
  const [done, setDone] = useState<string[]>([]);
  const [wrong, setWrong] = useState(false);
  function press(id: (typeof ORDER)[number]) {
    if (id !== ORDER[done.length]) {
      setWrong(true);
      return;
    }
    setWrong(false);
    setDone((value) => [...value, id]);
  }
  const note = wrong ? labels.wrong : done.length ? labels[done[done.length - 1] as (typeof ORDER)[number]] : labels.hint;
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{labels.hint}</p>
      <div className="flex flex-wrap gap-2">
        {ORDER.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={done.includes(id)}
            onClick={() => press(id)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              done.includes(id) ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {labels[id]}
          </button>
        ))}
        <button type="button" onClick={() => { setDone([]); setWrong(false); }} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold ring-1 ring-foreground/10">
          {locale === "en" ? "Reset" : "다시"}
        </button>
      </div>
      <p className="min-h-8 text-sm leading-7" aria-live="polite">{note}</p>
    </div>
  );
}
