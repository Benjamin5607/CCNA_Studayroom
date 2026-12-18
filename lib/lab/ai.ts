import type { DeviceRuntime, LabScenario } from "@/lib/engine/types";
import { worksheetApiBase } from "@/lib/worksheet/lesson";

function studyHeaders(): HeadersInit {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (typeof window !== "undefined") {
    const key = window.localStorage.getItem("ccna-study-key") || "";
    if (key) headers["X-Study-Key"] = key;
  }
  return headers;
}

async function postLabAi(body: Record<string, unknown>) {
  const res = await fetch(`${worksheetApiBase()}/api/lab-ai`, {
    method: "POST",
    headers: studyHeaders(),
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
    message?: string;
    lab?: LabScenario;
    hint?: string;
    accessKeyRequired?: boolean;
    code?: string;
  };
  if (!res.ok || !data.ok) {
    const msg = data.message || data.error || `Lab AI failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

export async function generateLabFromText(source: string, locale: "ko" | "en" = "ko"): Promise<LabScenario> {
  const data = await postLabAi({ action: "generate", source, locale });
  if (!data.lab) throw new Error("No lab returned");
  return data.lab;
}

export async function askAiTutor(params: {
  taskDescription: string;
  assertionPath: string;
  running: DeviceRuntime["running"];
  failedDetail?: string;
  locale?: "ko" | "en";
}): Promise<string> {
  const data = await postLabAi({
    action: "tutor",
    taskDescription: params.taskDescription,
    assertionPath: params.assertionPath,
    running: params.running,
    failedDetail: params.failedDetail,
    locale: params.locale || "ko",
  });
  if (!data.hint) throw new Error("No hint returned");
  return data.hint;
}
