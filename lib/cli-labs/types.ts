export type CliVisualKind = "wlc" | "switch";

export type CliVisualState = {
  kind: CliVisualKind;
  title: { ko: string; en: string };
  subtitle?: { ko: string; en: string };
  nodes: { id: string; label: string; role: string; tone?: "ok" | "warn" | "mute" }[];
  links?: { from: string; to: string; label?: string; tone?: "ok" | "warn" | "mute" }[];
  chips?: { label: string; value: string }[];
};

export type CliCommand = {
  /** Normalized match key, lowercase */
  match: string | RegExp;
  aliases?: string[];
  hint?: { ko: string; en: string };
  output: { ko: string; en: string };
  visual?: CliVisualState;
};

export type CliLabSpec = {
  id: string;
  prompt: string;
  title: { ko: string; en: string };
  intro: { ko: string; en: string };
  starter: string[];
  commands: CliCommand[];
  idleVisual: CliVisualState;
  unknown: { ko: string; en: string };
};
