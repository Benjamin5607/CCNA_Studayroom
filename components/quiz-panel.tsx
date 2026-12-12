"use client";

import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { cards, questions } from "@/lib/day1";
import { progressStore } from "@/lib/progress";

export function Flashcards({ deck = cards }: { deck?: typeof cards }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = deck[index];

  return (
    <div>
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        className="min-h-40 w-full rounded-2xl bg-paper px-5 py-6 text-left ring-1 ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        aria-pressed={flipped}
      >
        <p className="text-xs font-semibold tracking-wide text-muted-foreground">
          {flipped ? "뒷면" : "앞면"} · {index + 1} / {deck.length}
        </p>
        <p className="mt-3 text-lg leading-8 font-semibold">
          {flipped ? card.back : card.front}
        </p>
      </button>
      <div className="mt-3 flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setFlipped(false);
            setIndex((value) => (value + deck.length - 1) % deck.length);
          }}
        >
          이전 카드
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setFlipped(false);
            setIndex((value) => (value + 1) % deck.length);
          }}
        >
          다음 카드
        </Button>
      </div>
    </div>
  );
}

export function Quiz({
  bank = questions,
  day = "day1",
  scoreLabel = "1일차 점수",
  perfect = "이번 라운드를 모두 맞혔다. 도메인 개수와 PDU 이름만 내일 한 번 더 말하면 된다.",
  again = "틀린 문항의 해설이 오늘 장의 핵심이다. 오답만 다시 풀면 그 문장이 남는다.",
}: {
  bank?: typeof questions;
  day?: string;
  scoreLabel?: string;
  perfect?: string;
  again?: string;
}) {
  const store = progressStore(day);
  const fullDeck = bank.map((_, index) => index);
  const [deck, setDeck] = useState<number[]>(fullDeck);
  const [cursor, setCursor] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const best = useSyncExternalStore(store.subscribe, store.getBest, store.getServerBest);

  const question = bank[deck[cursor]];
  const total = deck.length;

  function choose(choice: number) {
    if (picked !== null || done) return;
    setPicked(choice);
    if (choice === question.answer) {
      setCorrect((value) => value + 1);
    } else {
      setMissed((value) => [...value, deck[cursor]]);
    }
  }

  function next() {
    if (cursor + 1 >= total) {
      const score = correct;
      setDone(true);
      if (deck.length === bank.length) {
        store.saveBest(score);
      }
      return;
    }
    setCursor((value) => value + 1);
    setPicked(null);
  }

  function retry(onlyWrong: boolean) {
    const nextDeck = onlyWrong && missed.length > 0 ? missed : fullDeck;
    setDeck(nextDeck);
    setCursor(0);
    setPicked(null);
    setCorrect(0);
    setMissed([]);
    setDone(false);
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-paper p-5 ring-1 ring-foreground/10">
        <p className="text-sm text-muted-foreground">{scoreLabel}</p>
        <p className="mt-1 text-4xl font-bold tabular-nums">
          {correct}
          <span className="text-xl font-semibold text-muted-foreground"> / {total}</span>
        </p>
        <p className="mt-3 text-sm leading-6">
          {correct === total ? perfect : again}
        </p>
        {best !== null ? (
          <p className="mt-2 text-sm text-muted-foreground">이 브라우저에서 가장 높았던 점수 {best} / {total}</p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" onClick={() => retry(false)}>
            처음부터 다시
          </Button>
          {missed.length > 0 ? (
            <Button type="button" variant="outline" onClick={() => retry(true)}>
              오답만 다시
            </Button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-paper p-4 ring-1 ring-foreground/10 sm:p-5">
      <p className="text-sm text-muted-foreground">
        {cursor + 1} / {total}
        <span className="ml-3">맞힌 개수 {correct}</span>
      </p>
      <h3 className="mt-2 text-lg leading-7 font-bold">{question.prompt}</h3>
      <div className="mt-4 grid gap-2" role="group" aria-label="보기">
        {question.choices.map((choice, index) => {
          const revealed = picked !== null;
          const isAnswer = index === question.answer;
          const isPicked = index === picked;
          return (
            <Button
              key={choice}
              type="button"
              variant="outline"
              className={`h-auto min-h-11 justify-start px-3 py-3 text-left leading-6 whitespace-normal ${
                revealed && isAnswer
                  ? "border-emerald-800 bg-emerald-100 text-emerald-950 disabled:opacity-100"
                  : revealed && isPicked
                    ? "border-red-800 bg-red-100 text-red-950 disabled:opacity-100"
                    : ""
              }`}
              disabled={revealed}
              onClick={() => choose(index)}
            >
              <span className="mr-2 font-semibold tabular-nums">{index + 1}.</span>
              {choice}
            </Button>
          );
        })}
      </div>
      {picked !== null ? (
        <div className="mt-4">
          <p className="text-sm leading-7">{question.why}</p>
          <Button type="button" className="mt-3" onClick={next}>
            {cursor + 1 === total ? "점수 보기" : "다음 문제"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
