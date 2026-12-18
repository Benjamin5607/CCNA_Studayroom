"use client";

import { useState } from "react";
import { askAiTutor } from "@/lib/lab/ai";
import { useLabStore } from "@/lib/store/useLabStore";
import { useLocale } from "@/lib/locale";

export function TaskPanel() {
  const { locale } = useLocale();
  const lab = useLabStore((s) => s.labs.find((l) => l.id === s.activeLabId));
  const gradeResults = useLabStore((s) => s.gradeResults);
  const saveWarning = useLabStore((s) => s.saveWarning);
  const score = useLabStore((s) => s.score);
  const devices = useLabStore((s) => s.devices);
  const [hint, setHint] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!lab) return null;

  async function onHint(taskId: number) {
    const task = lab!.tasks.find((t) => t.id === taskId);
    if (!task) return;
    const device = devices[task.deviceId];
    if (!device) return;
    const result = gradeResults.find((r) => r.taskId === taskId);
    setBusy(true);
    setError("");
    try {
      const text = await askAiTutor({
        taskDescription: task.description,
        assertionPath: task.assertionPath,
        running: device.running,
        failedDetail: result && !result.pass ? result.detail : undefined,
        locale,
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
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-bold">Tasks</h3>
        {typeof score === "number" ? (
          <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold">{score}%</span>
        ) : null}
      </div>
      <p className="text-sm leading-6 text-foreground/80">{lab.description}</p>
      <ul className="space-y-2">
        {lab.tasks.map((task) => {
          const result = gradeResults.find((r) => r.taskId === task.id);
          return (
            <li key={task.id} className="rounded-lg bg-secondary/60 px-3 py-2 text-sm">
              <div className="flex items-start justify-between gap-2">
                <p>
                  <span className="font-semibold">{task.id}. </span>
                  {task.description}
                  <span className="mt-0.5 block text-xs text-muted-foreground">{task.deviceId}</span>
                </p>
                {result ? (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
                      result.pass ? "bg-emerald-700 text-white" : "bg-red-700 text-white"
                    }`}
                  >
                    {result.pass ? "Pass" : "Fail"}
                  </span>
                ) : null}
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => void onHint(task.id)}
                className="mt-2 rounded-full bg-paper px-2.5 py-1 text-xs font-semibold ring-1 ring-foreground/10 disabled:opacity-60"
              >
                {busy ? "Thinking…" : "AI hint"}
              </button>
            </li>
          );
        })}
      </ul>
      {saveWarning ? <p className="rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-950">{saveWarning}</p> : null}
      {hint ? (
        <pre className="whitespace-pre-wrap rounded-lg bg-[#1c241c] px-3 py-2 text-xs leading-5 text-[#d7e7d0]">{hint}</pre>
      ) : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </div>
  );
}
