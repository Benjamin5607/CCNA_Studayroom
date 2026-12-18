"use client";

import { CodeLab } from "@/components/code-lab";
import { BandBench, DeployBench, LockBench } from "@/components/day8-labs";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { day8WlcLab } from "@/lib/cli-labs/day8-wlc";
import { day8Chapter } from "@/lib/i18n/day8-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay8() {
  const { locale } = useLocale();
  const c = day8Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-wlan-rf" src="/figures/wlan-rf-security.jpg" alt={c.rfAlt} caption={c.rfCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="rf" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.rfTitle}</h2>
        <p className="max-w-2xl leading-8">{c.rfBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.bandHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.bandRows.map((row) => (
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
        <BandBench />
      </section>

      <section id="arch" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.archTitle}</h2>
        <p className="max-w-2xl leading-8">{c.archBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.apTypes.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <Figure id="fig-wlan-capwap" src="/figures/wlan-capwap.jpg" alt={c.archAlt} caption={c.archCaption} />
        <h3 className="text-xl font-bold">{c.capwapTitle}</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.capwap.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <h3 className="text-xl font-bold">{c.deployTitle}</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {c.deploy.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <DeployBench />
      </section>

      <section id="sec" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.secTitle}</h2>
        <p className="max-w-2xl leading-8">{c.secBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[28rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.secCompareHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.secCompareRows.map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{row[0]}</td>
                  <td className="px-3 py-3">{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <LockBench />
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.joinTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.join}</p>
        </div>
        <Note tone="trap" title={c.trapTitle}>
          {c.trap}
        </Note>
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <CodeLab spec={day8WlcLab} />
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
        <Flashcards day="day8" />
        <Quiz day="day8" />
      </section>
    </article>
  );
}
