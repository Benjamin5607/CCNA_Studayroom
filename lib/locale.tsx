"use client";

import { useSyncExternalStore } from "react";

export type Locale = "ko" | "en";

const KEY = "ccna-locale";
const listeners = new Set<() => void>();
let current: Locale = "ko";
let hydrated = false;

function readStored(): Locale {
  if (typeof window === "undefined") return "ko";
  const stored = window.localStorage.getItem(KEY);
  return stored === "en" ? "en" : "ko";
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  current = readStored();
}

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getLocale() {
  hydrate();
  return current;
}

function getServerLocale(): Locale {
  return "ko";
}

export function setLocale(next: Locale) {
  hydrate();
  if (current === next) return;
  current = next;
  window.localStorage.setItem(KEY, next);
  emit();
}

export function useLocale() {
  const locale = useSyncExternalStore(subscribe, getLocale, getServerLocale);
  return { locale, setLocale };
}
