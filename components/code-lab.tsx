"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import { CliStage } from "@/components/cli-stage";
import type { CliCommand, CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";
import { useLocale } from "@/lib/locale";

function normalize(input: string) {
  return input.trim().replace(/\s+/g, " ").toLowerCase();
}

function findCommand(spec: CliLabSpec, raw: string): CliCommand | null {
  const key = normalize(raw);
  if (!key) return null;
  for (const command of spec.commands) {
    if (typeof command.match === "string") {
      if (normalize(command.match) === key) return command;
      if ((command.aliases || []).some((alias) => normalize(alias) === key)) return command;
    } else if (command.match.test(key) || command.match.test(raw.trim())) {
      return command;
    }
  }
  return null;
}

export function CodeLab({ spec }: { spec: CliLabSpec }) {
  const { locale } = useLocale();
  const [line, setLine] = useState("");
  const [history, setHistory] = useState<{ prompt: string; command: string; output: string }[]>([]);
  const [visual, setVisual] = useState<CliVisualState>(spec.idleVisual);
  const [active, setActive] = useState<string | null>(null);
  const [playKey, setPlayKey] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  const copy = useMemo(() => {
    return {
      title: locale === "en" ? spec.title.en : spec.title.ko,
      intro: locale === "en" ? spec.intro.en : spec.intro.ko,
      run: locale === "en" ? "Run" : "실행",
      clear: locale === "en" ? "Clear" : "지우기",
      tryLabel: locale === "en" ? "Try" : "눌러 보기",
      waiting:
        locale === "en"
          ? "Waiting for a command. Press a starter or type below."
          : "명령을 기다리는 중. 시작 버튼을 누르거나 아래에 입력한다.",
    };
  }, [locale, spec]);

  function run(raw: string) {
    const commandText = raw.trim();
    if (!commandText) return;
    const hit = findCommand(spec, commandText);
    const output = hit
      ? locale === "en"
        ? hit.output.en
        : hit.output.ko
      : locale === "en"
        ? spec.unknown.en
        : spec.unknown.ko;
    setHistory((prev) => [...prev, { prompt: spec.prompt, command: commandText, output }]);
    setVisual(hit?.visual || spec.idleVisual);
    setActive(commandText);
    setPlayKey((value) => value + 1);
    setLine("");
    requestAnimationFrame(() => {
      if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(line);
  }

  return (
    <div className="space-y-3 rounded-[28px] bg-paper p-4 ring-1 ring-foreground/10 sm:p-5">
      <div>
        <p className="text-sm font-bold tracking-wide text-[#9a4e10]">{copy.tryLabel}</p>
        <h3 className="mt-1 text-xl font-bold">{copy.title}</h3>
        <p className="mt-2 text-sm leading-7 text-foreground/80">{copy.intro}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {spec.starter.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => run(command)}
            aria-pressed={active === command}
            className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold ${
              active === command ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {command}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-[#1c241c] text-[#d7e7d0] ring-1 ring-foreground/20">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-xs">
            <span className="font-mono">{spec.prompt} lab</span>
            <button
              type="button"
              className="rounded-full bg-white/10 px-2 py-0.5"
              onClick={() => {
                setHistory([]);
                setVisual(spec.idleVisual);
                setActive(null);
                setPlayKey((value) => value + 1);
              }}
            >
              {copy.clear}
            </button>
          </div>
          <div ref={scroller} className="max-h-80 space-y-3 overflow-y-auto px-3 py-3 font-mono text-xs leading-6">
            {history.length === 0 ? (
              <p className="text-white/50">{copy.waiting}</p>
            ) : (
              history.map((entry, index) => (
                <div key={`${entry.command}-${index}`}>
                  <p>
                    <span className="text-[#9fdf8f]">{entry.prompt}</span> {entry.command}
                  </p>
                  <pre className="mt-1 whitespace-pre-wrap text-[#d7e7d0]">{entry.output}</pre>
                </div>
              ))
            )}
          </div>
          <form className="flex gap-2 border-t border-white/10 p-3" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor={`${spec.id}-input`}>
              CLI
            </label>
            <span className="pt-2 font-mono text-xs text-[#9fdf8f]">{spec.prompt}</span>
            <input
              id={`${spec.id}-input`}
              value={line}
              onChange={(event) => setLine(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 rounded-lg bg-black/30 px-3 py-2 font-mono text-sm outline-none ring-1 ring-white/10"
              placeholder={spec.starter[0]}
            />
            <button type="submit" className="rounded-lg bg-[#9fdf8f] px-3 py-2 text-sm font-semibold text-[#1c241c]">
              {copy.run}
            </button>
          </form>
        </div>
        <CliStage visual={visual} playKey={playKey} />
      </div>
    </div>
  );
}
