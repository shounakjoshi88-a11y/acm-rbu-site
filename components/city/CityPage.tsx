"use client";

import { links, styles, scripts } from "@/generated/city-fold";
import { useThemeScripts } from "@/components/useThemeScripts";

const BACKGROUNDS = [
  "radial-gradient(ellipse at 50% 40%,#f7deb4,#dcb687 85%)",
  "radial-gradient(ellipse at 50% 40%,#ddd0bb,#a49685 85%)",
  "radial-gradient(ellipse at 50% 40%,#5e4d8c,#221b48 85%)",
  "radial-gradient(ellipse at 50% 40%,#1d2366,#060920 85%)",
  "radial-gradient(ellipse at 50% 40%,#f6d7ba,#97c0c8 85%)",
  "radial-gradient(ellipse at 50% 40%,#bdd4c6,#8fb1a3 85%)",
];

/**
 * React shell for the city fold theme. The original self-contained script
 * renders the chapter content and runs the book, so the placeholders below
 * keep the exact ids and classes that script expects.
 */
export default function CityPage() {
  useThemeScripts(scripts);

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
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <a className="skip" href="#main">Skip to content</a>
      <header id="top" />
      <div id="page">
        <main id="main" tabIndex={-1}>
          <section id="hero" aria-labelledby="hero-title">
            {BACKGROUNDS.map((background, i) => (
              <div className="bg" key={i} style={{ background }} />
            ))}
            <div id="copy" />
            <div id="viz">
              <div id="stage" />
              <button className="ar" id="pv" aria-label="Previous chapter" />
              <button className="ar" id="nx" aria-label="Next chapter" />
              <div id="ttl" className="c" aria-live="polite" />
              <button id="hctl" aria-label="Show book controls" hidden />
            </div>
            <div className="cue" aria-hidden="true" />
          </section>
          <div className="chapters" id="chapters" />
        </main>
        <footer className="foot" id="foot" />
      </div>
    </>
  );
}
