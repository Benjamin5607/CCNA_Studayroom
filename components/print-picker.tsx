"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Chapter } from "@/components/chapter";
import { ChapterDay2 } from "@/components/chapter-day2";
import { ChapterDay3 } from "@/components/chapter-day3";
import { ChapterDay4 } from "@/components/chapter-day4";
import { ChapterDay5 } from "@/components/chapter-day5";
import { ChapterDay6 } from "@/components/chapter-day6";
import { ChapterDay7 } from "@/components/chapter-day7";
import { ChapterDay8 } from "@/components/chapter-day8";
import { ChapterDay9 } from "@/components/chapter-day9";
import { ChapterDay10 } from "@/components/chapter-day10";
import { ChapterDay11 } from "@/components/chapter-day11";
import { ChapterDay12 } from "@/components/chapter-day12";
import { LateChapter } from "@/components/late-chapter";
import { PrintDrills } from "@/components/print-drills";
import { shellCopy } from "@/lib/i18n/shell";
import type { LateDay } from "@/lib/late-days";
import { useLocale } from "@/lib/locale";

const DAYS = [
  "day1",
  "day2",
  "day3",
  "day4",
  "day5",
  "day6",
  "day7",
  "day8",
  "day9",
  "day10",
  "day11",
  "day12",
  "day13",
  "day14",
  "day15",
  "day16",
  "day17",
  "day18",
  "day19",
  "day20",
  "day21",
] as const;

type DayId = (typeof DAYS)[number];

function ChapterFor({ day }: { day: DayId }) {
  if (day === "day1") return <Chapter />;
  if (day === "day2") return <ChapterDay2 />;
  if (day === "day3") return <ChapterDay3 />;
  if (day === "day4") return <ChapterDay4 />;
  if (day === "day5") return <ChapterDay5 />;
  if (day === "day6") return <ChapterDay6 />;
  if (day === "day7") return <ChapterDay7 />;
  if (day === "day8") return <ChapterDay8 />;
  if (day === "day9") return <ChapterDay9 />;
  if (day === "day10") return <ChapterDay10 />;
  if (day === "day11") return <ChapterDay11 />;
  if (day === "day12") return <ChapterDay12 />;
  return <LateChapter day={day as LateDay} />;
}

export function PrintPicker() {
  const { locale } = useLocale();
  const copy = shellCopy(locale);
  const [selected, setSelected] = useState<DayId[]>([]);
  const [busy, setBusy] = useState(false);
  const chosen = useMemo(() => DAYS.filter((day) => selected.includes(day)), [selected]);

  function toggle(day: DayId) {
    setSelected((current) => (current.includes(day) ? current.filter((item) => item !== day) : [...current, day]));
  }

  async function printSelected() {
    if (chosen.length === 0) return;
    setBusy(true);
    await new Promise((resolve) => window.setTimeout(resolve, 12000));
    window.print();
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="no-print space-y-4 rounded-[28px] bg-paper p-5 ring-1 ring-foreground/10">
        <p className="text-sm font-semibold text-[#9a4e10]">CCNA 200-301</p>
        <h1 className="text-3xl font-bold">{locale === "en" ? "Print selected days" : "고른 일차 인쇄"}</h1>
        <p className="max-w-2xl leading-7 text-foreground/80">
          {locale === "en"
            ? "Check the days you need, then print them together. Mock-exam review stays off the printout."
            : "필요한 일차를 고른 뒤 한 번에 인쇄한다. 모의 오답 복습은 인쇄에서 빠진다."}
        </p>
        <div className="flex flex-wrap gap-2">
          {copy.days.map((item) => {
            const day = item.id as DayId;
            const on = selected.includes(day);
            return (
              <button
                key={day}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(day)}
                className={`rounded-full px-3 py-1 text-sm font-semibold ${on ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={chosen.length === 0 || busy}
            onClick={() => void printSelected()}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            {busy ? copy.printSheet.waiting : locale === "en" ? "Print selected days" : "선택한 일차 인쇄"}
          </button>
          <Link href="/" className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold">
            {locale === "en" ? "Back to notes" : "교재로"}
          </Link>
        </div>
      </div>

      <div className="mt-8 space-y-16">
        {chosen.map((day) => (
          <div key={day} className="print-day">
            <ChapterFor day={day} />
            <PrintDrills day={day} onBusy={setBusy} />
          </div>
        ))}
      </div>
    </div>
  );
}
