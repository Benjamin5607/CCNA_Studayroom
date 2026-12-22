"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { reviewLines, reviewQuestions } from "@/lib/day12-review";
import { useLocale } from "@/lib/locale";

const LETTERS = ["A", "B", "C", "D"] as const;

export function Day12Review() {
  const { locale } = useLocale();
  const lines = reviewLines[locale];
  const [picked, setPicked] = useState<(number | null)[]>(() => reviewQuestions.map(() => null));
  const [graded, setGraded] = useState(false);
  const copy =
    locale === "en"
      ? {
          linesTitle: "Ten miss lines",
          quizTitle: "Five English exam items",
          quizHint: "Choose A–D, then grade. Answers stay hidden until you grade.",
          grade: "Grade these five",
          reset: "Try again",
          needAll: "Answer every item before grading.",
          score: (n: number) => `Score ${n} / ${reviewQuestions.length}`,
          correct: "Correct",
          missed: "Missed",
        }
      : {
          linesTitle: "오답 핵심 10줄",
          quizTitle: "실전 영문 5문항",
          quizHint: "A–D를 고른 뒤 채점한다. 채점 전에는 정답이 보이지 않는다.",
          grade: "다섯 문항 채점",
          reset: "다시 풀기",
          needAll: "채점하려면 다섯 문항을 모두 고른다.",
          score: (n: number) => `점수 ${n} / ${reviewQuestions.length}`,
          correct: "맞음",
          missed: "틀림",
        };

  const answered = picked.every((value) => value !== null);
  const score = reviewQuestions.reduce((sum, question, index) => sum + (picked[index] === question.answer ? 1 : 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold">{copy.linesTitle}</h3>
        <ol className="mt-3 grid gap-3">
          {lines.map((line, index) => (
            <li key={line} className="flex gap-3 rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-sm font-bold tabular-nums">
                {index + 1}
              </span>
              <p className="text-sm leading-7">{line}</p>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="text-xl font-bold">{copy.quizTitle}</h3>
        <p className="mt-2 text-sm leading-7 text-foreground/80">{copy.quizHint}</p>
        <ol className="mt-4 space-y-4">
          {reviewQuestions.map((question, qIndex) => (
            <li key={question.id} className="rounded-2xl bg-paper p-4 ring-1 ring-foreground/10 sm:p-5">
              <p className="whitespace-pre-wrap font-semibold leading-7">
                Q{qIndex + 1}. {question.prompt}
              </p>
              <div className="mt-3 grid gap-2" role="group" aria-label={`Q${qIndex + 1}`}>
                {question.choices.map((choice, cIndex) => {
                  const isPicked = picked[qIndex] === cIndex;
                  const isAnswer = cIndex === question.answer;
                  const tone = !graded
                    ? isPicked
                      ? "border-foreground bg-secondary"
                      : ""
                    : isAnswer
                      ? "border-emerald-800 bg-emerald-100 text-emerald-950"
                      : isPicked
                        ? "border-red-800 bg-red-100 text-red-950"
                        : "";
                  return (
                    <button
                      key={choice}
                      type="button"
                      disabled={graded}
                      onClick={() =>
                        setPicked((current) => current.map((value, index) => (index === qIndex ? cIndex : value)))
                      }
                      className={`min-h-11 rounded-xl border border-border px-3 py-3 text-left text-sm leading-6 ${tone}`}
                    >
                      <span className="mr-2 font-semibold">{LETTERS[cIndex]}.</span>
                      {choice}
                    </button>
                  );
                })}
              </div>
              {graded ? (
                <p className="mt-3 text-sm leading-7">
                  <span className="font-semibold">
                    {picked[qIndex] === question.answer ? copy.correct : copy.missed}
                    {" · "}
                    {LETTERS[question.answer]}
                  </span>
                  <span className="mt-1 block">{question.why[locale]}</span>
                </p>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {graded ? (
            <>
              <p className="text-lg font-bold tabular-nums">{copy.score(score)}</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setPicked(reviewQuestions.map(() => null));
                  setGraded(false);
                }}
              >
                {copy.reset}
              </Button>
            </>
          ) : (
            <Button type="button" disabled={!answered} onClick={() => setGraded(true)}>
              {answered ? copy.grade : copy.needAll}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
