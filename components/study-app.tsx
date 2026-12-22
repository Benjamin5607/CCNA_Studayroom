"use client";

import type { ReactNode } from "react";
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Chapter } from "@/components/chapter";
import { PrintDrills, runChapterPrint } from "@/components/print-drills";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { shellCopy } from "@/lib/i18n/shell";
import { useLocale, type Locale } from "@/lib/locale";
import { progressStore } from "@/lib/progress";

function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const { setLocale } = useLocale();
  const options: { id: Locale; name: string }[] = [
    { id: "ko", name: "한국어" },
    { id: "en", name: "English" },
  ];
  return (
    <div role="group" aria-label={label} className="flex gap-1">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={locale === option.id}
          onClick={() => setLocale(option.id)}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            locale === option.id ? "bg-[#9a4e10] text-white" : "bg-paper text-foreground"
          }`}
        >
          {option.name}
        </button>
      ))}
    </div>
  );
}

export function StudyApp({
  day = "day1",
  children,
}: {
  day?: "day1" | "day2" | "day3" | "day4" | "day5" | "day6" | "day7" | "day8" | "day9" | "day10" | "day11" | "day12";
  children?: ReactNode;
}) {
  const { locale } = useLocale();
  const copy = shellCopy(locale);
  const page = copy[day];
  const [printing, setPrinting] = useState(false);
  const sheetHref = {
    day1: "/day/1/sheet",
    day2: "/day/2/sheet",
    day3: "/day/3/sheet",
    day4: "/day/4/sheet",
    day5: "/day/5/sheet",
    day6: "/day/6/sheet",
    day7: "/day/7/sheet",
    day8: "/day/8/sheet",
    day9: "/day/9/sheet",
    day10: "/day/10/sheet",
    day11: "/day/11/sheet",
    day12: "/day/12/sheet",
  }[day];
  const store = progressStore(day);
  const seen = useSyncExternalStore(store.subscribe, store.getSeen, store.getServerSeen);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = page.title;
  }, [locale, page.title]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            store.markSeen(entry.target.id);
          }
        }
      },
      { threshold: 0.28 },
    );
    for (const section of page.sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [page.sections, store]);

  const progress = Math.round((seen.length / page.sections.length) * 100);

  return (
    <div className="min-h-screen">
      <a
        href="#open"
        className="no-print sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-3 focus:py-2"
      >
        {copy.skip}
      </a>
      <div className="study-shell mx-auto grid max-w-6xl gap-8 px-4 py-5 sm:px-6 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:px-8 lg:py-8">
        <aside className="no-print hidden lg:block">
          <div className="sticky top-6 space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9a4e10]">CCNA 200-301</p>
              <p className="text-lg font-bold">{page.kicker}</p>
            </div>
            <nav aria-label={copy.daysNav} className="flex flex-wrap gap-2">
              {copy.days.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    item.id === day ? "bg-primary text-primary-foreground" : "bg-paper"
                  }`}
                  aria-current={item.id === day ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <Link href={sheetHref} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
                {copy.worksheet}
              </Link>
              <Link href="/lab" className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
                {copy.lab}
              </Link>
              <button
                type="button"
                disabled={printing}
                onClick={() => {
                  void runChapterPrint();
                }}
                className="rounded-full bg-paper px-3 py-1 text-sm font-semibold disabled:opacity-60"
              >
                {printing ? copy.printSheet.waiting : copy.print}
              </button>
            </nav>
            <LanguageSwitch locale={locale} label={copy.language} />
            <Progress value={progress} aria-label={copy.progress}>
              <span className="text-xs text-muted-foreground">
                {copy.sectionCount(seen.length, page.sections.length)}
              </span>
            </Progress>
            <nav aria-label={copy.toc} className="flex flex-col gap-1">
              {page.sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm hover:bg-paper"
                >
                  <span
                    className={`grid size-5 place-items-center rounded-full text-[11px] font-bold ${
                      seen.includes(section.id)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </span>
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>
        <main className="min-w-0">
          <div className="no-print sticky top-0 z-20 -mx-4 mb-5 border-b border-border/80 bg-desk/95 px-4 py-3 backdrop-blur lg:hidden">
            <div className="mb-2 flex items-center justify-between gap-2 text-sm">
              <p className="font-bold">{page.short}</p>
              <p className="text-muted-foreground">
                {seen.length} / {page.sections.length}
              </p>
            </div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <nav aria-label={copy.daysNav} className="flex flex-wrap gap-2">
                {copy.days.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${
                      item.id === day ? "bg-primary text-primary-foreground" : "bg-paper"
                    }`}
                    aria-current={item.id === day ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href={sheetHref} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
                  {copy.worksheet}
                </Link>
                <Link href="/lab" className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
                  {copy.lab}
                </Link>
                <button
                  type="button"
                  disabled={printing}
                  onClick={() => {
                    void runChapterPrint();
                  }}
                  className="rounded-full bg-paper px-3 py-1 text-sm font-semibold disabled:opacity-60"
                >
                  {printing ? copy.printSheet.waiting : copy.print}
                </button>
              </nav>
              <LanguageSwitch locale={locale} label={copy.language} />
            </div>
            <nav aria-label={copy.toc} className="flex gap-2 overflow-x-auto pb-1">
              {page.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${
                    seen.includes(section.id) ? "bg-primary text-primary-foreground" : "bg-paper"
                  }`}
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
          {children ?? <Chapter />}
          <PrintDrills day={day} onBusy={setPrinting} />
          <div className="no-print mt-10 flex justify-end">
            <Button type="button" variant="ghost" onClick={() => store.clearSeen()}>
              {copy.clear}
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
