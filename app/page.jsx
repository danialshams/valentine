"use client";

import { useState } from "react";

function EnvelopeFlap({ position }) {
  return (
    <>
      <span
        className={"envelope-flap-shadow envelope-flap-shadow--" + position}
        aria-hidden="true"
      />
      <span
        className={"envelope-flap envelope-flap--" + position}
        aria-hidden="true"
      />
    </>
  );
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className={"valentine-stage" + (isOpen ? " is-open" : "")}>
      <button
        className="envelope-trigger"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "بستن دوباره نامه" : "باز کردن نامه"}
        aria-pressed={isOpen}
      >
        <section className="letter-reveal" aria-hidden={!isOpen}>
          <article className="letter-sheet">
            <span className="letter-eyebrow">A PRIVATE LITTLE NOTE</span>
            <span className="letter-ornament" aria-hidden="true">✦</span>
            <h1>برای تو</h1>
            <p className="letter-intro">یه نامه کوچولو، فقط برای تو...</p>
            <span className="letter-divider" aria-hidden="true" />
            <span className="letter-line letter-line--long" />
            <span className="letter-line letter-line--medium" />
            <span className="letter-line letter-line--long" />
            <span className="letter-line letter-line--short" />
            <span className="letter-signature">با عشق، همیشه ♥</span>
          </article>
        </section>

        <div className="envelope-scene" aria-hidden="true">
          <div className="envelope-shell">
            <EnvelopeFlap position="left" />
            <EnvelopeFlap position="right" />
            <EnvelopeFlap position="bottom" />
            <EnvelopeFlap position="top" />

            <svg className="envelope-fold-lines" viewBox="0 0 1000 640" preserveAspectRatio="none">
              <path d="M0 0 L500 320 L0 640 M1000 0 L500 320 L1000 640" />
              <path className="fold-highlight" d="M0 0 L500 320 L1000 0 M0 640 L500 320 L1000 640" />
            </svg>

            <span className="seal-orbit" />
            <span className="wax-seal">
              <span className="wax-seal__face" />
              <span className="wax-seal__inner-ring" />
              <span className="wax-seal__heart">♥</span>
              <span className="wax-seal__shine" />
            </span>
          </div>
        </div>
      </button>
    </main>
  );
}
