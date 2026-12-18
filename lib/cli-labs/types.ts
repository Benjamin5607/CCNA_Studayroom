export type DeviceKind =
  | "pc"
  | "phone"
  | "hub"
  | "switch"
  | "router"
  | "ap"
  | "wlc"
  | "server"
  | "cloud"
  | "mls";

export type CliNode = {
  id: string;
  label: string;
  role: string;
  kind: DeviceKind;
  /** Percent of canvas width (0–100) */
  x: number;
  /** Percent of canvas height (0–100) */
  y: number;
  tone?: "ok" | "warn" | "mute" | "active";
};

export type CliLink = {
  from: string;
  to: string;
  label?: string;
  tone?: "ok" | "warn" | "mute" | "blocked";
};

export type CliPacket = {
  from: string;
  to: string;
  label?: string;
  style?: "unicast" | "broadcast" | "blocked" | "tunnel" | "control";
  /** Stagger delay in ms for multiple packets */
  delayMs?: number;
};

export type CliVisualState = {
  /** @deprecated kept for older call sites; ignored by the SVG stage */
  kind?: string;
  title: { ko: string; en: string };
  subtitle?: { ko: string; en: string };
  nodes: CliNode[];
  links?: CliLink[];
  packets?: CliPacket[];
  chips?: { label: string; value: string }[];
};

export type CliCommand = {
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
