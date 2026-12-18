"use client";

import { CodeLab } from "@/components/code-lab";
import { EuiBench, ShortenBench, TypeBench } from "@/components/day4-labs";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { day4Ipv6Lab } from "@/lib/cli-labs/day4-ipv6";
import { day4Chapter } from "@/lib/i18n/day4-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay4() {
  const { locale } = useLocale();
  const c = day4Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-ipv6-types" src="/figures/ipv6-addresses.jpg" alt={c.addressAlt} caption={c.addressCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="shorten" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.shortenTitle}</h2>
        <p className="max-w-2xl leading-8">{c.shortenBody}</p>
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.rule1Title}</h3>
          <p className="mt-2 text-sm leading-7">{c.rule1}</p>
        </div>
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.rule2Title}</h3>
          <p className="mt-2 text-sm leading-7">{c.rule2}</p>
        </div>
        <Note tone="exam" title={c.exampleTitle}>{c.example}</Note>
        <ShortenBench />
        <Note tone="trap" title={c.shortenTrapTitle}>{c.shortenTrap}</Note>
      </section>

      <section id="types" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.typesTitle}</h2>
        <p className="max-w-2xl leading-8">{c.typesBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.typeHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.typeRows.map(([name, prefix, twin, point]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{prefix}</td>
                  <td className="px-3 py-3">{twin}</td>
                  <td className="px-3 py-3">{point}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TypeBench />
        <h3 className="text-xl font-bold">{c.multiTitle}</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.multicast.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="slaac" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.euiTitle}</h2>
        <p className="max-w-2xl leading-8">{c.euiBody}</p>
        <Figure id="fig-eui64" src="/figures/ipv6-eui64.jpg" alt={c.euiAlt} caption={c.euiCaption} />
        <div className="grid gap-3 md:grid-cols-3">
          {c.steps.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <Note tone="keep" title={c.pairTitle}>{c.pair}</Note>
        <p className="max-w-2xl leading-8">{c.pairExample}</p>
        <EuiBench />
        <h3 className="pt-2 text-xl font-bold">{c.ndpTitle}</h3>
        <p className="max-w-2xl leading-8">{c.ndpBody}</p>
        <div className="grid gap-3 md:grid-cols-3">
          {c.ndp.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <CodeLab spec={day4Ipv6Lab} />
        <div className="grid gap-3 md:grid-cols-2">
          {c.cliCards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="quiz" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Flashcards day="day4" />
        <Quiz day="day4" />
      </section>
    </article>
  );
}
