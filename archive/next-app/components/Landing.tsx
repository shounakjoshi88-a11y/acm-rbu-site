"use client";

/**
 * Loads the self-contained ACM RBU landing page (acm-landing-fixed-v3.html)
 * into this Next.js route. Its own CSS and scripts are injected verbatim so
 * the page is pixel-for-pixel the file Shounak made. The HTML lives in
 * public/landing.html and is served at /next/landing.html.
 */

import { useEffect, useRef } from "react";

export default function Landing() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    const added: (HTMLElement | null)[] = [];

    (async () => {
      try {
        const res = await fetch("/next/landing.html");
        if (!res.ok) return;
        const html = await res.text();
        if (!alive || !hostRef.current) return;

        const doc = new DOMParser().parseFromString(html, "text/html");
        const scripts = Array.from(doc.querySelectorAll("script"))
          .filter((s) => !s.type || s.type === "text/javascript" || s.type === "application/javascript")
          .map((s) => ({ code: s.textContent || "", type: s.type }));
        doc.querySelectorAll("script").forEach((s) => s.remove());

        // head links (fonts, icon) and the page stylesheet
        doc.querySelectorAll<HTMLLinkElement>("link[rel='stylesheet'], link[rel='preconnect']").forEach((l) => {
          const link = document.createElement("link");
          link.rel = l.rel;
          link.href = l.href;
          if (l.crossOrigin) link.crossOrigin = l.crossOrigin;
          document.head.appendChild(link);
          added.push(link);
        });
        const style = document.createElement("style");
        style.textContent = doc.querySelector("style")?.textContent ?? "";
        document.head.appendChild(style);
        added.push(style);

        hostRef.current.innerHTML = doc.body.innerHTML;

        // append real script elements so they share global scope (the source
        // defines a top-level const ACM that the later bundle relies on)
        for (const { code, type } of scripts) {
          if (!code.trim()) continue;
          const script = document.createElement("script");
          if (type) script.type = type;
          script.textContent = code;
          document.body.appendChild(script);
          added.push(script);
        }

        // keep the route back to the classic page available
        const nav = document.querySelector("#top nav[aria-label='Sections']");
        if (nav && !document.getElementById("classic-link")) {
          const a = document.createElement("a");
          a.id = "classic-link";
          a.href = "/";
          a.textContent = "Cube page";
          nav.appendChild(a);
        }
      } catch (err) {
        console.error("landing load", err);
      }
    })();

    return () => {
      alive = false;
      added.forEach((el) => el?.remove());
    };
  }, []);

  return <div ref={hostRef} className="landing-host" />;
}
