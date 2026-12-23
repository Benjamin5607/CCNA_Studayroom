"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale";

export type BenchItem = {
  id: string;
  label: { ko: string; en: string };
  line: { ko: string; en: string };
};

export function PressBench({ hint, items }: { hint: { ko: string; en: string }; items: BenchItem[] }) {
  const { locale } = useLocale();
  const [pick, setPick] = useState(items[0]?.id ?? "");
  const current = items.find((item) => item.id === pick) ?? items[0];
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{hint[locale]}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === pick}
            onClick={() => setPick(item.id)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item.id === pick ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {item.label[locale]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {current?.line[locale]}
      </p>
    </div>
  );
}
