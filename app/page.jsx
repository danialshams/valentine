"use client";

import { useState } from "react";
import { Lottie } from "lottie-react";

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState(null);
  const [noAttempts, setNoAttempts] = useState(0);
  const [declined, setDeclined] = useState(false);

  function dodgeNo() {
    const margin = 24;
    const width = Math.max(0, window.innerWidth - 150 - margin * 2);
    const height = Math.max(0, window.innerHeight - 80 - margin * 2);
    const x = margin + Math.round(Math.random() * width);
    const y = margin + Math.round(Math.random() * height);

    setNoPosition({ x, y });
    setNoAttempts((value) => value + 1);
  }

  const noScale = Math.max(0.2, 1 - noAttempts * 0.105);

  if (declined) {
    return (
      <main className="page-shell" dir="rtl">
        <section className="invite-card result-card">
          <div className="result-sticker" aria-hidden="true">🌷</div>
          <p className="eyebrow">THANK YOU FOR BEING HONEST</p>
          <h1>ممنون که صادق بودی</h1>
          <p className="subtitle">تصمیمت کاملاً محترمه. روز قشنگی داشته باشی 🤍</p>
          <button className="back-button" onClick={() => setDeclined(false)} type="button">
            برگشت
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell" dir="rtl">
      <div className="top-note">
        <span className="top-note__heart" aria-hidden="true">♥</span>
        یه دعوت کوچولوی مخصوص تو
      </div>

      {!accepted ? (
        <section className="invite-card" aria-labelledby="invite-title">
          <div className="art-stage">
            <span className="art-halo art-halo--one" aria-hidden="true" />
            <span className="art-halo art-halo--two" aria-hidden="true" />
            <div className="love-lottie" role="img" aria-label="Love is blind animated character">
              <Lottie
                src="/animations/love-is-blind.json"
                autoplay
                loop
                style={{ width: "100%", height: "100%" }}
              />
            </div>
            <span className="art-sparkle art-sparkle--one" aria-hidden="true">✦</span>
            <span className="art-sparkle art-sparkle--two" aria-hidden="true">✧</span>
          </div>

          <p className="eyebrow">JUST ONE LITTLE QUESTION</p>
          <h1 id="invite-title">حاضری با من یه قرار دونفره بیای؟</h1>
          <p className="subtitle">قول می‌دم یه خاطره قشنگ بسازیم ✨</p>

          <div className="answer-area">
            <button className="yes-button" onClick={() => setAccepted(true)} type="button">
              آره، بریم! <span aria-hidden="true">💗</span>
            </button>
            <span
              className="no-dodge"
              onPointerEnter={dodgeNo}
              onTouchStart={dodgeNo}
              style={
                noPosition
                  ? {
                      position: "fixed",
                      left: noPosition.x,
                      top: noPosition.y,
                      transform: `translate(-50%, -50%) scale(${noScale}) rotate(${noAttempts % 2 ? 8 : -8}deg)`,
                    }
                  : undefined
              }
              aria-hidden="true"
            >
              نه 🙈
            </span>
          </div>

          <p className="dodge-caption" aria-live="polite">
            {noAttempts === 0
              ? "یه دکمه اینجاست که خیلی خجالتیه! 😅"
              : noAttempts < 4
                ? "اوه! نزدیک بود بگیریش! 🤭"
                : noAttempts < 8
                  ? "هر بار کوچیک‌تر و فرزتر می‌شه! 🏃"
                  : "فکر کنم دیگه رفته مرخصی! 😂"}
          </p>

          <button className="decline-link" type="button" onClick={() => setDeclined(true)}>
            اگر واقعاً مایل نیستی، اینجا دعوت رو رد کن
          </button>
        </section>
      ) : (
        <section className="invite-card result-card result-card--yes" aria-live="polite">
          <div className="success-sticker" aria-hidden="true">
            <span>💌</span><span>💗</span><span>✨</span>
          </div>
          <p className="eyebrow">IT'S A DATE</p>
          <h1>پس این قرار قشنگ تقدیم به تو ❤️</h1>
          <p className="subtitle">حالا بریم جزئیات قرارمون رو با هم انتخاب کنیم.</p>
          <div className="next-hint">مرحله بعد: انتخاب تاریخ، مکان و ساعت</div>
        </section>
      )}

      <footer className="page-footer">MADE WITH A LITTLE BIT OF COURAGE <span>♥</span></footer>
    </main>
  );
}
