"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { LabImporterModal } from "@/components/lab/LabImporterModal";
import { TaskPanel } from "@/components/lab/TaskPanel";
import { TopologyView } from "@/components/lab/TopologyView";
import { dayToExamLabId } from "@/lib/data/examLabs";
import { useLabStore } from "@/lib/store/useLabStore";
import { useLocale } from "@/lib/locale";

const TerminalPane = dynamic(
  () => import("@/components/lab/TerminalPane").then((m) => m.TerminalPane),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-72 place-items-center rounded-xl bg-[#1c241c] text-sm text-[#d7e7d0]">Loading console…</div>
    ),
  },
);

function TimerBadge() {
  const timerEndsAt = useLabStore((s) => s.timerEndsAt);
  const clearTimer = useLabStore((s) => s.clearTimer);
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!timerEndsAt) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 500);
    return () => window.clearInterval(id);
  }, [timerEndsAt]);
  if (!timerEndsAt) return null;
  const left = Math.max(0, timerEndsAt - Date.now());
  const mm = String(Math.floor(left / 60000)).padStart(2, "0");
  const ss = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");
  if (left === 0) {
    return (
      <button type="button" onClick={clearTimer} className="rounded-full bg-red-700 px-3 py-1 text-xs font-bold text-white">
        Time up — dismiss
      </button>
    );
  }
  return <span className="rounded-full bg-[#9a4e10] px-3 py-1 text-xs font-bold text-white">{mm}:{ss}</span>;
}

export function LabWorkspace() {
  const { locale } = useLocale();
  const search = useSearchParams();
  const labs = useLabStore((s) => s.labs);
  const activeLabId = useLabStore((s) => s.activeLabId);
  const activeDeviceId = useLabStore((s) => s.activeDeviceId);
  const devices = useLabStore((s) => s.devices);
  const studyMode = useLabStore((s) => s.studyMode);
  const loadLab = useLabStore((s) => s.loadLab);
  const selectDevice = useLabStore((s) => s.selectDevice);
  const grade = useLabStore((s) => s.grade);
  const setStudyMode = useLabStore((s) => s.setStudyMode);
  const randomizeActive = useLabStore((s) => s.randomizeActive);
  const [importerOpen, setImporterOpen] = useState(false);

  useEffect(() => {
    const pattern = search.get("pattern");
    if (pattern) {
      const decoded = decodeURIComponent(pattern);
      const match = labs.find(
        (lab) => lab.id === decoded || lab.pattern === decoded || lab.title === decoded,
      );
      if (match && match.id !== activeLabId) loadLab(match);
      return;
    }
    const day = Number(search.get("day") || "");
    if (!Number.isFinite(day) || day < 1) return;
    const mappedId = dayToExamLabId[day];
    const match =
      (mappedId ? labs.find((lab) => lab.id === mappedId) : undefined) ||
      labs.find((lab) => lab.day === day);
    if (match && match.id !== activeLabId) loadLab(match);
  }, [search, labs, activeLabId, loadLab]);

  const copy =
    locale === "en"
      ? {
          back: "Notes",
          title: "CCNA Exam Lab Bank",
          grade: "Grade",
          create: "+ From daily notes",
          randomize: "Randomize",
          guided: "Guided",
          exam: "Exam",
        }
      : {
          back: "교재",
          title: "CCNA 기출 랩 뱅크",
          grade: "채점하기",
          create: "+ 일일 자료로 랩 생성",
          randomize: "변형 문제",
          guided: "따라하기",
          exam: "실전",
        };

  return (
    <div className="min-h-screen bg-desk">
      <div className="mx-auto max-w-7xl space-y-4 px-3 py-4 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-center gap-2 rounded-2xl bg-paper p-3 ring-1 ring-foreground/10">
          <Link href="/" className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">
            {copy.back}
          </Link>
          <h1 className="text-lg font-bold sm:text-xl">{copy.title}</h1>
          <div className="flex rounded-full bg-secondary p-0.5">
            <button
              type="button"
              onClick={() => setStudyMode("guided")}
              className={`rounded-full px-3 py-1 text-sm font-semibold ${
                studyMode === "guided" ? "bg-primary text-primary-foreground" : ""
              }`}
            >
              {copy.guided}
            </button>
            <button
              type="button"
              onClick={() => setStudyMode("exam")}
              className={`rounded-full px-3 py-1 text-sm font-semibold ${
                studyMode === "exam" ? "bg-primary text-primary-foreground" : ""
              }`}
            >
              {copy.exam}
            </button>
          </div>
          <select
            className="min-w-[14rem] flex-1 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold"
            value={activeLabId}
            onChange={(e) => {
              const lab = labs.find((l) => l.id === e.target.value);
              if (lab) loadLab(lab);
            }}
          >
            {labs.map((lab, index) => (
              <option key={lab.id} value={lab.id}>
                {`${index + 1}. ${lab.pattern || lab.title}`}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setImporterOpen(true)}
            className="rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold"
          >
            {copy.create}
          </button>
          <button
            type="button"
            onClick={() => randomizeActive()}
            className="rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold"
          >
            {copy.randomize}
          </button>
          <TimerBadge />
          <button
            type="button"
            onClick={() => grade()}
            className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground"
          >
            {copy.grade}
          </button>
        </header>

        <div className="grid gap-4 lg:grid-cols-[45%_minmax(0,1fr)]">
          <section className="space-y-3">
            <TopologyView />
            <TaskPanel />
          </section>
          <section className="space-y-2 rounded-2xl bg-paper p-3 ring-1 ring-foreground/10">
            <div className="flex flex-wrap gap-2">
              {Object.keys(devices).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectDevice(id)}
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    id === activeDeviceId ? "bg-primary text-primary-foreground" : "bg-secondary"
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
            <div className="h-[min(70vh,560px)]">
              <TerminalPane />
            </div>
          </section>
        </div>
      </div>
      <LabImporterModal open={importerOpen} onClose={() => setImporterOpen(false)} />
    </div>
  );
}
