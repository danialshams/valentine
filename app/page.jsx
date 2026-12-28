"use client";

import { useState } from "react";

function EnvelopeSlice({ position }) {
  return (
    <span className={"envelope-slice envelope-slice-" + position} aria-hidden="true">
      <img
        src="/images/envelope-photo.webp"
        alt=""
        draggable="false"
        fetchPriority="high"
      />
    </span>
  );
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className={"valentine-stage" + (isOpen ? " stage-open" : "")}>
      <section className="letter-reveal" aria-hidden={!isOpen}>
        <article className="letter-sheet">
          <span className="letter-eyebrow">A PRIVATE LITTLE NOTE</span>
          <div className="letter-rule letter-rule-short" />
          <h1>برای تو</h1>
          <p className="letter-intro">یه نامه کوچولو، فقط برای تو...</p>
          <div className="letter-rule letter-rule-long" />
          <div className="letter-rule letter-rule-medium" />
          <div className="letter-rule letter-rule-long" />
          <div className="letter-rule letter-rule-short" />
          <span className="letter-signature">با عشق، همیشه ♥</span>
          <span className="letter-corner" aria-hidden="true" />
        </article>
      </section>

      <button
        className="envelope-trigger"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "بستن دوباره پاکت" : "باز کردن پاکت نامه"}
        aria-pressed={isOpen}
      >
        <EnvelopeSlice position="top" />
        <EnvelopeSlice position="bottom" />
      </button>
    </main>
  );
}
