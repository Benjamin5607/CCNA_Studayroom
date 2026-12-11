const SEEN_KEY = "ccna-day1-seen";
const BEST_KEY = "ccna-day1-quiz-best";

let seenCache: string[] = [];
let bestCache: number | null = null;
let hydrated = false;
const listeners = new Set<() => void>();

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(SEEN_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        seenCache = parsed.filter((item) => typeof item === "string");
      }
    }
  } catch {
    seenCache = [];
  }
  const best = window.localStorage.getItem(BEST_KEY);
  if (best !== null && best !== "" && !Number.isNaN(Number(best))) {
    bestCache = Number(best);
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeProgress(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSeen() {
  hydrate();
  return seenCache;
}

export function getBest() {
  hydrate();
  return bestCache;
}

const emptySeen: string[] = [];

export function getServerSeen(): string[] {
  return emptySeen;
}

export function getServerBest(): number | null {
  return null;
}

export function markSeen(id: string) {
  hydrate();
  if (seenCache.includes(id)) return;
  seenCache = [...seenCache, id];
  window.localStorage.setItem(SEEN_KEY, JSON.stringify(seenCache));
  emit();
}

export function clearSeen() {
  hydrate();
  seenCache = [];
  window.localStorage.removeItem(SEEN_KEY);
  emit();
}

export function saveBest(score: number) {
  hydrate();
  const next = bestCache === null ? score : Math.max(bestCache, score);
  if (next === bestCache) return;
  bestCache = next;
  window.localStorage.setItem(BEST_KEY, String(next));
  emit();
}
