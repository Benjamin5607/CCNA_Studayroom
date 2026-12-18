"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale";

const BANDS = ["24", "5", "6"] as const;

export function BandBench() {
  const { locale } = useLocale();
  const [band, setBand] = useState<(typeof BANDS)[number]>("24");
  const copy =
    locale === "en"
      ? {
          hint: "Press a band",
          labels: { "24": "2.4 GHz", "5": "5 GHz", "6": "6 GHz" },
          lines: {
            "24": "Travels far and through walls, but only non-overlapping channels 1, 6, and 11. Crowded with Bluetooth and microwaves.",
            "5": "Much faster, shorter range, blocked by walls. 24+ non-overlapping channels and wide bonding (40/80/160).",
            "6": "Wi-Fi 6E/7 clean spectrum. Huge bandwidth and almost no legacy interference.",
          },
        }
      : {
          hint: "대역을 누르면 특성이 나온다",
          labels: { "24": "2.4 GHz", "5": "5 GHz", "6": "6 GHz" },
          lines: {
            "24": "멀리 가고 벽을 잘 뚫지만 비중첩은 1·6·11뿐. 블루투스·전자레인지와 붐빈다.",
            "5": "매우 빠르지만 짧게, 벽에 막힌다. 비중첩 24+개, 40/80/160 본딩.",
            "6": "Wi-Fi 6E/7의 깨끗한 대역. 초광대역, 레거시 간섭이 거의 없다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {BANDS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === band}
            onClick={() => setBand(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === band ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[band]}
      </p>
    </div>
  );
}

const DEPLOYS = ["central", "flex", "cloud"] as const;

export function DeployBench() {
  const { locale } = useLocale();
  const [mode, setMode] = useState<(typeof DEPLOYS)[number]>("flex");
  const copy =
    locale === "en"
      ? {
          hint: "Press a WLC placement",
          labels: { central: "Centralized", flex: "FlexConnect", cloud: "Cloud" },
          lines: {
            central: "WLC in the HQ data center. All AP traffic tunnels home. Stable enterprise default.",
            flex: "Branch APs stay under WLC when the WAN is up. If the WAN dies, Standalone local switching keeps the site online.",
            cloud: "Controller lives in the cloud (Meraki-style). Manage from a web dashboard.",
          },
        }
      : {
          hint: "배치를 누르면 역할이 나온다",
          labels: { central: "Centralized", flex: "FlexConnect", cloud: "Cloud" },
          lines: {
            central: "본사 DC의 WLC. 모든 AP 트래픽이 본사로 터널. 안정적인 엔터프라이즈 기본.",
            flex: "WAN이 살아 있으면 WLC가 관리. 끊기면 Standalone으로 지사가 로컬 스위칭해 산다.",
            cloud: "컨트롤러가 클라우드(Meraki형). 웹 대시보드로 관리한다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {DEPLOYS.map((item) => (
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

const LOCKS = ["wpa2", "wpa3", "psk", "ent"] as const;

export function LockBench() {
  const { locale } = useLocale();
  const [lock, setLock] = useState<(typeof LOCKS)[number]>("wpa3");
  const copy =
    locale === "en"
      ? {
          hint: "Press a lock",
          labels: { wpa2: "WPA2", wpa3: "WPA3", psk: "Personal", ent: "Enterprise" },
          lines: {
            wpa2: "AES-CCMP. Still common, but offline dictionary and KRACK-style attacks hurt it.",
            wpa3: "GCMP with SAE (Dragonfly). Stops guessing and adds forward secrecy.",
            psk: "One shared password for everyone — home and cafe.",
            ent: "Per-user 802.1X/EAP checked by RADIUS/AAA — company and campus.",
          },
        }
      : {
          hint: "자물쇠를 누르면 규칙이 나온다",
          labels: { wpa2: "WPA2", wpa3: "WPA3", psk: "Personal", ent: "Enterprise" },
          lines: {
            wpa2: "AES-CCMP. 흔하지만 오프라인 사전·KRACK류에 약하다.",
            wpa3: "GCMP + SAE(Dragonfly). 추측을 막고 forward secrecy를 준다.",
            psk: "비밀번호 하나 공유 — 집과 카페.",
            ent: "개인 802.1X/EAP를 RADIUS/AAA가 확인 — 회사와 캠퍼스.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {LOCKS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === lock}
            onClick={() => setLock(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === lock ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[lock]}
      </p>
    </div>
  );
}
