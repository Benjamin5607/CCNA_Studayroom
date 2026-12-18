"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { examLabs } from "@/lib/data/examLabs";
import { commandMatches } from "@/lib/engine/commandMatch";
import { gradeLab } from "@/lib/engine/grader";
import { createDeviceRuntime, execLine, promptFor } from "@/lib/engine/iosStateMachine";
import type {
  DeviceRuntime,
  GradeResult,
  LabScenario,
  StudyMode,
  WalkthroughStep,
} from "@/lib/engine/types";
import { randomizeLab } from "@/lib/lab/randomizeLab";

export type TerminalLine = { kind: "in" | "out" | "sys"; text: string };

export function flattenWalkthrough(lab: LabScenario): WalkthroughStep[] {
  return lab.tasks.flatMap((task) => task.walkthrough || []);
}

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
  studyMode: StudyMode;
  taskLang: "en" | "ko";
  guideStep: number;
  gradedReveal: boolean;
  loadLab: (lab: LabScenario) => void;
  selectDevice: (id: string) => void;
  runCommand: (raw: string) => { output: string; prompt: string; guidedOk?: boolean };
  appendSys: (deviceId: string, text: string) => void;
  grade: () => void;
  importLab: (lab: LabScenario) => void;
  startTimer: (minutes?: number) => void;
  clearTimer: () => void;
  setStudyMode: (mode: StudyMode) => void;
  setTaskLang: (lang: "en" | "ko") => void;
  randomizeActive: () => void;
  getActiveDevice: () => DeviceRuntime | null;
  getActiveLab: () => LabScenario | null;
  getPrompt: () => string;
  getGuideSteps: () => WalkthroughStep[];
  getCurrentGuideStep: () => WalkthroughStep | null;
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

const initialLab = examLabs[0];

export const useLabStore = create<LabState>()(
  persist(
    (set, get) => ({
      labs: examLabs,
      activeLabId: initialLab.id,
      activeDeviceId: initialLab.devices[0]?.id || "",
      devices: bootDevices(initialLab),
      history: emptyHistory(initialLab),
      commandHistory: {},
      gradeResults: [],
      saveWarning: undefined,
      score: undefined,
      timerEndsAt: null,
      studyMode: "guided",
      taskLang: "en",
      guideStep: 0,
      gradedReveal: false,
      loadLab: (lab) => {
        const mode = get().studyMode;
        set({
          activeLabId: lab.id,
          activeDeviceId: lab.devices[0]?.id || "",
          devices: bootDevices(lab),
          history: emptyHistory(lab),
          commandHistory: {},
          gradeResults: [],
          saveWarning: undefined,
          score: undefined,
          guideStep: 0,
          gradedReveal: false,
          timerEndsAt: mode === "exam" ? Date.now() + 8 * 60_000 : null,
        });
        const first = flattenWalkthrough(lab)[0];
        if (first) set({ activeDeviceId: first.deviceId });
      },
      selectDevice: (id) => set({ activeDeviceId: id }),
      runCommand: (raw) => {
        const state = get();
        let deviceId = state.activeDeviceId;
        const activeLab = state.getActiveLab();
        const steps = activeLab ? flattenWalkthrough(activeLab) : [];
        const step = state.studyMode === "guided" ? steps[state.guideStep] : null;
        if (step && step.deviceId !== deviceId) {
          deviceId = step.deviceId;
        }
        const device = state.devices[deviceId];
        if (!device) return { output: "", prompt: "" };

        let guidedOk = false;
        if (step && state.studyMode === "guided") {
          if (commandMatches(raw, step.command, device.mode)) {
            guidedOk = true;
          }
        }

        const result = execLine(device, raw);
        const prompt = promptFor(device);
        const lines: TerminalLine[] = [
          ...(state.history[device.id] || []),
          { kind: "in", text: `${prompt} ${raw}` },
        ];
        if (result.output) lines.push({ kind: "out", text: result.output });
        if (state.studyMode === "guided" && step) {
          if (guidedOk) {
            lines.push({ kind: "sys", text: `✓ Guided step ${state.guideStep + 1}/${steps.length} OK` });
          } else {
            lines.push({
              kind: "sys",
              text: `→ Expected: ${step.command}`,
            });
          }
        }
        const cmdHist = [...(state.commandHistory[device.id] || []), raw].slice(-100);
        set({
          activeDeviceId: device.id,
          devices: { ...state.devices, [device.id]: result.device },
          history: { ...state.history, [device.id]: lines },
          commandHistory: { ...state.commandHistory, [device.id]: cmdHist },
          guideStep: guidedOk ? Math.min(state.guideStep + 1, Math.max(steps.length, 1)) : state.guideStep,
        });
        // Auto-switch to next step's device
        if (guidedOk) {
          const nextStep = steps[state.guideStep + 1];
          if (nextStep) set({ activeDeviceId: nextStep.deviceId });
        }
        return { output: result.output, prompt: promptFor(result.device), guidedOk };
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
          gradedReveal: true,
        });
      },
      importLab: (lab) => {
        const labs = [...get().labs.filter((l) => l.id !== lab.id), lab];
        set({ labs });
        get().loadLab(lab);
      },
      startTimer: (minutes = 8) => set({ timerEndsAt: Date.now() + minutes * 60_000 }),
      clearTimer: () => set({ timerEndsAt: null }),
      setStudyMode: (mode) => {
        set({
          studyMode: mode,
          gradedReveal: mode === "guided",
          gradeResults: mode === "exam" ? [] : get().gradeResults,
          timerEndsAt: mode === "exam" ? Date.now() + 8 * 60_000 : null,
          guideStep: 0,
        });
      },
      setTaskLang: (lang) => set({ taskLang: lang }),
      randomizeActive: () => {
        const lab = get().getActiveLab();
        if (!lab) return;
        const next = randomizeLab(lab);
        get().importLab(next);
      },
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
      getGuideSteps: () => {
        const lab = get().getActiveLab();
        return lab ? flattenWalkthrough(lab) : [];
      },
      getCurrentGuideStep: () => {
        const steps = get().getGuideSteps();
        return steps[get().guideStep] || null;
      },
    }),
    {
      name: "ccna-lab-simulator-v3",
      partialize: (state) => ({
        labs: state.labs,
        activeLabId: state.activeLabId,
        activeDeviceId: state.activeDeviceId,
        devices: state.devices,
        history: state.history,
        commandHistory: state.commandHistory,
        studyMode: state.studyMode,
        taskLang: state.taskLang,
        guideStep: state.guideStep,
      }),
      merge: (persisted, current) => {
        const saved = (persisted || {}) as Partial<LabState>;
        const byId = new Map<string, LabScenario>();
        for (const lab of examLabs) byId.set(lab.id, lab);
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
