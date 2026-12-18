import type { LabScenario } from "@/lib/engine/types";

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Remap VLAN IDs and common IP octets so students can redrill the same pattern.
 * Keeps structure; updates assertion paths and walkthrough command strings.
 */
export function randomizeLab(lab: LabScenario): LabScenario {
  const vlanMap = new Map<number, number>();
  const used = new Set<number>([1, 99]);
  const pickVlan = (old: number) => {
    if (vlanMap.has(old)) return vlanMap.get(old)!;
    let next = randInt(10, 88);
    while (used.has(next)) next = randInt(10, 88);
    used.add(next);
    vlanMap.set(old, next);
    return next;
  };

  const third = randInt(20, 90);
  const host = randInt(1, 50);
  let json = JSON.stringify(lab);

  // Common lab VLAN numbers
  for (const v of [10, 20, 30, 40, 50, 99]) {
    if (v === 99) continue; // keep native demo 99 often
    if (json.includes(`vlan ${v}`) || json.includes(`.${v}.`) || json.includes(`VLAN ${v}`) || json.includes(`vlan ${v}`)) {
      pickVlan(v);
    }
  }

  for (const [from, to] of vlanMap) {
    const re = new RegExp(`\\b${from}\\b`, "g");
    // careful: only replace in vlan-ish contexts by doing multiple passes on specific patterns
    json = json
      .replaceAll(`vlan ${from}`, `vlan ${to}`)
      .replaceAll(`VLAN ${from}`, `VLAN ${to}`)
      .replaceAll(`vlans.${from}.`, `vlans.${to}.`)
      .replaceAll(`accessVlan === ${from}`, `accessVlan === ${to}`)
      .replaceAll(`nativeVlan === ${from}`, `nativeVlan === ${to}`)
      .replaceAll(`encapsulationVlan === ${from}`, `encapsulationVlan === ${to}`)
      .replaceAll(`dot1Q ${from}`, `dot1Q ${to}`)
      .replaceAll(`access vlan ${from}`, `access vlan ${to}`)
      .replaceAll(`native vlan ${from}`, `native vlan ${to}`)
      .replaceAll(`allowed vlan ${from}`, `allowed vlan ${to}`)
      .replace(re, (match, offset) => {
        // fallback: skip if looks like IP fragment
        const around = json.slice(Math.max(0, offset - 3), offset + match.length + 3);
        if (/\d\.\d/.test(around) || around.includes("192.") || around.includes("10.")) return match;
        return String(to);
      });
  }

  // Shift a private /24 third octet for practice variety
  json = json
    .replaceAll("192.168.10.", `192.168.${third}.`)
    .replaceAll("192.168.20.", `192.168.${third + 1}.`)
    .replaceAll("192.168.1.", `192.168.${Math.max(2, third - 5)}.`)
    .replaceAll("10.1.1.10", `10.1.1.${host}`)
    .replaceAll("172.16.0.", `172.16.${randInt(1, 30)}.`);

  const next = JSON.parse(json) as LabScenario;
  next.id = `${lab.id}-r${Date.now().toString(36)}`;
  next.title = `${lab.title} (variant)`;
  return next;
}
