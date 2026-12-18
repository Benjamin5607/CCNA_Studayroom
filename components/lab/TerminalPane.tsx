"use client";

import { useEffect, useRef } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";
import { helpFor, tabComplete } from "@/lib/engine/iosParser";
import { useLabStore } from "@/lib/store/useLabStore";

export function TerminalPane() {
  const hostRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<Terminal | null>(null);
  const fitRef = useRef<FitAddon | null>(null);
  const lineRef = useRef("");
  const histIdx = useRef<number>(-1);
  const activeDeviceId = useLabStore((s) => s.activeDeviceId);
  const history = useLabStore((s) => s.history[s.activeDeviceId] || []);
  const getPrompt = useLabStore((s) => s.getPrompt);
  const runCommand = useLabStore((s) => s.runCommand);
  const getActiveDevice = useLabStore((s) => s.getActiveDevice);
  const commandHistory = useLabStore((s) => s.commandHistory);

  useEffect(() => {
    if (!hostRef.current || termRef.current) return;
    const term = new Terminal({
      cursorBlink: true,
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      fontSize: 13,
      theme: {
        background: "#1c241c",
        foreground: "#d7e7d0",
        cursor: "#9fdf8f",
        selectionBackground: "#3d6b4f",
      },
      convertEol: true,
    });
    const fit = new FitAddon();
    term.loadAddon(fit);
    term.open(hostRef.current);
    fit.fit();
    termRef.current = term;
    fitRef.current = fit;

    const onResize = () => fit.fit();
    window.addEventListener("resize", onResize);

    term.onData((data) => {
      const device = useLabStore.getState().getActiveDevice();
      if (!device) return;
      const mode = device.mode;

      if (data === "\t") {
        const result = tabComplete(lineRef.current, mode);
        if (result.completed) {
          term.write("\r\x1b[K" + getPrompt() + " " + result.completed);
          lineRef.current = result.completed;
        } else if (result.candidates?.length) {
          term.write("\r\n" + result.candidates.join("  ") + "\r\n" + getPrompt() + " " + lineRef.current);
        }
        return;
      }

      if (data === "?") {
        const help = helpFor(lineRef.current, mode);
        term.write("?\r\n" + help + getPrompt() + " " + lineRef.current);
        return;
      }

      if (data === "\r") {
        const cmd = lineRef.current;
        term.write("\r\n");
        lineRef.current = "";
        histIdx.current = -1;
        if (cmd.trim()) {
          const { output } = runCommand(cmd);
          if (output) term.write(output.replace(/\n/g, "\r\n") + "\r\n");
        }
        term.write(getPrompt() + " ");
        return;
      }

      if (data === "\u007f") {
        if (lineRef.current.length > 0) {
          lineRef.current = lineRef.current.slice(0, -1);
          term.write("\b \b");
        }
        return;
      }

      // Ctrl+C
      if (data === "\u0003") {
        term.write("^C\r\n" + getPrompt() + " ");
        lineRef.current = "";
        return;
      }

      // Ctrl+Z
      if (data === "\u001a") {
        term.write("^Z\r\n");
        lineRef.current = "";
        const { output } = runCommand("end");
        if (output) term.write(output.replace(/\n/g, "\r\n") + "\r\n");
        term.write(getPrompt() + " ");
        return;
      }

      // Ignore other controls
      if (data < " " && data !== "\t") return;

      lineRef.current += data;
      term.write(data);
    });

    term.onKey(({ domEvent }) => {
      const hist = useLabStore.getState().commandHistory[useLabStore.getState().activeDeviceId] || [];
      if (domEvent.key === "ArrowUp") {
        domEvent.preventDefault();
        if (!hist.length) return;
        if (histIdx.current < 0) histIdx.current = hist.length - 1;
        else histIdx.current = Math.max(0, histIdx.current - 1);
        const cmd = hist[histIdx.current] || "";
        lineRef.current = cmd;
        term.write("\r\x1b[K" + getPrompt() + " " + cmd);
      }
      if (domEvent.key === "ArrowDown") {
        domEvent.preventDefault();
        if (histIdx.current < 0) return;
        histIdx.current += 1;
        if (histIdx.current >= hist.length) {
          histIdx.current = -1;
          lineRef.current = "";
          term.write("\r\x1b[K" + getPrompt() + " ");
          return;
        }
        const cmd = hist[histIdx.current] || "";
        lineRef.current = cmd;
        term.write("\r\x1b[K" + getPrompt() + " " + cmd);
      }
    });

    term.focus();
    return () => {
      window.removeEventListener("resize", onResize);
      term.dispose();
      termRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount once
  }, []);

  // Redraw when device tab changes
  useEffect(() => {
    const term = termRef.current;
    if (!term) return;
    term.reset();
    const lines = useLabStore.getState().history[activeDeviceId] || [];
    for (const entry of lines) {
      term.writeln(entry.text.replace(/\n/g, "\r\n"));
    }
    lineRef.current = "";
    histIdx.current = -1;
    term.write(getPrompt() + " ");
    term.focus();
    fitRef.current?.fit();
  }, [activeDeviceId, getPrompt]);

  // Keep unused refs honest for lint when history updates from elsewhere
  void history;
  void commandHistory;
  void getActiveDevice;

  return <div ref={hostRef} className="h-full min-h-[280px] w-full rounded-xl bg-[#1c241c] p-2" />;
}
