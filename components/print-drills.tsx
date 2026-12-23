"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { shellCopy } from "@/lib/i18n/shell";
import { useLocale, type Locale } from "@/lib/locale";
import { lessons, worksheetApiBase, type SheetDay } from "@/lib/worksheet/lesson";

const PRINT_COUNT = 25;

type Choice = { key: string; ko: string; en: string };
type Drill = {
  id: string;
  day?: string;
  source: "bank" | "drill";
  stem: { ko: string; en: string };
  choices: Choice[];
  answer: string[];
  why: { ko: string; en: string };
};

type SheetPayload = {
  ok?: boolean;
  day?: string;
  questions?: Drill[];
};

const sheetDayOf = {
  day1: "1",
  day2: "2",
  day3: "3",
  day4: "4",
  day5: "5",
  day6: "6",
  day7: "7",
  day8: "8",
  day9: "9",
  day10: "10",
  day11: "11",
  day12: "12",
  day13: "13",
  day14: "14",
  day15: "15",
  day16: "16",
  day17: "17",
  day18: "18",
  day19: "19",
  day20: "20",
  day21: "21",
} as const;

let printHandler: (() => Promise<void>) | null = null;

export function setChapterPrintHandler(handler: (() => Promise<void>) | null) {
  printHandler = handler;
}

export async function runChapterPrint() {
  if (printHandler) await printHandler();
  else window.print();
}

function line(field: { ko: string; en: string }, locale: Locale) {
  return field[locale] || field.ko;
}

function waitForFigures() {
  const images = [...document.querySelectorAll("figure img")].filter(
    (node): node is HTMLImageElement => node instanceof HTMLImageElement,
  );
  const pending = images.map(
    (img) =>
      new Promise<void>((resolve) => {
        const finish = () => resolve();
        img.loading = "eager";
        if (img.complete && img.naturalWidth > 0) {
          finish();
          return;
        }
        const timer = window.setTimeout(finish, 8000);
        const done = () => {
          window.clearTimeout(timer);
          finish();
        };
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
        const src = img.getAttribute("src");
        if (!src) done();
      }),
  );
  return Promise.all(pending);
}

function pick(pool: Drill[]) {
  const copy = [...pool];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy.slice(0, PRINT_COUNT);
}

async function loadPool(day: SheetDay, signal: AbortSignal) {
  const lesson = lessons[day];
  const stored = window.localStorage.getItem("ccna-study-key") || "";
  const response = await fetch(`${worksheetApiBase()}/api/worksheet`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(stored ? { "X-Study-Key": stored } : {}),
    },
    body: JSON.stringify({
      day,
      seed: `${Date.now()}-${Math.random()}`,
      lesson: { ko: lesson.bullets.ko, en: lesson.bullets.en },
    }),
    signal,
  });
  const body = (await response.json()) as SheetPayload;
  const questions = body.questions ?? [];
  const otherDay = questions.some((question) => question.day && question.day !== day);
  if (!response.ok || !body.ok || body.day !== day || otherDay || questions.length < PRINT_COUNT) {
    throw new Error("worksheet");
  }
  return questions;
}

export function PrintDrills({
  day,
  onBusy,
}: {
  day: keyof typeof sheetDayOf;
  onBusy: (busy: boolean) => void;
}) {
  const { locale } = useLocale();
  const copy = shellCopy(locale).printSheet;
  const sheetDay = sheetDayOf[day];
  const poolRef = useRef<Drill[]>([]);
  const [picked, setPicked] = useState<Drill[]>([]);

  useEffect(() => {
    poolRef.current = [];
    setPicked([]);
    const controller = new AbortController();
    loadPool(sheetDay, controller.signal)
      .then((questions) => {
        poolRef.current = questions;
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
      });
    return () => controller.abort();
  }, [sheetDay]);

  useEffect(() => {
    function onBeforePrint() {
      if (poolRef.current.length < PRINT_COUNT) return;
      flushSync(() => setPicked(pick(poolRef.current)));
    }
    window.addEventListener("beforeprint", onBeforePrint);
    return () => window.removeEventListener("beforeprint", onBeforePrint);
  }, []);

  useEffect(() => {
    setChapterPrintHandler(async () => {
      const figures = waitForFigures();
      if (poolRef.current.length < PRINT_COUNT) {
        onBusy(true);
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 70000);
        try {
          poolRef.current = await loadPool(sheetDay, controller.signal);
        } catch {
          poolRef.current = [];
        } finally {
          window.clearTimeout(timer);
          onBusy(false);
        }
      }
      await figures;
      window.print();
    });
    return () => setChapterPrintHandler(null);
  }, [onBusy, sheetDay]);

  if (picked.length < PRINT_COUNT) return null;

  return (
    <section className="print-only print-practice mt-10" data-day={sheetDay}>
      <h2 className="text-2xl font-bold">{copy.title}</h2>
      <p className="mt-2 text-sm leading-6">{copy.how}</p>
      <ol className="mt-4 list-none space-y-4 pl-0">
        {picked.map((question, index) => (
          <li key={question.id} className="question">
            <p className="font-semibold">
              {index + 1}. {line(question.stem, locale)}
            </p>
            <ul className="mt-1 list-none space-y-0.5 pl-4">
              {question.choices.map((choice) => (
                <li key={choice.key}>
                  {choice.key}. {line(choice, locale)}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <section className="answer-key mt-10 border-t border-foreground/15 pt-6">
        <h2 className="text-lg font-bold">{copy.answers}</h2>
        <ol className="mt-3 list-none space-y-2 pl-0 text-sm">
          {picked.map((question, index) => (
            <li key={`${question.id}-key`} className="question">
              <span className="font-semibold">
                {index + 1}. {question.answer.join(", ")}
              </span>
              <span className="ml-2">{question.source === "bank" ? copy.bank : copy.notes}</span>
              <span className="mt-0.5 block">{line(question.why, locale)}</span>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
