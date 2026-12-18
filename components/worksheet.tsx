"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { lessons, worksheetApiBase, type SheetDay } from "@/lib/worksheet/lesson";
import { memorizeByDay } from "@/lib/worksheet/memorize";
import { useLocale, type Locale } from "@/lib/locale";

type Choice = { key: string; ko: string; en: string };
type SheetQuestion = {
  id: string;
  day?: string;
  source: "bank" | "drill";
  stem: { ko: string; en: string };
  choices: Choice[];
  answer: string[];
  why: { ko: string; en: string };
};

type SheetPayload = {
  ok: boolean;
  day?: string;
  pickedBy?: "nvidia" | "shuffle";
  model?: string | null;
  summary?: { ko: string; en: string };
  questions?: SheetQuestion[];
  error?: string;
  code?: string;
  message?: string;
  accessKeyRequired?: boolean;
};

const chrome = {
  ko: {
    back: "교재로",
    draw: "다시 뽑기",
    print: "인쇄",
    loading: "연습문제 50개를 고르는 중",
    failed: "이번 세트를 가져오지 못했다. 다시 뽑기를 누른다.",
    keyLabel: "Study access key",
    saveKey: "키 저장",
    name: "이름",
    date: "날짜",
    score: "맞은 개수",
    lesson: "외울 코드",
    summary: "한 줄 메모",
    lab: "실습 시뮬레이터",
    labHint: "CLI 실습은 학습지와 분리된 /lab 에서 한다.",
    practice: "연습문제",
    answers: "정답과 짧은 이유",
    bank: "문제 은행",
    notes: "오늘 자료",
    nvidia: "NVIDIA가 이번 50문제를 골랐다.",
    shuffle: "문제 풀에서 이번 50문제를 골랐다.",
    how: "보기에서 하나를 동그라미 한다. 두 개 이상이면 모두 표시한다.",
  },
  en: {
    back: "Back to the notes",
    draw: "Draw again",
    print: "Print",
    loading: "Picking 50 practice problems",
    failed: "This set did not arrive. Press draw again.",
    keyLabel: "Study access key",
    saveKey: "Save key",
    name: "Name",
    date: "Date",
    score: "Correct",
    lesson: "Code to memorize",
    summary: "One-line note",
    lab: "Lab Simulator",
    labHint: "CLI practice lives in /lab, separate from this sheet.",
    practice: "Practice",
    answers: "Answers and a short reason",
    bank: "Question bank",
    notes: "Today's notes",
    nvidia: "NVIDIA picked these 50 problems.",
    shuffle: "These 50 problems were picked from the pool.",
    how: "Circle one choice. If more than one answer is right, mark every one.",
  },
} as const;

function text(field: { ko: string; en: string }, locale: Locale) {
  return field[locale] || field.ko;
}

export function Worksheet({ day }: { day: SheetDay }) {
  const { locale, setLocale } = useLocale();
  const copy = chrome[locale];
  const lesson = lessons[day];
  const [draw, setDraw] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [payload, setPayload] = useState<SheetPayload | null>(null);
  const [needsKey, setNeedsKey] = useState(false);
  const [keyDraft, setKeyDraft] = useState(() =>
    typeof window === "undefined" ? "" : window.localStorage.getItem("ccna-study-key") || "",
  );

  useEffect(() => {
    const stored = window.localStorage.getItem("ccna-study-key") || "";
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 70000);
    fetch(`${worksheetApiBase()}/api/worksheet`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(stored ? { "X-Study-Key": stored } : {}),
      },
      body: JSON.stringify({
        day,
        seed: `${Date.now()}-${draw}`,
        lesson: { ko: lesson.bullets.ko, en: lesson.bullets.en },
      }),
      signal: controller.signal,
    })
      .then(async (response) => {
        const body = (await response.json()) as SheetPayload;
        const otherDay = (body.questions || []).some((question) => question.day && question.day !== day);
        if (!response.ok || !body.ok || !body.questions || body.questions.length < 50 || body.day !== day || otherDay) {
          setNeedsKey(Boolean(body.accessKeyRequired || body.code === "INVALID_STUDY_KEY"));
          setPayload(body);
          setStatus("error");
          return;
        }
        setNeedsKey(false);
        setPayload(body);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStatus("error");
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [day, draw, lesson.bullets.en, lesson.bullets.ko]);

  const questions = payload?.questions ?? [];
  const summary = payload?.summary ? text(payload.summary, locale) : lesson.bullets[locale].slice(0, 4).join(" ");

  return (
    <div className="min-h-screen bg-desk text-foreground">
      <div className="no-print sticky top-0 z-20 border-b border-border/80 bg-desk/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-2">
          <Link href={day === "1" ? "/" : `/day/${day}`} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
            {copy.back}
          </Link>
          <div role="group" aria-label={locale === "en" ? "Language" : "언어"} className="flex gap-1">
            {(
              [
                ["ko", "한국어"],
                ["en", "English"],
              ] as const
            ).map(([id, name]) => (
              <button
                key={id}
                type="button"
                aria-pressed={locale === id}
                onClick={() => setLocale(id)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  locale === id ? "bg-[#9a4e10] text-white" : "bg-paper"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setStatus("loading");
              setDraw((value) => value + 1);
            }}
            className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground"
          >
            {copy.draw}
          </button>
          <Link href="/lab" className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
            {copy.lab}
          </Link>
          <button type="button" onClick={() => window.print()} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
            {copy.print}
          </button>
        </div>
        {needsKey ? (
          <form
            className="mx-auto mt-2 flex max-w-3xl gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              window.localStorage.setItem("ccna-study-key", keyDraft.trim());
              setStatus("loading");
              setDraw((value) => value + 1);
            }}
          >
            <input
              value={keyDraft}
              onChange={(event) => setKeyDraft(event.target.value)}
              aria-label={copy.keyLabel}
              className="min-w-0 flex-1 rounded-full bg-paper px-3 py-1 text-sm ring-1 ring-foreground/15"
            />
            <button type="submit" className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
              {copy.saveKey}
            </button>
          </form>
        ) : null}
      </div>

      <article className="sheet mx-auto max-w-3xl bg-paper px-5 py-8 text-[15px] leading-7 sm:px-8">
        <header className="border-b border-foreground/15 pb-4">
          <p className="text-xs font-semibold tracking-wide text-[#9a4e10]">CCNA 200-301 · {locale === "en" ? `Day ${day}` : `${day}일차`}</p>
          <h1 className="mt-1 text-3xl font-bold">{text(lesson.title, locale)}</h1>
          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
            <p>
              {copy.name} ____________
            </p>
            <p>
              {copy.date} ____________
            </p>
            <p>
              {copy.score} ______ / 50
            </p>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="text-lg font-bold">{copy.lesson}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{copy.labHint}</p>
          <div className="mt-3 space-y-4">
            {memorizeByDay[day].map((block) => (
              <div key={block.title.ko} className="break-inside-avoid rounded-xl bg-secondary/50 p-3">
                <h3 className="font-bold">{text(block.title, locale)}</h3>
                <p className="mt-1 text-sm leading-6">{text(block.note, locale)}</p>
                <pre className="mt-2 overflow-x-auto rounded-lg bg-[#1c241c] px-3 py-2 font-mono text-xs leading-5 text-[#d7e7d0]">
                  {block.code}
                </pre>
              </div>
            ))}
          </div>
          <table className="mt-4 w-full text-left text-sm">
            <tbody>
              {lesson.rows[locale].map(([name, value]) => (
                <tr key={name} className="border-t border-foreground/10">
                  <th className="py-1.5 pr-3 font-semibold">{name}</th>
                  <td className="py-1.5">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-bold">{copy.summary}</h2>
          <p className="mt-2">
            {status === "ready"
              ? summary
              : memorizeByDay[day].map((block) => text(block.note, locale)).join(" ")}
          </p>
          {status === "ready" && payload?.pickedBy ? (
            <p className="mt-2 text-sm text-muted-foreground">{payload.pickedBy === "nvidia" ? copy.nvidia : copy.shuffle}</p>
          ) : null}
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-bold">{copy.practice}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{copy.how}</p>
          {status === "loading" ? <p className="mt-4">{copy.loading}</p> : null}
          {status === "error" ? <p className="mt-4">{payload?.message || copy.failed}</p> : null}
          {status === "ready" ? (
            <ol className="mt-4 space-y-4">
              {questions.map((question, index) => (
                <li key={question.id} className="question break-inside-avoid">
                  <p className="font-semibold">
                    {index + 1}. {text(question.stem, locale)}
                  </p>
                  <ul className="mt-1 space-y-0.5 pl-4">
                    {question.choices.map((choice) => (
                      <li key={choice.key}>
                        {choice.key}. {text(choice, locale)}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          ) : null}
        </section>

        {status === "ready" ? (
          <section className="answer-key mt-10 border-t border-foreground/15 pt-6">
            <h2 className="text-lg font-bold">{copy.answers}</h2>
            <ol className="mt-3 space-y-2 text-sm">
              {questions.map((question, index) => (
                <li key={`${question.id}-key`} className="break-inside-avoid">
                  <span className="font-semibold">
                    {index + 1}. {question.answer.join(", ")}
                  </span>
                  <span className="ml-2 text-muted-foreground">{question.source === "bank" ? copy.bank : copy.notes}</span>
                  <span className="mt-0.5 block">{text(question.why, locale)}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </article>
    </div>
  );
}
