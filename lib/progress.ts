type Bucket = {
  seen: string[];
  best: number | null;
  hydrated: boolean;
};

export type ProgressStore = {
  subscribe: (listener: () => void) => () => void;
  getSeen: () => string[];
  getServerSeen: () => string[];
  getBest: () => number | null;
  getServerBest: () => number | null;
  markSeen: (id: string) => void;
  clearSeen: () => void;
  saveBest: (score: number) => void;
};

const emptySeen: string[] = [];
const stores = new Map<string, ProgressStore>();

function makeStore(day: string): ProgressStore {
  const seenKey = `ccna-${day}-seen`;
  const bestKey = `ccna-${day}-quiz-best`;
  let bucket: Bucket = { seen: [], best: null, hydrated: false };
  const listeners = new Set<() => void>();

  function hydrate() {
    if (bucket.hydrated || typeof window === "undefined") return;
    bucket = { ...bucket, hydrated: true };
    try {
      const raw = window.localStorage.getItem(seenKey);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          bucket = {
            ...bucket,
            seen: parsed.filter((item) => typeof item === "string"),
          };
        }
      }
    } catch {
      bucket = { ...bucket, seen: [] };
    }
    const best = window.localStorage.getItem(bestKey);
    if (best !== null && best !== "" && !Number.isNaN(Number(best))) {
      bucket = { ...bucket, best: Number(best) };
    }
  }

  function emit() {
    for (const listener of listeners) listener();
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSeen() {
      hydrate();
      return bucket.seen;
    },
    getServerSeen() {
      return emptySeen;
    },
    getBest() {
      hydrate();
      return bucket.best;
    },
    getServerBest() {
      return null;
    },
    markSeen(id) {
      hydrate();
      if (bucket.seen.includes(id)) return;
      bucket = { ...bucket, seen: [...bucket.seen, id] };
      window.localStorage.setItem(seenKey, JSON.stringify(bucket.seen));
      emit();
    },
    clearSeen() {
      hydrate();
      bucket = { ...bucket, seen: [] };
      window.localStorage.removeItem(seenKey);
      emit();
    },
    saveBest(score) {
      hydrate();
      const next = bucket.best === null ? score : Math.max(bucket.best, score);
      if (next === bucket.best) return;
      bucket = { ...bucket, best: next };
      window.localStorage.setItem(bestKey, String(next));
      emit();
    },
  };
}

export function progressStore(day: string) {
  let store = stores.get(day);
  if (!store) {
    store = makeStore(day);
    stores.set(day, store);
  }
  return store;
}

const day1 = progressStore("day1");

export const subscribeProgress = day1.subscribe;
export const getSeen = day1.getSeen;
export const getServerSeen = day1.getServerSeen;
export const getBest = day1.getBest;
export const getServerBest = day1.getServerBest;
export const markSeen = day1.markSeen;
export const clearSeen = day1.clearSeen;
export const saveBest = day1.saveBest;
