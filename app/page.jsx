"use client";

import { useMemo, useState } from "react";

const noMessages = [
  "عه! مطمئنی؟ 🥺",
  "یه بار دیگه فکر کن...",
  "این دکمه انگار موافق نیست که نه بشنوه 😅",
  "باشه، انتخاب با خودته 💗",
];

const floatingHearts = [
  { symbol: "♡", className: "heart heart--one" },
  { symbol: "✦", className: "heart heart--two" },
  { symbol: "♥", className: "heart heart--three" },
  { symbol: "♡", className: "heart heart--four" },
  { symbol: "✧", className: "heart heart--five" },
];

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [noAttempts, setNoAttempts] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [declined, setDeclined] = useState(false);

  const noMessage = useMemo(() => {
    if (noAttempts === 0) return "یه جواب دیگه هم هست... 😏";
    return noMessages[Math.min(noAttempts - 1, noMessages.length - 1)];
  }, [noAttempts]);

  function moveNoButton() {
    if (noAttempts >= 4) return;

    const maxX = Math.max(100, Math.min(window.innerWidth - 180, 260));
    const maxY = Math.max(100, Math.min(window.innerHeight - 170, 190));
    const x = Math.round((Math.random() * 2 - 1) * maxX);
    const y = Math.round((Math.random() * 2 - 1) * maxY);

    setNoPosition({ x, y });
    setNoAttempts((attempts) => Math.min(attempts + 1, 4));
  }

  if (declined) {
    return (
      <main className="page-shell page-shell--result" dir="rtl">
        <div className="ambient ambient--result" aria-hidden="true" />
        <section className="result-card">
          <span className="result-icon" aria-hidden="true">🌷</span>
          <p className="eyebrow">NO PRESSURE, EVER</p>
          <h1>ممنون که صادق بودی</h1>
          <p className="result-copy">تصمیمت کاملاً محترمه. روز قشنگی داشته باشی 🤍</p>
          <button className="text-button" onClick={() => setDeclined(false)} type="button">
            برگشت
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell" dir="rtl">
      <div className="ambient" aria-hidden="true">
        <span className="ambient-orb ambient-orb--one" />
        <span className="ambient-orb ambient-orb--two" />
        {floatingHearts.map((heart) => (
          <span key={heart.className} className={heart.className}>{heart.symbol}</span>
        ))}
      </div>

      <div className="top-note">
        <span className="top-note__dot" />
        <span>یک دعوت کوچولوی مخصوص تو</span>
      </div>

      {!accepted ? (
        <section className="invite-card" aria-labelledby="invite-title">
          <div className="art-frame">
            <div className="art-glow" aria-hidden="true" />
            <iframe
              className="lottie-embed"
              src="https://embed.lottiefiles.com/animation/nDpS0zWI9o"
              title="Love is blind — Lottie animation"
              loading="eager"
              allow="autoplay"
            />
            <img
              className="art-fallback"
              src="https://assets-v2.lottiefiles.com/a/94370e14-cac5-11ee-bb5b-f3790b5c5e61/Ql3SAggrJj.png"
              alt="قلبی با عینک آفتابی و عصای سفید"
            />
          </div>

          <p className="eyebrow">JUST ONE LITTLE QUESTION</p>
          <h1 id="invite-title">حاضری با من یه قرار دونفره بیای؟</h1>
          <p className="subtitle">قول می‌دم یه خاطره قشنگ بسازیم ✨</p>

          <div className="answer-area">
            <button className="yes-button" onClick={() => setAccepted(true)} type="button">
              آره، بریم! <span aria-hidden="true">💗</span>
            </button>
            <div className="no-zone">
              <button
                className={"no-button" + (noAttempts >= 4 ? " no-button--settled" : "")}
                onPointerEnter={moveNoButton}
                onFocus={moveNoButton}
                onClick={() => {
                  if (noAttempts >= 4) setDeclined(true);
                  else moveNoButton();
                }}
                style={
                  noAttempts > 0 && noAttempts < 4
                    ? { transform: `translate(${noPosition.x}px, ${noPosition.y}px)` }
                    : undefined
                }
                type="button"
              >
                {noAttempts >= 4 ? "نه، ممنون" : "نه 🙈"}
              </button>
            </div>
          </div>

          <p className="reaction" aria-live="polite">{noMessage}</p>
          <button className="quiet-decline" onClick={() => setDeclined(true)} type="button">
            ترجیح می‌دم نه بگم
          </button>
        </section>
      ) : (
        <section className="result-card result-card--yes" aria-live="polite">
          <div className="success-art" aria-hidden="true">
            <span>💌</span><span>💗</span><span>✨</span>
          </div>
          <p className="eyebrow">IT'S A DATE</p>
          <h1>پس این قرار قشنگ تقدیم به تو ❤️</h1>
          <p className="result-copy">حالا بریم جزئیات قرارمون رو با هم انتخاب کنیم.</p>
          <div className="next-hint">مرحله بعد: انتخاب تاریخ، مکان و ساعت <span>→</span></div>
        </section>
      )}

      <footer className="page-footer">MADE WITH A LITTLE BIT OF COURAGE <span>♥</span></footer>
    </main>
  );
}
