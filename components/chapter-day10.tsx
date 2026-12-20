"use client";

import { LabDrillLink } from "@/components/lab-drill-link";
import { CostBench, DrBench, RidBench } from "@/components/day10-labs";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { day10Chapter } from "@/lib/i18n/day10-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay10() {
  const { locale } = useLocale();
  const c = day10Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-ospf-basics" src="/figures/ospf-basics.jpg" alt={c.ospfAlt} caption={c.ospfCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="ospf" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.ospfTitle}</h2>
        <p className="max-w-2xl leading-8">{c.ospfBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.factHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.factRows.map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="text-xl font-bold">{c.costTitle}</h3>
        <p className="max-w-2xl leading-8">{c.costBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.costHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.costRows.map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl leading-8">{c.costNote}</p>
        <CostBench />
      </section>

      <section id="rid" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.ridTitle}</h2>
        <p className="max-w-2xl leading-8">{c.ridBody}</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {c.ridCards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <Note tone="exam" title="Router ID">
          {c.ridTrap}
        </Note>
        <p className="max-w-2xl leading-8">{c.pidNote}</p>
        <RidBench />
      </section>

      <section id="neighbor" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.neighborTitle}</h2>
        <p className="max-w-2xl leading-8">{c.neighborBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.matchHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.matchRows.map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Figure id="fig-ospf-neighbors" src="/figures/ospf-neighbors.jpg" alt={c.neighborAlt} caption={c.neighborCaption} />
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.stateTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.state}</p>
        </div>
        <h3 className="text-xl font-bold">{c.drTitle}</h3>
        <p className="max-w-2xl leading-8">{c.drBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.drCards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <DrBench />
        <Note tone="trap" title={c.trapTitle}>
          {c.trap}
        </Note>
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <LabDrillLink day={10} />
        <div className="grid gap-3 sm:grid-cols-2">
          {c.cliCards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <p className="font-mono text-sm font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="quiz" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Flashcards day="day10" />
        <Quiz day="day10" />
      </section>
    </article>
  );
}
