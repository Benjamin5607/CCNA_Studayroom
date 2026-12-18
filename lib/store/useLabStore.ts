"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { sampleLabs } from "@/lib/data/sampleLabs";
import { gradeLab } from "@/lib/engine/grader";
import { createDeviceRuntime, execLine, promptFor } from "@/lib/engine/iosStateMachine";
import type { DeviceRuntime, GradeResult, LabScenario } from "@/lib/engine/types";

export type TerminalLine = { kind: "in" | "out" | "sys"; text: string };

type LabState = {
  labs: LabScenario[];
  activeLabId: string;
  activeDeviceId: string;
  devices: Record<string, DeviceRuntime>;
  history: Record<string, TerminalLine[]>;
  commandHistory: Record<string, string[]>;
  gradeResults: GradeResult[];
  saveWarning?: string;
  score?: number;
  timerEndsAt: number | null;
  llm: { baseUrl: string; apiKey: string; model: string };
  loadLab: (lab: LabScenario) => void;
  selectDevice: (id: string) => void;
  runCommand: (raw: string) => { output: string; prompt: string };
  appendSys: (deviceId: string, text: string) => void;
  grade: () => void;
  importLab: (lab: LabScenario) => void;
  startTimer: (minutes?: number) => void;
  clearTimer: () => void;
  setLlm: (partial: Partial<LabState["llm"]>) => void;
  getActiveDevice: () => DeviceRuntime | null;
  getActiveLab: () => LabScenario | null;
  getPrompt: () => string;
};

function bootDevices(lab: LabScenario): Record<string, DeviceRuntime> {
  const devices: Record<string, DeviceRuntime> = {};
  for (const d of lab.devices) {
    devices[d.id] = createDeviceRuntime(d.id, d.type, d.initialConfig);
  }
  return devices;
}

function emptyHistory(lab: LabScenario): Record<string, TerminalLine[]> {
  const history: Record<string, TerminalLine[]> = {};
  for (const d of lab.devices) {
    history[d.id] = [
      { kind: "sys", text: `${d.type === "switch" ? "Switch" : "Router"} console — type ? for help` },
    ];
  }
  return history;
}

const initialLab = sampleLabs[0];

export const useLabStore = create<LabState>()(
  persist(
    (set, get) => ({
      labs: sampleLabs,
      activeLabId: initialLab.id,
      activeDeviceId: initialLab.devices[0]?.id || "",
      devices: bootDevices(initialLab),
      history: emptyHistory(initialLab),
      commandHistory: {},
      gradeResults: [],
      saveWarning: undefined,
      score: undefined,
      timerEndsAt: null,
      llm: {
        baseUrl: "",
        apiKey: "",
        model: "gpt-4o-mini",
      },
      loadLab: (lab) => {
        set({
          activeLabId: lab.id,
          activeDeviceId: lab.devices[0]?.id || "",
          devices: bootDevices(lab),
          history: emptyHistory(lab),
          commandHistory: {},
          gradeResults: [],
          saveWarning: undefined,
          score: undefined,
          timerEndsAt: null,
        });
      },
      selectDevice: (id) => set({ activeDeviceId: id }),
      runCommand: (raw) => {
        const state = get();
        const device = state.devices[state.activeDeviceId];
        if (!device) return { output: "", prompt: "" };
        const result = execLine(device, raw);
        const prompt = promptFor(device);
        const lines: TerminalLine[] = [
          ...(state.history[device.id] || []),
          { kind: "in", text: `${prompt} ${raw}` },
        ];
        if (result.output) lines.push({ kind: "out", text: result.output });
        const cmdHist = [...(state.commandHistory[device.id] || []), raw].slice(-100);
        set({
          devices: { ...state.devices, [device.id]: result.device },
          history: { ...state.history, [device.id]: lines },
          commandHistory: { ...state.commandHistory, [device.id]: cmdHist },
        });
        return { output: result.output, prompt: promptFor(result.device) };
      },
      appendSys: (deviceId, text) => {
        const state = get();
        const lines = [...(state.history[deviceId] || []), { kind: "sys" as const, text }];
        set({ history: { ...state.history, [deviceId]: lines } });
      },
      grade: () => {
        const state = get();
        const lab = state.labs.find((l) => l.id === state.activeLabId) || state.getActiveLab();
        if (!lab) return;
        const graded = gradeLab(lab, state.devices);
        set({
          gradeResults: graded.results,
          saveWarning: graded.saveWarning,
          score: graded.score,
        });
      },
      importLab: (lab) => {
        const labs = [...get().labs.filter((l) => l.id !== lab.id), lab];
        set({ labs });
        get().loadLab(lab);
      },
      startTimer: (minutes = 8) => set({ timerEndsAt: Date.now() + minutes * 60_000 }),
      clearTimer: () => set({ timerEndsAt: null }),
      setLlm: (partial) => set({ llm: { ...get().llm, ...partial } }),
      getActiveDevice: () => {
        const state = get();
        return state.devices[state.activeDeviceId] || null;
      },
      getActiveLab: () => {
        const state = get();
        return state.labs.find((l) => l.id === state.activeLabId) || null;
      },
      getPrompt: () => {
        const device = get().getActiveDevice();
        return device ? promptFor(device) : "";
      },
    }),
    {
      name: "ccna-lab-simulator-v1",
      partialize: (state) => ({
        labs: state.labs,
        activeLabId: state.activeLabId,
        activeDeviceId: state.activeDeviceId,
        devices: state.devices,
        history: state.history,
        commandHistory: state.commandHistory,
        llm: state.llm,
      }),
      merge: (persisted, current) => {
        const saved = (persisted || {}) as Partial<LabState>;
        const byId = new Map<string, LabScenario>();
        for (const lab of sampleLabs) byId.set(lab.id, lab);
        for (const lab of saved.labs || []) byId.set(lab.id, lab);
        return {
          ...current,
          ...saved,
          labs: [...byId.values()],
        };
      },
    },
  ),
);
