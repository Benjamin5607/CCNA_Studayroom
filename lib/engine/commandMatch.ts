import { expandInterface, parseCommand, tokenize } from "@/lib/engine/iosParser";
import type { IosMode } from "@/lib/engine/types";

/** Normalize a CLI line for comparison (abbreviations → canonical tokens). */
export function normalizeCommand(line: string, mode: IosMode): string {
  const parsed = parseCommand(line, mode);
  if (parsed.ok && parsed.expanded.length > 0) {
    return parsed.expanded
      .map((token, index) => {
        const lower = token.toLowerCase();
        // Expand interface-looking args that survived as raw tokens
        if (index > 0 && /^(gi|g|fa|f|te|vlan)\d/i.test(token)) return expandInterface(token).toLowerCase();
        return lower;
      })
      .join(" ");
  }
  return tokenize(line)
    .map((t) => expandInterface(t).toLowerCase())
    .join(" ");
}

export function commandMatches(typed: string, expected: string, mode: IosMode): boolean {
  const a = normalizeCommand(typed, mode);
  const b = normalizeCommand(expected, mode);
  if (a === b) return true;
  // Allow typed without leading conf path when expected is interface-only under config-if
  return a.replace(/\s+/g, " ") === b.replace(/\s+/g, " ");
}
