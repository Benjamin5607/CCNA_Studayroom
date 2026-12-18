import type { LabScenario } from "@/lib/engine/types";
import type { DeviceRuntime } from "@/lib/engine/types";

export type LlmSettings = {
  baseUrl: string;
  apiKey: string;
  model: string;
};

async function chat(settings: LlmSettings, system: string, user: string): Promise<string> {
  if (!settings.baseUrl || !settings.apiKey) {
    throw new Error("LLM base URL and API key are required (set them in the lab settings).");
  }
  const base = settings.baseUrl.replace(/\/$/, "");
  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${settings.apiKey}`,
    },
    body: JSON.stringify({
      model: settings.model || "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`LLM error ${res.status}: ${text.slice(0, 240)}`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data.choices?.[0]?.message?.content?.trim() || "";
}

export async function generateLabFromText(settings: LlmSettings, source: string): Promise<LabScenario> {
  const system = `You convert CCNA study notes into a LabScenario JSON object.
Return ONLY valid JSON matching:
{ id, title, description, devices:[{id,type:'router'|'switch',position:{x,y},initialConfig}], links, tasks:[{id,description,deviceId,assertionPath}], requireSave:boolean }
initialConfig must include hostname, vlans, interfaces, staticRoutes.
assertionPath examples: "vlans.10.name === 'Sales'", "interfaces.GigabitEthernet0/1.mode === 'trunk'".
Keep 2-4 devices and 2-5 tasks. Prefer GigabitEthernet0/x names.`;

  const content = await chat(settings, system, source.slice(0, 12000));
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("LLM did not return JSON.");
  const lab = JSON.parse(jsonMatch[0]) as LabScenario;
  if (!lab.id || !lab.devices?.length || !lab.tasks?.length) {
    throw new Error("Lab JSON missing id, devices, or tasks.");
  }
  return lab;
}

export async function askAiTutor(params: {
  settings: LlmSettings;
  taskDescription: string;
  assertionPath: string;
  running: DeviceRuntime["running"];
  failedDetail?: string;
}): Promise<string> {
  const system =
    "You are a CCNA lab tutor. Give a short hint (3-6 lines) for the next IOS commands. Do not dump the full solution unless asked. Use Korean if the task text is Korean, else English.";
  const user = JSON.stringify(
    {
      task: params.taskDescription,
      assertion: params.assertionPath,
      failedDetail: params.failedDetail,
      runningConfig: params.running,
    },
    null,
    2,
  );
  return chat(params.settings, system, user);
}
