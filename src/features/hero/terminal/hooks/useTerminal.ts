"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { createEntry, useTerminalContext } from "../context/terminalStore";

const commandMap: Record<string, { description: string; path?: string; output: string[] }> = {
  help: {
    description: "Show available commands.",
    output: [
      "Available commands:",
      "  help",
      "  clear",
      "  portfolio",
      "  services",
      "  hardware",
      "  software",
      "  contact",
      "  about",
      "  pricing",
      "  whoami",
    ],
  },
  clear: {
    description: "Clear the terminal screen.",
    output: ["Terminal cleared."],
  },
  portfolio: {
    description: "Open the portfolio experience.",
    path: "/portfolio",
    output: ["Initializing portfolio protocol...", "Traversing through the build archive...", "Loading the workspace..."],
  },
  services: {
    description: "Open the services overview.",
    path: "/services",
    output: [
      "Initializing service matrix...",
      "Routes available: /services/hardware | /services/software",
      "Loading the experience...",
    ],
  },
  hardware: {
    description: "Open the hardware infrastructure engineering page.",
    path: "/services/hardware",
    output: [
      "Initializing hardware blueprint...",
      "Mapping infrastructure, assembly, network, and server layers...",
      "Loading /services/hardware...",
    ],
  },
  software: {
    description: "Open the software solutions architecture page.",
    path: "/services/software",
    output: [
      "Initializing software architecture schematic...",
      "Mapping interface, application, mobile, and deployment layers...",
      "Loading /services/software...",
    ],
  },
  "services hardware": {
    description: "Open the hardware infrastructure engineering page.",
    path: "/services/hardware",
    output: [
      "Initializing hardware blueprint...",
      "Mapping infrastructure, assembly, network, and server layers...",
      "Loading /services/hardware...",
    ],
  },
  "services software": {
    description: "Open the software solutions architecture page.",
    path: "/services/software",
    output: [
      "Initializing software architecture schematic...",
      "Mapping interface, application, mobile, and deployment layers...",
      "Loading /services/software...",
    ],
  },
  contact: {
    description: "Open the contact experience.",
    path: "/contact",
    output: ["Initializing contact channel...", "Routing your signal...", "Connecting to the response layer..."],
  },
  about: {
    description: "Open the about experience.",
    path: "/about",
    output: ["Initializing profile stack...", "Tracing the origin story...", "Preparing the overview..."],
  },
  pricing: {
    description: "Open the pricing experience.",
    path: "/pricing",
    output: ["Initializing pricing engine...", "Calculating the package map...", "Loading the proposal..."],
  },
  whoami: {
    description: "Identify the active operator.",
    output: ["Identity established.", "Operator: guest"],
  },
};

function wait(ms: number, signal: AbortSignal): Promise<boolean> {
  if (signal.aborted) {
    return Promise.resolve(false);
  }

  return new Promise((resolve) => {
    const onAbort = () => {
      window.clearTimeout(timer);
      resolve(false);
    };

    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve(true);
    }, ms);

    signal.addEventListener("abort", onAbort, { once: true });
  });
}

export function useTerminal() {
  const router = useRouter();
  const terminal = useTerminalContext();
  const abortControllerRef = useRef<AbortController | null>(null);

  const cancelPendingOperations = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const { subscribeReset } = terminal;

  useEffect(() => {
    const unsubscribe = subscribeReset(cancelPendingOperations);
    return () => {
      unsubscribe();
      cancelPendingOperations();
    };
  }, [cancelPendingOperations, subscribeReset]);

  useEffect(() => {
    if (!terminal.cursorVisible) {
      return;
    }

    const interval = window.setInterval(() => {
      terminal.setCursorVisible((value) => !value);
    }, 500);

    return () => window.clearInterval(interval);
  }, [terminal]);

  const typeOutput = useCallback(
    async (content: string, signal: AbortSignal): Promise<boolean> => {
      if (signal.aborted) {
        return false;
      }

      terminal.setActiveOutput("");

      for (const char of content) {
        if (signal.aborted) {
          return false;
        }
        terminal.setActiveOutput((current) => current + char);
        const completed = await wait(18, signal);
        if (!completed || signal.aborted) {
          return false;
        }
      }

      return true;
    },
    [terminal],
  );

  const submitCommand = useCallback(
    async (rawValue: string) => {
      const command = rawValue.trim().toLowerCase();
      if (!command) {
        return;
      }

      cancelPendingOperations();
      const controller = new AbortController();
      abortControllerRef.current = controller;
      const { signal } = controller;

      if (command === "clear") {
        terminal.clearTerminal();
        return;
      }

      terminal.appendEntry(createEntry("command", `guest@lms-traverse:~$ ${command}`));
      terminal.setInput("");
      terminal.setProcessing(true);
      terminal.setPlaceholderPaused(true);
      terminal.setActiveCommand(command);
      terminal.setActiveOutput("");

      const action = commandMap[command];
      if (!action) {
        const message = "Command not found. Try 'help' for a list of supported commands.";
        const completed = await typeOutput(message, signal);
        if (!completed || signal.aborted) {
          return;
        }
        terminal.appendEntry(createEntry("output", message));
        terminal.setProcessing(false);
        terminal.setActiveOutput("");
        return;
      }

      const outputText = action.output.join("\n");
      const completedTyping = await typeOutput(outputText, signal);
      if (!completedTyping || signal.aborted) {
        return;
      }

      terminal.appendEntry(createEntry("output", outputText));
      terminal.setActiveOutput("");

      if (action.path) {
        const completedDelay = await wait(450, signal);
        if (!completedDelay || signal.aborted) {
          return;
        }
        router.push(action.path);
      }

      if (!signal.aborted) {
        terminal.setProcessing(false);
      }
    },
    [cancelPendingOperations, router, terminal, typeOutput],
  );

  return useMemo(
    () => ({
      activeCommand: terminal.activeCommand,
      activeOutput: terminal.activeOutput,
      submitCommand,
    }),
    [submitCommand, terminal.activeCommand, terminal.activeOutput],
  );
}
