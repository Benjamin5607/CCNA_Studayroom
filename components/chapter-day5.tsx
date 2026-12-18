"use client";

import { CodeLab } from "@/components/code-lab";
import { DtpBench, PortBench, RouteBench } from "@/components/day5-labs";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { day5VlanLab } from "@/lib/cli-labs/day5-vlan";
import { day5Chapter } from "@/lib/i18n/day5-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay5() {
  const { locale } = useLocale();
  const c = day5Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-vlan-trunk" src="/figures/vlan-trunk.jpg" alt={c.trunkAlt} caption={c.trunkCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="vlan" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.vlanTitle}</h2>
        <p className="max-w-2xl leading-8">{c.vlanBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.vlanEffects.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <h3 className="text-xl font-bold">{c.rangeTitle}</h3>
        <p className="max-w-2xl leading-8">{c.rangeBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.rangeRows.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <Note tone="trap" title={c.vlanTrapTitle}>
          {c.vlanTrap}
        </Note>
      </section>

      <section id="ports" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.portsTitle}</h2>
        <p className="max-w-2xl leading-8">{c.portsBody}</p>
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.accessTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.access}</p>
        </div>
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.trunkTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.trunk}</p>
        </div>
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.nativeTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.native}</p>
        </div>
        <PortBench />
        <h3 className="text-xl font-bold">{c.dtpTitle}</h3>
        <p className="max-w-2xl leading-8">{c.dtpBody}</p>
        <div className="grid gap-3">
          {c.dtpRows.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <p className="font-mono text-sm font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <DtpBench />
      </section>

      <section id="route" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.routeTitle}</h2>
        <p className="max-w-2xl leading-8">{c.routeBody}</p>
        <Figure id="fig-inter-vlan" src="/figures/inter-vlan.jpg" alt={c.interAlt} caption={c.interCaption} />
        <div className="grid gap-3">
          {c.routeRows.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7">{body}</p>
            </div>
          ))}
        </div>
        <RouteBench />
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <CodeLab spec={day5VlanLab} />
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
        <Flashcards day="day5" />
        <Quiz day="day5" />
      </section>
    </article>
  );
}
