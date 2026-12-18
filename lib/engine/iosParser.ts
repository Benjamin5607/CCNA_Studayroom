import commandTree from "@/lib/engine/commandTree.json";
import type { CommandNode, IosMode } from "@/lib/engine/types";

const tree = commandTree as CommandNode[];

export function tokenize(input: string): string[] {
  return input
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .filter(Boolean);
}

function modeOk(node: CommandNode, mode: IosMode) {
  if (!node.modes || node.modes.length === 0) return true;
  return node.modes.includes(mode);
}

/** Expand common interface abbreviations: g0/1 -> GigabitEthernet0/1 */
export function expandInterface(token: string): string {
  const t = token.toLowerCase();
  const m = t.match(/^(gi|g|fa|f|te|vlan|lo|po)(\d+(?:\/\d+)*(?:\.\d+)?)$/i);
  if (!m) return token;
  const kind = m[1].toLowerCase();
  const rest = m[2];
  if (kind === "gi" || kind === "g") return `GigabitEthernet${rest}`;
  if (kind === "fa" || kind === "f") return `FastEthernet${rest}`;
  if (kind === "te") return `TenGigabitEthernet${rest}`;
  if (kind === "vlan") return `Vlan${rest}`;
  if (kind === "lo") return `Loopback${rest}`;
  if (kind === "po") return `Port-channel${rest}`;
  return token;
}

function matchPrefix(candidates: CommandNode[], token: string, mode: IosMode): CommandNode[] {
  const key = token.toLowerCase();
  return candidates.filter((node) => modeOk(node, mode) && node.name.toLowerCase().startsWith(key));
}

export type ParseResult =
  | { ok: true; tokens: string[]; expanded: string[]; path: CommandNode[] }
  | { ok: false; error: string; ambiguous?: string[] };

/**
 * Resolve abbreviated command tokens against the command tree for the current mode.
 * Leaves trailing arguments (IPs, VLAN ids, hostnames) as-is once the tree ends.
 */
export function parseCommand(line: string, mode: IosMode): ParseResult {
  const tokens = tokenize(line);
  if (tokens.length === 0) return { ok: true, tokens: [], expanded: [], path: [] };

  let nodes = tree.filter((n) => modeOk(n, mode));
  const path: CommandNode[] = [];
  const expanded: string[] = [];
  let i = 0;

  while (i < tokens.length) {
    const token = tokens[i];
    const hits = matchPrefix(nodes, token, mode);
    if (hits.length === 0) {
      // Remaining tokens are arguments (hostname, vlan id, ip, etc.)
      if (path.length > 0) {
        for (; i < tokens.length; i++) {
          const arg = tokens[i];
          expanded.push(
            path[path.length - 1].name === "interface" ||
              path.some((p) => p.name === "interface" || p.name === "channel-group" || p.name === "passive-interface")
              ? expandInterface(arg)
              : arg,
          );
        }
        return { ok: true, tokens, expanded, path };
      }
      return { ok: false, error: `% Invalid input detected at '^' marker.\n${line}` };
    }
    if (hits.length > 1) {
      const exact = hits.find((h) => h.name.toLowerCase() === token.toLowerCase());
      if (!exact) {
        return {
          ok: false,
          error: `% Ambiguous command: "${token}"`,
          ambiguous: hits.map((h) => h.name),
        };
      }
      path.push(exact);
      expanded.push(exact.name);
      nodes = exact.children || [];
      i += 1;
      continue;
    }
    path.push(hits[0]);
    expanded.push(hits[0].name);
    nodes = hits[0].children || [];
    i += 1;
    if (nodes.length === 0 && i < tokens.length) {
      for (; i < tokens.length; i++) {
        const arg = tokens[i];
        const last = path[path.length - 1]?.name;
        expanded.push(
          last === "interface" || last === "passive-interface" || last === "channel-group"
            ? expandInterface(arg)
            : arg,
        );
      }
      break;
    }
  }

  return { ok: true, tokens, expanded, path };
}

/** Tab completion: return the unique completion suffix or a list of candidates. */
export function tabComplete(partial: string, mode: IosMode): { completed?: string; candidates?: string[] } {
  const tokens = tokenize(partial);
  const endsWithSpace = /\s$/.test(partial);

  if (tokens.length === 0) {
    return { candidates: tree.filter((n) => modeOk(n, mode)).map((n) => n.name) };
  }

  let nodes = tree.filter((n) => modeOk(n, mode));
  let path: CommandNode[] = [];

  const walkCount = endsWithSpace ? tokens.length : tokens.length - 1;
  for (let i = 0; i < walkCount; i++) {
    const hits = matchPrefix(nodes, tokens[i], mode);
    if (hits.length !== 1) return { candidates: hits.map((h) => h.name) };
    path = [...path, hits[0]];
    nodes = hits[0].children || [];
  }

  if (endsWithSpace) {
    return { candidates: nodes.map((n) => n.name) };
  }

  const last = tokens[tokens.length - 1];
  const hits = matchPrefix(nodes, last, mode);
  if (hits.length === 1) {
    const prefix = tokens.slice(0, -1).join(" ");
    const done = hits[0].name;
    return { completed: prefix ? `${prefix} ${done}` : done };
  }
  return { candidates: hits.map((h) => h.name) };
}

/** Context-sensitive ? help without consuming Enter. */
export function helpFor(partial: string, mode: IosMode): string {
  const tokens = tokenize(partial);
  const endsWithSpace = /\s$/.test(partial) || tokens.length === 0;

  let nodes = tree.filter((n) => modeOk(n, mode));
  const walkCount = endsWithSpace ? tokens.length : Math.max(0, tokens.length - 1);

  for (let i = 0; i < walkCount; i++) {
    const hits = matchPrefix(nodes, tokens[i], mode);
    if (hits.length === 0) return `% Unrecognized command\n`;
    if (hits.length > 1) {
      return hits.map((h) => `  ${h.name.padEnd(22)} ${h.help}`).join("\n") + "\n";
    }
    nodes = hits[0].children || [];
  }

  if (!endsWithSpace && tokens.length > 0) {
    const last = tokens[tokens.length - 1];
    const hits = matchPrefix(nodes, last, mode);
    if (hits.length === 0) return `% Unrecognized command\n`;
    return hits.map((h) => `  ${h.name.padEnd(22)} ${h.help}`).join("\n") + "\n";
  }

  if (nodes.length === 0) {
    return `  <cr>\n`;
  }
  return nodes.map((h) => `  ${h.name.padEnd(22)} ${h.help}`).join("\n") + "\n  <cr>\n";
}
