"use client";

import { useState } from "react";
import { flattenWalkthrough, useLabStore } from "@/lib/store/useLabStore";
import { askAiTutor } from "@/lib/lab/ai";
import { useLocale } from "@/lib/locale";

export function TaskPanel() {
  const { locale } = useLocale();
  const lab = useLabStore((s) => s.labs.find((l) => l.id === s.activeLabId));
  const studyMode = useLabStore((s) => s.studyMode);
  const taskLang = useLabStore((s) => s.taskLang);
  const setTaskLang = useLabStore((s) => s.setTaskLang);
  const guideStep = useLabStore((s) => s.guideStep);
  const gradeResults = useLabStore((s) => s.gradeResults);
  const saveWarning = useLabStore((s) => s.saveWarning);
  const score = useLabStore((s) => s.score);
  const gradedReveal = useLabStore((s) => s.gradedReveal);
  const devices = useLabStore((s) => s.devices);
  const [hint, setHint] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!lab) return null;

  const steps = flattenWalkthrough(lab);
  const current = steps[guideStep];
  const showResults = studyMode === "guided" || gradedReveal;
  const preferEn = taskLang === "en";

  async function onHint(taskId: number) {
    if (studyMode === "exam") return;
    const task = lab!.tasks.find((t) => t.id === taskId);
    if (!task) return;
    const device = devices[task.deviceId];
    if (!device) return;
    const result = gradeResults.find((r) => r.taskId === taskId);
    setBusy(true);
    setError("");
    try {
      const text = await askAiTutor({
        taskDescription: preferEn ? task.descriptionEn || task.description : task.description,
        assertionPath: task.assertionPath,
        running: device.running,
        failedDetail: result && !result.pass ? result.detail : undefined,
        locale: preferEn ? "en" : "ko",
      });
      setHint(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "AI tutor failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3 rounded-xl bg-paper p-3 ring-1 ring-foreground/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-bold">Tasks</h3>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setTaskLang("en")}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${taskLang === "en" ? "bg-[#9a4e10] text-white" : "bg-secondary"}`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setTaskLang("ko")}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${taskLang === "ko" ? "bg-[#9a4e10] text-white" : "bg-secondary"}`}
          >
            KO
          </button>
          {typeof score === "number" && showResults ? (
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold">{score}%</span>
          ) : null}
        </div>
      </div>
      <p className="text-sm leading-6 text-foreground/80">
        {preferEn ? lab.descriptionEn || lab.description : lab.description}
      </p>

      {studyMode === "guided" && current ? (
        <div className="rounded-xl bg-[#1c241c] px-3 py-3 text-[#d7e7d0]">
          <p className="text-xs font-semibold tracking-wide text-[#9fdf8f]">
            Walkthrough {guideStep + 1}/{steps.length} · {current.deviceId}
          </p>
          <p className="mt-2 font-mono text-sm text-[#9fdf8f]">{current.command}</p>
          <p className="mt-1 text-xs leading-5 text-[#d7e7d0]/80">
            {preferEn ? current.explanationEn || current.explanation : current.explanation}
          </p>
        </div>
      ) : null}

      {studyMode === "exam" && !gradedReveal ? (
        <p className="rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-950">
          {locale === "en"
            ? "Exam mode: complete the English tasks, save if required, then Grade."
            : "실전 모드: 영문 과제를 완료하고 필요하면 저장한 뒤 채점하세요."}
        </p>
      ) : null}

      <ul className="space-y-2">
        {lab.tasks.map((task) => {
          const result = gradeResults.find((r) => r.taskId === task.id);
          const stem = preferEn ? task.descriptionEn || task.description : task.description;
          return (
            <li key={task.id} className="rounded-lg bg-secondary/60 px-3 py-2 text-sm">
              <div className="flex items-start justify-between gap-2">
                <p>
                  <span className="font-semibold">{task.id}. </span>
                  {stem}
                  <span className="mt-0.5 block text-xs text-muted-foreground">{task.deviceId}</span>
                </p>
                {showResults && result ? (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
                      result.pass ? "bg-emerald-700 text-white" : "bg-red-700 text-white"
                    }`}
                  >
                    {result.pass ? "Pass" : "Fail"}
                  </span>
                ) : null}
              </div>
              {studyMode === "guided" && task.walkthrough?.length ? (
                <details className="mt-2 rounded-lg bg-paper/80 px-2 py-1">
                  <summary className="cursor-pointer text-xs font-semibold">Walkthrough</summary>
                  <ol className="mt-1 space-y-1 text-xs leading-5">
                    {task.walkthrough.map((step, index) => (
                      <li key={`${step.command}-${index}`} className="font-mono">
                        <span className="text-muted-foreground">{step.deviceId}#</span> {step.command}
                        <span className="mt-0.5 block font-sans text-foreground/70">
                          {preferEn ? step.explanationEn || step.explanation : step.explanation}
                        </span>
                      </li>
                    ))}
                  </ol>
                </details>
              ) : null}
              {studyMode === "guided" ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void onHint(task.id)}
                  className="mt-2 rounded-full bg-paper px-2.5 py-1 text-xs font-semibold ring-1 ring-foreground/10 disabled:opacity-60"
                >
                  {busy ? "Thinking…" : "AI hint"}
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>
      {showResults && saveWarning ? (
        <p className="rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-950">{saveWarning}</p>
      ) : null}
      {hint ? (
        <pre className="whitespace-pre-wrap rounded-lg bg-[#1c241c] px-3 py-2 text-xs leading-5 text-[#d7e7d0]">{hint}</pre>
      ) : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </div>
  );
}
