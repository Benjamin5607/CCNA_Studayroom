"use client";

import { ArpWalk, CableMatch, FaultBench, FramePlate, SwitchBench } from "@/components/day2-labs";
import { CodeLab } from "@/components/code-lab";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { day2SwitchingLab } from "@/lib/cli-labs/day2-switching";
import { day2Chapter } from "@/lib/i18n/day2-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay2() {
  const { locale } = useLocale();
  const c = day2Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-ethernet" src="/figures/ethernet-arp.jpg" alt={c.etherAlt} caption={c.etherCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="frame" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.frameTitle}</h2>
        <p className="max-w-2xl leading-8">{c.frameBody}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [c.ouiTitle, c.ouiBody],
            [c.nicTitle, c.nicBody],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <FramePlate />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.frameHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.frameRows.map(([name, size, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{size}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="exam" title={c.examTitle}>{c.exam}</Note>
        <Note tone="trap" title={c.trapTitle}>{c.trap}</Note>
      </section>

      <section id="arp" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.arpTitle}</h2>
        <p className="max-w-2xl leading-8">{c.arpBody}</p>
        <ArpWalk />
        <h3 className="pt-2 text-xl font-bold">{c.remoteTitle}</h3>
        <p className="max-w-2xl leading-8">{c.remote}</p>
        <Note tone="keep" title={c.keepTitle}>{c.keep}</Note>
      </section>

      <section id="switch" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.switchTitle}</h2>
        <p className="max-w-2xl leading-8">{c.switchBody}</p>
        <SwitchBench />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.switchHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.switchRows.map(([name, when, result]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{when}</td>
                  <td className="px-3 py-3">{result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="exam" title={c.switchExamTitle}>{c.switchExam}</Note>
      </section>

      <section id="media" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.mediaTitle}</h2>
        <p className="max-w-2xl leading-8">{c.mediaBody}</p>
        <Figure id="fig-cables" src="/figures/cables-poe.jpg" alt={c.cableAlt} caption={c.cableCaption} />
        <h3 className="text-xl font-bold">{c.copperTitle}</h3>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.copperHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.copperRows.map(([name, speed, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{speed}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CableMatch />
        <h3 className="pt-2 text-xl font-bold">{c.fiberTitle}</h3>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.fiberHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.fiberRows.map(([label, smf, mmf]) => (
                <tr key={label} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{label}</td>
                  <td className="px-3 py-3">{smf}</td>
                  <td className="px-3 py-3">{mmf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-muted-foreground">{c.fiberNote}</p>
        <h3 className="pt-2 text-xl font-bold">{c.poeTitle}</h3>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.poeHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.poeRows.map(([std, name, pse, pd]) => (
                <tr key={std} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{std}</td>
                  <td className="px-3 py-3">{name}</td>
                  <td className="px-3 py-3">{pse}</td>
                  <td className="px-3 py-3">{pd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="keep" title={c.poeKeepTitle}>{c.poeKeep}</Note>
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <CodeLab spec={day2SwitchingLab} />
        <div className="grid gap-3 md:grid-cols-2">
          {c.cliCards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <FaultBench />
        <Note tone="exam" title={c.faultTitle}>{c.fault}</Note>
      </section>

      <section id="quiz" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">06</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Flashcards day="day2" />
        <Quiz day="day2" />
      </section>
    </article>
  );
}
