"use client";

import { CodeLab } from "@/components/code-lab";
import { BlockBench, PrivateBench, VlsmBench } from "@/components/day3-labs";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { day3IpLab } from "@/lib/cli-labs/day3-ip";
import { day3Chapter } from "@/lib/i18n/day3-chapter";
import { useLocale } from "@/lib/locale";

export function ChapterDay3() {
  const { locale } = useLocale();
  const c = day3Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-apartment" src="/figures/ipv4-apartment.jpg" alt={c.apartmentAlt} caption={c.apartmentCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="ipv4" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.ipv4Title}</h2>
        <p className="max-w-2xl leading-8">{c.ipv4Body}</p>
        <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
          <h3 className="font-bold">{c.magicTitle}</h3>
          <p className="mt-2 text-sm leading-7">{c.magic}</p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-secondary px-3 py-3 text-sm leading-6">{c.bits}</pre>
        </div>
      </section>

      <section id="private" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.privateTitle}</h2>
        <p className="max-w-2xl leading-8">{c.privateBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.classHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.classRows.map(([name, first, mask, range]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{first}</td>
                  <td className="px-3 py-3">{mask}</td>
                  <td className="px-3 py-3">{range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="trap" title={c.trapTitle}>{c.trap}</Note>
        <h3 className="text-xl font-bold">{c.specialTitle}</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {c.specials.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <PrivateBench />
      </section>

      <section id="subnet" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.pizzaTitle}</h2>
        <p className="max-w-2xl leading-8">{c.pizzaBody}</p>
        <Figure id="fig-pizza" src="/figures/pizza-subnet.jpg" alt={c.pizzaAlt} caption={c.pizzaCaption} />
        <p className="max-w-2xl leading-8">{c.hostRule}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.cidrHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.cidrRows.map(([cidr, mask, block, hosts, use]) => (
                <tr key={cidr} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{cidr}</td>
                  <td className="px-3 py-3">{mask}</td>
                  <td className="px-3 py-3">{block}</td>
                  <td className="px-3 py-3">{hosts}</td>
                  <td className="px-3 py-3">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="exam" title={c.exampleTitle}>{c.example}</Note>
        <BlockBench />
        <h3 className="pt-2 text-xl font-bold">{c.vlsmTitle}</h3>
        <p className="max-w-2xl leading-8">{c.vlsm}</p>
        <VlsmBench />
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <CodeLab spec={day3IpLab} />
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
        <Flashcards day="day3" />
        <Quiz day="day3" />
      </section>
    </article>
  );
}
