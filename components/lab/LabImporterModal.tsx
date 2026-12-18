"use client";

import { useState } from "react";
import { generateLabFromText } from "@/lib/lab/ai";
import { useLabStore } from "@/lib/store/useLabStore";

export function LabImporterModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const importLab = useLabStore((s) => s.importLab);
  const llm = useLabStore((s) => s.llm);
  const setLlm = useLabStore((s) => s.setLlm);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  async function onGenerate() {
    setBusy(true);
    setError("");
    try {
      const lab = await generateLabFromText(llm, text);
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
          <h2 className="text-lg font-bold">일일 자료로 랩 생성</h2>
          <button type="button" onClick={onClose} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">
            Close
          </button>
        </div>
        <p className="mt-2 text-sm leading-6 text-foreground/80">
          학습 노트를 붙여넣으면 Lab JSON을 만듭니다. API 키는 이 브라우저 LocalStorage에만 저장됩니다.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <label className="text-xs font-semibold sm:col-span-2">
            Base URL
            <input
              value={llm.baseUrl}
              onChange={(e) => setLlm({ baseUrl: e.target.value })}
              placeholder="https://api.openai.com/v1"
              className="mt-1 w-full rounded-lg bg-paper px-3 py-2 text-sm ring-1 ring-foreground/10"
            />
          </label>
          <label className="text-xs font-semibold">
            Model
            <input
              value={llm.model}
              onChange={(e) => setLlm({ model: e.target.value })}
              className="mt-1 w-full rounded-lg bg-paper px-3 py-2 text-sm ring-1 ring-foreground/10"
            />
          </label>
          <label className="text-xs font-semibold sm:col-span-3">
            API Key
            <input
              type="password"
              value={llm.apiKey}
              onChange={(e) => setLlm({ apiKey: e.target.value })}
              className="mt-1 w-full rounded-lg bg-paper px-3 py-2 text-sm ring-1 ring-foreground/10"
            />
          </label>
        </div>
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
            Cancel
          </button>
          <button
            type="button"
            disabled={busy || !text.trim()}
            onClick={() => void onGenerate()}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            {busy ? "Generating…" : "Generate lab"}
          </button>
        </div>
      </div>
    </div>
  );
}
