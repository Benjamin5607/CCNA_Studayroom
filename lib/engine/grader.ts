import type { DeviceConfig, DeviceRuntime, GradeResult, LabScenario } from "@/lib/engine/types";

/**
 * Resolve dotted assertion paths. Interface names may contain dots
 * (e.g. GigabitEthernet0/0.10), so under `interfaces` we match the
 * longest existing key before continuing into nested properties.
 */
function getByPath(obj: unknown, path: string): unknown {
  const bracket = path.match(/^([^.\[]+)\[(?:'|")?([^\]'"]+)(?:'|")?\](.*)$/);
  if (bracket) {
    const base = (obj as Record<string, unknown> | null)?.[bracket[1]];
    if (base == null || typeof base !== "object") return undefined;
    const child = (base as Record<string, unknown>)[bracket[2]];
    const rest = bracket[3].replace(/^\./, "");
    return rest ? getByPath(child, rest) : child;
  }

  if (path.startsWith("interfaces.") && obj && typeof obj === "object") {
    const rest = path.slice("interfaces.".length);
    const interfaces = (obj as { interfaces?: Record<string, unknown> }).interfaces;
    if (interfaces && typeof interfaces === "object") {
      const keys = Object.keys(interfaces).sort((a, b) => b.length - a.length);
      for (const key of keys) {
        if (rest === key) return interfaces[key];
        if (rest.startsWith(`${key}.`)) {
          return getByPath(interfaces[key], rest.slice(key.length + 1));
        }
      }
    }
  }

  const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
  let cur: unknown = obj;
  for (const part of parts) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return cur;
}

/**
 * Evaluate a small assertion DSL against a DeviceConfig.
 * Supports:
 * - path === 'value' | path === 10 | path === true
 * - path !== ...
 * - path (truthy check)
 * - path includes 'x' (for strings/arrays)
 */
export function evalAssertion(config: DeviceConfig, assertion: string): { pass: boolean; detail: string } {
  const raw = assertion.trim();
  const includesMatch = raw.match(/^(.+?)\s+includes\s+(.+)$/i);
  if (includesMatch) {
    const left = getByPath(config, includesMatch[1].trim());
    let right: unknown = includesMatch[2].trim();
    if (typeof right === "string" && ((right.startsWith("'") && right.endsWith("'")) || (right.startsWith('"') && right.endsWith('"')))) {
      right = right.slice(1, -1);
    }
    if (Array.isArray(left)) {
      const pass = left.map(String).includes(String(right));
      return { pass, detail: pass ? "ok" : `expected ${includesMatch[1]} to include ${String(right)}` };
    }
    const pass = String(left ?? "").includes(String(right));
    return { pass, detail: pass ? "ok" : `expected ${includesMatch[1]} to include ${String(right)}, got ${String(left)}` };
  }

  const cmp = raw.match(/^(.+?)\s*(===|!==|==|!=)\s*(.+)$/);
  if (cmp) {
    const left = getByPath(config, cmp[1].trim());
    let rightRaw = cmp[3].trim();
    let right: unknown = rightRaw;
    if ((rightRaw.startsWith("'") && rightRaw.endsWith("'")) || (rightRaw.startsWith('"') && rightRaw.endsWith('"'))) {
      right = rightRaw.slice(1, -1);
    } else if (rightRaw === "true") right = true;
    else if (rightRaw === "false") right = false;
    else if (/^-?\d+(\.\d+)?$/.test(rightRaw)) right = Number(rightRaw);

    const op = cmp[2];
    const eq = left === right || String(left) === String(right);
    const pass = op === "===" || op === "==" ? eq : !eq;
    return {
      pass,
      detail: pass ? "ok" : `expected ${cmp[1].trim()} ${op} ${rightRaw}, got ${JSON.stringify(left)}`,
    };
  }

  const value = getByPath(config, raw);
  const pass = Boolean(value);
  return { pass, detail: pass ? "ok" : `expected truthy value at ${raw}` };
}

export function configsEqual(a: DeviceConfig, b: DeviceConfig): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function gradeLab(
  scenario: LabScenario,
  devices: Record<string, DeviceRuntime>,
): { results: GradeResult[]; saveWarning?: string; score: number } {
  const results: GradeResult[] = [];
  for (const task of scenario.tasks) {
    const device = devices[task.deviceId];
    if (!device) {
      results.push({ taskId: task.id, pass: false, detail: `device ${task.deviceId} missing` });
      continue;
    }
    const { pass, detail } = evalAssertion(device.running, task.assertionPath);
    results.push({ taskId: task.id, pass, detail });
  }

  let saveWarning: string | undefined;
  if (scenario.requireSave) {
    const unsaved = Object.values(devices).filter((d) => !configsEqual(d.running, d.startup));
    if (unsaved.length > 0) {
      saveWarning = `Settings look right on ${unsaved.map((d) => d.running.hostname).join(", ")}, but wr / copy running-config startup-config was not run.`;
    }
  }

  const passed = results.filter((r) => r.pass).length;
  const score = results.length === 0 ? 0 : Math.round((passed / results.length) * 100);
  return { results, saveWarning, score };
}
