"use client";

import { Day13Review } from "@/components/day13-review";
import { LabDrillLink } from "@/components/lab-drill-link";
import { PressBench } from "@/components/press-bench";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { lateChapter, type LateDay } from "@/lib/late-days";
import { useLocale } from "@/lib/locale";

export function LateChapter({ day }: { day: LateDay }) {
  const { locale } = useLocale();
  const c = lateChapter(day, locale);
  const dayNumber = Number(day.replace("day", ""));
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id={`fig-${day}`} src={c.figure} alt={c.mapAlt} caption={c.mapCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      {c.sections.map((section, index) => (
        <section key={section.id} id={section.id} className="space-y-4">
          <p className="text-xs font-bold tracking-wide text-muted-foreground">{String(index + 1).padStart(2, "0")}</p>
          <h2 className="text-3xl font-bold">{section.title}</h2>
          <p className="max-w-2xl leading-8">{section.body}</p>
          {section.table ? (
            <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
              <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
                <thead className="bg-secondary">
                  <tr>
                    {section.table.head.map((head) => (
                      <th key={head} className="px-3 py-2 font-semibold">
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-border">
                      {row.map((cell, cellIndex) => (
                        <td key={`${row[0]}-${cellIndex}`} className={`px-3 py-3 ${cellIndex === 0 ? "font-semibold" : ""}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {section.cards ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {section.cards.map(([title, body]) => (
                <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-7">{body}</p>
                </div>
              ))}
            </div>
          ) : null}
          {section.commands ? (
            <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{section.commands}</pre>
          ) : null}
          {section.bench ? <PressBench hint={section.bench.hint} items={section.bench.items} /> : null}
          {section.links ? (
            <ul className="grid gap-2">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a className="text-sm font-semibold text-[#9a4e10] underline" href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {section.id === "cli" ? <LabDrillLink day={dayNumber} /> : null}
        </section>
      ))}

      <Note tone="trap" title={c.trapTitle}>
        {c.trap}
      </Note>

      <section id="quiz" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">{String(c.sections.length + 1).padStart(2, "0")}</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Flashcards day={day} />
        <Quiz day={day} />
      </section>

      {day === "day13" ? (
        <section id="review" className="no-print space-y-4">
          <p className="text-xs font-bold tracking-wide text-muted-foreground">{String(c.sections.length + 2).padStart(2, "0")}</p>
          <h2 className="text-3xl font-bold">{c.reviewTitle}</h2>
          <p className="max-w-2xl leading-8">{c.reviewBody}</p>
          <p className="text-sm font-semibold text-[#9a4e10]">{c.reviewPrintNote}</p>
          <Day13Review />
        </section>
      ) : null}
    </article>
  );
}
