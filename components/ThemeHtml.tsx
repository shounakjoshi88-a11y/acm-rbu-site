"use client";

import { useEffect } from "react";

type ScriptSpec = { code?: string; src?: string; type?: string };
type LinkSpec = { rel: string; href: string; crossOrigin?: boolean };

type Props = {
  body: string;
  styles: string;
  links: LinkSpec[];
  scripts: ScriptSpec[];
};

/**
 * Renders a theme's exact HTML and runs its own scripts in document order.
 * Scripts are real script elements, so top-level consts are shared between
 * them, exactly as they are in the standalone HTML files.
 */
export default function ThemeHtml({ body, styles, links, scripts }: Props) {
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

  return (
    <>
      {links.map((link, i) => (
        <link
          key={`${link.href}-${i}`}
          rel={link.rel}
          href={link.href}
          crossOrigin={link.crossOrigin ? "anonymous" : undefined}
        />
      ))}
      {styles ? <style dangerouslySetInnerHTML={{ __html: styles }} /> : null}
      <div dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
