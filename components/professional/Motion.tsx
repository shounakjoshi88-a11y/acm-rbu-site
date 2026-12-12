"use client";

import { useEffect } from "react";

/**
 * Adds one orchestrated entrance and one quiet scroll reveal per section.
 * Content is visible by default; the hiding styles only apply once this
 * component has mounted, so the page never depends on JavaScript for access.
 */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    root.classList.add("motion-ready");

    const progress = document.createElement("div");
    progress.className = "scroll-line";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);
    const updateProgress = () => {
      const travel = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${travel > 0 ? window.scrollY / travel : 0})`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const sections = Array.from(document.querySelectorAll("main section")).filter(
      (section) => !section.classList.contains("hero"),
    );
    sections.forEach((section) => section.setAttribute("data-reveal", ""));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      progress.remove();
      sections.forEach((section) => section.removeAttribute("data-reveal"));
      root.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
