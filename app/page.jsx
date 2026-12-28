"use client";

import { useState } from "react";

const floatingHearts = [
  { left: "8%", top: "17%", delay: "0s", size: "15px", opacity: 0.32 },
  { left: "18%", top: "74%", delay: "1.1s", size: "11px", opacity: 0.22 },
  { left: "83%", top: "18%", delay: "0.6s", size: "18px", opacity: 0.28 },
  { left: "91%", top: "67%", delay: "1.7s", size: "12px", opacity: 0.24 },
  { left: "73%", top: "83%", delay: "2.2s", size: "10px", opacity: 0.2 },
  { left: "28%", top: "25%", delay: "2.7s", size: "9px", opacity: 0.19 },
];

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  function toggleEnvelope() {
    setIsOpen((current) => !current);
  }

  return (
    <main className="page-shell">
      <div className="ambient-glow ambient-glow-left" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-right" aria-hidden="true" />

      {floatingHearts.map((heart, index) => (
        <span
          className="floating-heart"
          key={index}
          style={{
            left: heart.left,
            top: heart.top,
            animationDelay: heart.delay,
            fontSize: heart.size,
            opacity: heart.opacity,
          }}
          aria-hidden="true"
        >
          ♥
        </span>
      ))}

      <section className="letter-intro" aria-label="نامه عاشقانه">
        <span className="eyebrow">
          <span className="eyebrow-line" />
          A LITTLE LOVE LETTER
          <span className="eyebrow-line" />
        </span>
        <h1>یه نامه برای تو</h1>
        <p className="intro-copy">یه چیز کوچولو برات دارم...</p>

        <button
          className={"envelope-button" + (isOpen ? " is-open" : "")}
          type="button"
          onClick={toggleEnvelope}
          aria-label={isOpen ? "بستن پاکت نامه" : "باز کردن پاکت نامه"}
          aria-pressed={isOpen}
        >
          <span className="envelope-shadow" aria-hidden="true" />
          <span className="envelope">
            <span className="envelope-window">
              <span className="envelope-back" />

              <span className="letter-paper">
                <span className="paper-heart" aria-hidden="true">♥</span>
                <span className="paper-heading">برای تو</span>
                <span className="paper-rule paper-rule-one" />
                <span className="paper-rule paper-rule-two" />
                <span className="paper-rule paper-rule-three" />
                <span className="paper-small-heart" aria-hidden="true">♡</span>
              </span>

              <span className="envelope-side envelope-side-left" />
              <span className="envelope-side envelope-side-right" />
              <span className="envelope-bottom" />
            </span>

            <span className="envelope-flap">
              <span className="flap-front" />
              <span className="flap-back" />
            </span>
            <span className="envelope-seal" aria-hidden="true">♥</span>
          </span>
        </button>

        <p className="interaction-hint" aria-live="polite">
          {isOpen ? "نامه رو دیدی؟ برای بستن دوباره کلیک کن" : "برای باز کردن نامه، روی پاکت بزن"}
        </p>
        <span className="bottom-note">MADE WITH A LITTLE LOVE <span aria-hidden="true">♥</span></span>
      </section>
    </main>
  );
}
