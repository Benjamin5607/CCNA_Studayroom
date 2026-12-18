"use client";

import { CodeLab } from "@/components/code-lab";
import { DiscoverBench, LacpBench, MatchBench, PagpQuick } from "@/components/day7-labs";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { day7SwitchLab } from "@/lib/cli-labs/day7-switch";
import { day7Chapter } from "@/lib/i18n/day7-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay7() {
  const { locale } = useLocale();
  const c = day7Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-etherchannel" src="/figures/etherchannel.jpg" alt={c.etherAlt} caption={c.etherCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="ether" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.etherTitle}</h2>
        <p className="max-w-2xl leading-8">{c.etherBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.etherEffects.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <h3 className="text-xl font-bold">{c.modesTitle}</h3>
        <p className="max-w-2xl leading-8">{c.modesBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.modesHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.modesRows.map((row) => (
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
        <LacpBench />
        <PagpQuick />
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.matchTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.match}</p>
        </div>
        <MatchBench />
      </section>

      <section id="cdp" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.cdpTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cdpBody}</p>
        <Figure id="fig-cdp-lldp" src="/figures/cdp-lldp.jpg" alt={c.cdpAlt} caption={c.cdpCaption} />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[32rem] bg-paper text-left text-sm">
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
        <DiscoverBench />
        <Note tone="trap" title={c.securityTitle}>
          {c.security}
        </Note>
        <Note tone="trap" title={c.trapTitle}>
          {c.trap}
        </Note>
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <CodeLab spec={day7SwitchLab} />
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
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Flashcards day="day7" />
        <Quiz day="day7" />
      </section>
    </article>
  );
}
