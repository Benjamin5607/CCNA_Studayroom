"use client";

import { CodeLab } from "@/components/code-lab";
import { CostBench, GuardBench, RootBench } from "@/components/day6-labs";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { day6StpLab } from "@/lib/cli-labs/day6-stp";
import { day6Chapter } from "@/lib/i18n/day6-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay6() {
  const { locale } = useLocale();
  const c = day6Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-stp-loop" src="/figures/stp-loop.jpg" alt={c.loopAlt} caption={c.loopCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="loop" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.loopTitle}</h2>
        <p className="max-w-2xl leading-8">{c.loopBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.loopEffects.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="elect" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.electTitle}</h2>
        <p className="max-w-2xl leading-8">{c.electBody}</p>
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.rootTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.root}</p>
        </div>
        <RootBench />
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.rpTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.rp}</p>
        </div>
        <h3 className="text-xl font-bold">{c.costTitle}</h3>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[28rem] bg-paper text-left text-sm">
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
                    <td key={cell} className={`px-3 py-3 ${index === 0 ? "font-semibold" : "font-mono"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CostBench />
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.dpTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.dp}</p>
        </div>
      </section>

      <section id="rstp" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.rstpTitle}</h2>
        <p className="max-w-2xl leading-8">{c.rstpBody}</p>
        <Figure id="fig-stp-rstp" src="/figures/stp-rstp.jpg" alt={c.rstpAlt} caption={c.rstpCaption} />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.compareHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.compareRows.map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${cell}`} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.portfastTitle}</h3>
            <p className="mt-2 text-sm leading-7">{c.portfast}</p>
          </div>
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.bpduguardTitle}</h3>
            <p className="mt-2 text-sm leading-7">{c.bpduguard}</p>
          </div>
        </div>
        <GuardBench />
        <Note tone="trap" title={c.trapTitle}>
          {c.trap}
        </Note>
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <CodeLab spec={day6StpLab} />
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
        <Flashcards day="day6" />
        <Quiz day="day6" />
      </section>
    </article>
  );
}
