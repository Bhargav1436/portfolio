"use client";
import { useEffect, useState } from "react";

const NAME = "Bhargav N V";
const ROLE = "Software Developer";
const CHAR_DELAY = 70;
const HOLD = 700;
const FADE = 400;

export default function PageLoader() {
  const [chars, setChars] = useState(0);
  const [showRole, setShowRole] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t: ReturnType<typeof setTimeout>[] = [];
    for (let i = 1; i <= NAME.length; i++)
      t.push(setTimeout(() => setChars(i), i * CHAR_DELAY));
    const end = NAME.length * CHAR_DELAY;
    t.push(setTimeout(() => setShowRole(true), end + 150));
    t.push(setTimeout(() => setFadeOut(true), end + HOLD));
    t.push(setTimeout(() => setGone(true), end + HOLD + FADE));
    return () => t.forEach(clearTimeout);
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "#faf8f4",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        opacity: fadeOut ? 0 : 1,
        transition: `opacity ${FADE}ms ease`,
      }}
    >
      {/* squiggle decoration */}
      <svg viewBox="0 0 200 14" style={{ width: "160px", height: "10px", marginBottom: "20px", color: "#e8481d", opacity: 0.35 }}>
        <path d="M2 9 Q33 2 66 9 Q99 16 132 9 Q165 2 198 9" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
      </svg>

      {/* name — typewriter */}
      <p style={{
        fontFamily: "Georgia,'Times New Roman',serif",
        fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
        fontWeight: 800, fontStyle: "italic",
        color: "#1a0f05", margin: 0, letterSpacing: "-0.01em",
      }}>
        {NAME.slice(0, chars)}
        {chars < NAME.length && (
          <span style={{ display: "inline-block", width: "3px", height: "1em", background: "#e8481d", marginLeft: "3px", verticalAlign: "middle", animation: "blink .7s step-end infinite" }} />
        )}
      </p>

      {/* role */}
      <div style={{
        marginTop: "14px",
        opacity: showRole ? 1 : 0,
        transition: "opacity 0.4s ease",
        display: "flex", alignItems: "center", gap: "10px",
      }}>
        <span style={{ width: "28px", height: "2px", background: "#e8481d", borderRadius: "2px" }} />
        <p style={{
          margin: 0,
          fontSize: "0.95rem", fontWeight: 700,
          letterSpacing: "0.18em", textTransform: "uppercase",
          color: "#e8481d",
          background: "rgba(232,72,29,0.08)",
          padding: "6px 16px",
          borderRadius: "999px",
          border: "1.5px solid rgba(232,72,29,0.25)",
        }}>
          {ROLE}
        </p>
        <span style={{ width: "28px", height: "2px", background: "#e8481d", borderRadius: "2px" }} />
      </div>

      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </div>
  );
}
