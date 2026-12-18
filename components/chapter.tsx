"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CodeLab } from "@/components/code-lab";
import { DeviceLab } from "@/components/device-lab";
import { OsiPlate } from "@/components/osi-plate";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { EncapsulationWalk, ProtocolMap } from "@/components/stack-figures";
import { Figure, Note } from "@/components/textbook";
import { day1DevicesLab } from "@/lib/cli-labs/day1-devices";
import { day1Chapter } from "@/lib/i18n/day1-chapter";
import { useLocale } from "@/lib/locale";

export function Chapter() {
  const { locale } = useLocale();
  const c = day1Chapter(locale);
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">{c.eyebrow}</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">{c.lede}</p>
        <Figure id="fig-cover" src="/figures/cover-network.jpg" alt={c.coverAlt} caption={c.coverCaption} />
        <div className="grid gap-3 sm:grid-cols-3">
          {c.cards.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="bones" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">{c.bonesTitle}</h2>
        <p className="max-w-2xl leading-8">{c.bonesBody}</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {c.pieces.map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <p className="max-w-2xl leading-8">{c.bonesMore}</p>
        <h3 className="pt-4 text-xl font-bold">{c.wideTitle}</h3>
        <Figure id="fig-lanwan" src="/figures/lan-wan.jpg" alt={c.lanAlt} caption={c.lanCaption} />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.scopeHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.scopes.map(([name, scope, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{scope}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-muted-foreground">{c.internet}</p>
        <h3 className="pt-4 text-xl font-bold">{c.shapeTitle}</h3>
        <Figure id="fig-topo" src="/figures/topologies.jpg" alt={c.topoAlt} caption={c.topoCaption} />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.topoHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.topos.map(([name, shape, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{shape}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="trap" title={c.trapTitle}>{c.trap}</Note>
      </section>

      <section id="devices" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">{c.deviceTitle}</h2>
        <p className="max-w-2xl leading-8">{c.deviceBody}</p>
        <Figure id="fig-metaphor" src="/figures/device-metaphors.jpg" alt={c.metaphorAlt} caption={c.metaphorCaption} />
        <Figure id="fig-shout" src="/figures/shout-and-delivery.jpg" alt={c.shoutAlt} caption={c.shoutCaption} />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[44rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.compareHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.compare.map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={cell} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="exam" title={c.examTitle}>{c.exam}</Note>
        <p className="max-w-2xl leading-8">{c.duplex}</p>
        <Note tone="keep" title={c.beforeTitle}>{c.before}</Note>
        <DeviceLab />
        <Accordion>
          <AccordionItem value="more-devices">
            <AccordionTrigger>{c.moreTitle}</AccordionTrigger>
            <AccordionContent>
              {c.more.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section id="osi" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">{c.osiTitle}</h2>
        <p className="max-w-2xl leading-8">{c.osiBody}</p>
        <Figure
          id="fig-trays"
          src="/figures/osi-trays.jpg"
          alt={c.traysAlt}
          caption={c.traysCaption}
          className="mx-auto max-w-sm"
        />
        <OsiPlate />
        <Note tone="keep" title={c.pduTitle}>{c.pdu}</Note>
      </section>

      <section id="tcpip" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">{c.tcpTitle}</h2>
        <p className="max-w-2xl leading-8">{c.tcpBody}</p>
        <ProtocolMap />
        <p className="max-w-2xl leading-8">{c.packBody}</p>
        <Figure
          id="fig-packing"
          src="/figures/packing-layers.jpg"
          alt={c.packAlt}
          caption={c.packCaption}
          className="mx-auto max-w-sm"
        />
        <EncapsulationWalk />
        <div className="grid gap-3 md:grid-cols-4">
          {c.hops.map(([title, body], index) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <p className="text-xs font-semibold text-muted-foreground">{c.hop(index + 1)}</p>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <Note tone="exam" title={c.lineTitle}>{c.line}</Note>
      </section>

      <section id="address" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">{c.addrTitle}</h2>
        <p className="max-w-2xl leading-8">{c.addrBody}</p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {c.addrHead.map((head) => (
                  <th key={head} className="px-3 py-2 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.addrs.map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={cell} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.octetTitle}</h3>
            <p className="mt-2 text-sm leading-7">{c.octet}</p>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-secondary px-3 py-3 text-sm leading-6">{c.bits}</pre>
            <p className="mt-3 text-sm leading-7">{c.oui}</p>
          </div>
          <div id="fig-frame" className="rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">{c.frameTitle}</h3>
            <ol className="mt-3 grid gap-2 text-sm">
              {c.frameFields.map(([name, size, note]) => (
                <li key={name} className="rounded-xl bg-secondary px-3 py-2">
                  <span className="font-semibold">{name}</span>
                  <span className="ml-2 text-muted-foreground">{size}</span>
                  <span className="mt-0.5 block leading-6">{note}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{c.preamble}</p>
          </div>
        </div>
        <Note tone="keep" title={c.numbersTitle}>{c.numbers}</Note>
        <Accordion>
          <AccordionItem value="day2">
            <AccordionTrigger>{c.laterTitle}</AccordionTrigger>
            <AccordionContent>
              {c.later.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">06</p>
        <h2 className="text-3xl font-bold">{c.cliTitle}</h2>
        <p className="max-w-2xl leading-8">{c.cliBody}</p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{c.commands}</pre>
        <CodeLab spec={day1DevicesLab} />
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
        <p className="text-xs font-bold tracking-wide text-muted-foreground">07</p>
        <h2 className="text-3xl font-bold">{c.quizTitle}</h2>
        <p className="max-w-2xl leading-8">{c.quizBody}</p>
        <Flashcards day="day1" />
        <Quiz day="day1" />
      </section>
    </article>
  );
}
