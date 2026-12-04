"use client";

import { useEffect } from "react";

export type ScriptSpec = { code?: string; src?: string; type?: string };

/** Appends the source theme's scripts in order, after React has rendered its DOM. */
export function useThemeScripts(scripts: ScriptSpec[]) {
  useEffect(() => {
    let cancelled = false;
    const added: HTMLScriptElement[] = [];

    const run = async () => {
      for (const spec of scripts) {
        if (cancelled) return;
        const el = document.createElement("script");
        if (spec.type) el.type = spec.type;
        if (spec.src) el.src = spec.src;
        else el.textContent = spec.code ?? "";
        document.body.appendChild(el);
        added.push(el);
        if (spec.src) {
          await new Promise<void>((resolve) => {
            el.addEventListener("load", () => resolve(), { once: true });
            el.addEventListener("error", () => resolve(), { once: true });
          });
        }
      }
    };

    void run();
    return () => {
      cancelled = true;
      added.forEach((el) => el.remove());
    };
  }, [scripts]);
}
