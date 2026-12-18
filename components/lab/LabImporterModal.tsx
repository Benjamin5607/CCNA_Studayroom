"use client";

import { useState } from "react";
import { generateLabFromText } from "@/lib/lab/ai";
import { useLabStore } from "@/lib/store/useLabStore";
import { useLocale } from "@/lib/locale";

export function LabImporterModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const importLab = useLabStore((s) => s.importLab);
  const { locale } = useLocale();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [studyKey, setStudyKey] = useState(() =>
    typeof window === "undefined" ? "" : window.localStorage.getItem("ccna-study-key") || "",
  );

  if (!open) return null;

  const copy =
    locale === "en"
      ? {
          title: "Create lab from daily notes",
          body: "Paste today’s notes. The server builds an exam-style lab (English tasks + walkthrough) using Vercel NVIDIA_API_KEY.",
          key: "Study access key (if required)",
          save: "Save key",
          cancel: "Cancel",
          generate: "Generate lab",
          generating: "Generating…",
        }
      : {
          title: "일일 자료로 랩 생성",
          body: "학습 노트를 붙여넣으면 기출형 영문 Task + Walkthrough 랩을 만든다. API 키는 Vercel NVIDIA_API_KEY.",
          key: "Study access key (필요할 때만)",
          save: "키 저장",
          cancel: "취소",
          generate: "랩 생성",
          generating: "생성 중…",
        };

  async function onGenerate() {
    setBusy(true);
    setError("");
    try {
      if (studyKey.trim()) window.localStorage.setItem("ccna-study-key", studyKey.trim());
      const lab = await generateLabFromText(text, locale);
      importLab(lab);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generate failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-desk p-4 shadow-xl ring-1 ring-foreground/10 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold">{copy.title}</h2>
          <button type="button" onClick={onClose} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
            Close
          </button>
        </div>
        <p className="mt-2 text-sm leading-6 text-foreground/80">{copy.body}</p>
        <label className="mt-3 block text-xs font-semibold">
          {copy.key}
          <div className="mt-1 flex gap-2">
            <input
              type="password"
              value={studyKey}
              onChange={(e) => setStudyKey(e.target.value)}
              className="min-w-0 flex-1 rounded-lg bg-paper px-3 py-2 text-sm ring-1 ring-foreground/10"
            />
            <button
              type="button"
              onClick={() => window.localStorage.setItem("ccna-study-key", studyKey.trim())}
              className="rounded-full bg-paper px-3 py-1 text-sm font-semibold"
            >
              {copy.save}
            </button>
          </div>
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
          placeholder="Paste today's CCNA notes / lab goals here…"
          className="mt-3 w-full rounded-xl bg-paper px-3 py-3 font-mono text-sm ring-1 ring-foreground/10"
        />
        {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
        <div className="mt-3 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-full bg-paper px-4 py-2 text-sm font-semibold">
            {copy.cancel}
          </button>
          <button
            type="button"
            disabled={busy || !text.trim()}
            onClick={() => void onGenerate()}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            {busy ? copy.generating : copy.generate}
          </button>
        </div>
      </div>
    </div>
  );
}
