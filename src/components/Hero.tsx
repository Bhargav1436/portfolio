"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Target, Layers, Rocket, BarChart2 } from "lucide-react";
import { profile } from "@/lib/data";

const pillars = [
  { icon: Target,    title: "Problem Solving",       sub: "Turn ideas into solutions" },
  { icon: Layers,    title: "Clean Code",             sub: "Maintainable & scalable" },
  { icon: Rocket,    title: "End-to-End Development", sub: "From design to deployment" },
  { icon: BarChart2, title: "Impact",                 sub: "Improve real-world workflows" },
];

// ── step-card icons ──────────────────────────────────────────────────
function PlanIcon({ c }: { c: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="15" y2="11"/><line x1="9" y1="15" x2="12" y2="15"/>
    </svg>
  );
}
function BuildIcon({ c }: { c: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  );
}
function TestIcon({ c }: { c: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round">
      <path d="M6 2h12M9 2v7L4 17a2 2 0 0 0 1.8 2.9h12.4A2 2 0 0 0 20 17L15 9V2"/>
    </svg>
  );
}
function DeployIcon({ c }: { c: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round">
      <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
      <path d="M20.4 18.4A5 5 0 0 0 18 9h-1.3A8 8 0 1 0 3 16.3"/>
    </svg>
  );
}

// bezier positions for cards on path M(-10,95) Q(100,30) (240,58) Q(360,80) (530,42)
// road SVG viewBox 520×100, displayed height 120px
// bottom offset = (100 - road_y) / 100 * 120
const steps = [
  { label: "Plan",   sub: "Requirements",    left: "2%",  bottom: 86,  bg: "#ffffff",  border: "#eddfc8", iconBg: "rgba(232,72,29,0.09)", ic: "#e8481d", tc: "#1a0f05", sc: "#9c7b6a", Icon: PlanIcon,   shadow: "0 12px 36px rgba(180,130,60,0.16)" },
  { label: "Build",  sub: "Development",     left: "24%", bottom: 118,  bg: "#fdfaf4",  border: "#e8d4a8", iconBg: "rgba(232,72,29,0.09)", ic: "#e8481d", tc: "#1a0f05", sc: "#9c7b6a", Icon: BuildIcon,  shadow: "0 12px 36px rgba(160,110,50,0.18)" },
  { label: "Test",   sub: "QA & Reliability",left: "53%", bottom: 102,  bg: "#faf3e4",  border: "#dcc090", iconBg: "rgba(232,72,29,0.09)", ic: "#e8481d", tc: "#1a0f05", sc: "#9c7b6a", Icon: TestIcon,   shadow: "0 12px 36px rgba(140,90,30,0.20)" },
  { label: "Deploy", sub: "Production",      left: "74%", bottom: 112,  bg: "linear-gradient(145deg,#f07030,#e8481d)", border: "transparent", iconBg: "rgba(255,255,255,0.20)", ic: "#ffffff", tc: "#ffffff", sc: "rgba(255,255,255,0.80)", Icon: DeployIcon, shadow: "0 12px 40px rgba(232,72,29,0.45)" },
];

// ── tech stack ───────────────────────────────────────────────────────
function ReactSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.4" fill="#61dafb"/><ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="#61dafb" strokeWidth="1.2"/><ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="#61dafb" strokeWidth="1.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="#61dafb" strokeWidth="1.2" transform="rotate(120 12 12)"/></svg>;
}
function PythonSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><path d="M12 2C8.5 2 8 3.5 8 5v2h4v1H6C4.3 8 3 9.3 3 11v3c0 1.7 1.3 3 3 3h1v-2.5c0-1.9 1.6-3.5 3.5-3.5h3c1.4 0 2.5-1.1 2.5-2.5V5c0-1.7-1.4-3-3.5-3zm-1.5 2c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1z" fill="#3776ab"/><path d="M12 22c3.5 0 4-1.5 4-3v-2h-4v-1h6c1.7 0 3-1.3 3-3v-3c0-1.7-1.3-3-3-3h-1v2.5c0 1.9-1.6 3.5-3.5 3.5h-3C9.1 13 8 14.1 8 15.5V19c0 1.7 1.4 3 3.5 3zm1.5-2c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z" fill="#ffd343"/></svg>;
}
function SpringSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><path d="M20.6 4.3c-.4 1-1 1.8-1.8 2.4C17 3.1 13.7 1 10 1 5 1 1 5 1 10c0 4.1 2.6 7.6 6.2 9 .3.1.6-.1.7-.4l.4-1.4c.1-.3-.1-.6-.3-.7C5.4 15.3 4 12.8 4 10c0-3.3 2.7-6 6-6 2.6 0 4.9 1.7 5.7 4.1L14 8c-.4.2-.3.8.1.9l5.5 1.8c.4.1.8-.2.7-.6L19 4.7c-.1-.4-.6-.6-.9-.4l-.5.3z" fill="#6db33f"/></svg>;
}
function PgSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3.5" fill="#336791"/><path d="M4 6v5c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6" fill="none" stroke="#336791" strokeWidth="1.5"/><path d="M4 11v5c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5v-5" fill="none" stroke="#336791" strokeWidth="1.5"/></svg>;
}
function NextSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#000"/><text x="7.5" y="16.5" fill="#fff" fontSize="11" fontWeight="700" fontFamily="Arial,sans-serif">N</text></svg>;
}
function FlaskSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2h12M9 2v6L4 17a2 2 0 0 0 1.8 2.9h12.4A2 2 0 0 0 20 17L15 8V2"/><line x1="8.5" y1="14" x2="15.5" y2="14"/></svg>;
}
function DockerSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><path d="M22 11.5c-.3-.2-1-.4-2-.4-.2-1-.9-2-1.7-2.7l-.3-.3-.3.3c-.5.5-.7 1.2-.7 1.9 0 .3 0 .7.2 1-.3.1-.8.3-1.2.3H2.3c-.1 1 .1 3 1.4 4.4.9 1.1 2.2 1.9 4.1 1.9 3.9 0 6.8-1.8 8.2-5 1 0 2.9 0 4-2l.2-.3-.2-.1z" fill="#2496ed"/><path d="M6 11H4V9h2v2zm3 0H7V9h2v2zm3 0h-2V9h2v2zm3 0h-2V9h2v2zm-6-3H7V6h2v2zm3 0h-2V6h2v2zm3 0h-2V6h2v2zm-3-3h-2V3h2v2z" fill="#fff"/></svg>;
}
function GitSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><path d="M23 11.5l-11-11a1.7 1.7 0 0 0-2.4 0L7.3 2.9l3 3a2 2 0 0 1 2.5 2.5l2.9 2.9a2 2 0 0 1 2.1.5 2 2 0 0 1 0 2.8 2 2 0 0 1-2.8 0 2 2 0 0 1-.4-2.2L12 9.9v6.3a2 2 0 0 1 .5.4 2 2 0 0 1 0 2.8 2 2 0 0 1-2.8 0 2 2 0 0 1 0-2.8c.2-.2.4-.3.7-.4V9.8a2 2 0 0 1-.7-.5A2 2 0 0 1 9.3 7L6.4 4.1 1 9.6a1.7 1.7 0 0 0 0 2.4l11 11a1.7 1.7 0 0 0 2.4 0l8.6-8.6a1.7 1.7 0 0 0 0-2.4z" fill="#f05032"/></svg>;
}
function JavaSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><path d="M8.8 16.5s-.9.5.6.7c1.8.2 2.8.2 4.8-.2 0 0 .5.3 1.3.6-4.6 2-10.4-.1-6.7-1.1zm-.6-2.5s-1 .7.5.9c2 .2 3.5.2 6.2-.3 0 0 .4.4 1 .6-5.5 1.6-11.6.1-7.7-1.2z" fill="#e76f00"/><path d="M13.4 9.8c1.1 1.3-.3 2.4-.3 2.4s2.8-1.5 1.5-3.3c-1.2-1.8-2.1-2.6 2.9-5.6 0 0-7.9 2-4.1 6.5z" fill="#e76f00"/><path d="M18.8 18.2s.7.6-.7.9c-2.7.8-11.1 1-13.5 0-.8-.4.7-.9 1.2-.9h1.4c-1.6-.4-10.1 2.2-4.3 3.1 15.7 2.5 28.6-1.1 15.9-3.1zm-9.5-6.8s-7.3 1.7-2.6 2.3c2 .3 5.9.2 9.6-.1 3-.3 6-.9 6-.9s-1 .4-1.8.9c-7.2 1.9-21.1 1-17.1-.9 3.4-1.6 5.9-1.3 5.9-1.3z" fill="#5c8db8"/><path d="M15.9 14.6c7.3-3.8 3.9-7.4 1.6-6.9-.6.1-.9.3-.9.3s.2-.4.7-.5c5-1.8 8.8 5.2-1.5 7.9 0 0 .1-.1.1-.8z" fill="#e76f00"/><path d="M14.1 2s4.2 4.2-4 10.6c-6.6 5.2-1.5 8.2 0 11.6-3.9-3.5-6.7-6.5-4.8-9.4C8 11.3 15.6 9.3 14.1 2z" fill="#e76f00"/></svg>;
}
function MySQLSVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24"><path d="M16.4 15.6c-.8 0-1.4.1-2 .3l-.6.3h-.2c-.5 0-1.2-.3-2-.3-.8 0-1.5.2-2 .5-.8.5-1.2 1.4-1.2 2.6v.3c0 1.2.4 2.1 1.2 2.6.5.3 1.2.5 2 .5.8 0 1.5-.2 2-.5.3-.2.5-.4.7-.6l.2.3c.3.4.7.7 1.1.7.5 0 .9-.2 1.2-.6.2-.3.3-.7.3-1.1V18c0-.9-.2-1.6-.7-2.1-.4-.2-.7-.3-1-.3zm-4.8 4.5c-.4 0-.7-.1-.9-.3-.2-.2-.3-.5-.3-.9v-.3c0-.4.1-.7.3-.9.2-.2.5-.3.9-.3.4 0 .7.1.9.3l.3.9v.3c0 .4-.1.7-.3.9-.2.2-.5.3-.9.3z" fill="#00618a"/><path d="M2 4v16h20V4H2zm17.8 14H4.2V6h15.6v12z" fill="#00618a" opacity=".3"/><text x="5" y="15" fill="#00618a" fontSize="8" fontWeight="700" fontFamily="Arial,sans-serif">MySQL</text></svg>;
}
function AISVG() {
  return <svg width="34" height="34" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="aiGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#7c3aed"/><stop offset="100%" stopColor="#db2777"/></linearGradient></defs><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" fill="url(#aiGrad)"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" fill="url(#aiGrad)" opacity=".8"/><path d="M6 15l.5 1.5L8 17l-1.5.5L6 19l-.5-1.5L4 17l1.5-.5L6 15z" fill="url(#aiGrad)" opacity=".6"/></svg>;
}

const techStack = [
  { name: "React",       bg: "#eaf7fd", el: <ReactSVG /> },
  { name: "Python",      bg: "#eef4fb", el: <PythonSVG /> },
  { name: "Spring Boot", bg: "#edf7e5", el: <SpringSVG /> },
  { name: "PostgreSQL",  bg: "#eaeff7", el: <PgSVG /> },
  { name: "Next.js",     bg: "#e8e8e8", el: <NextSVG /> },
  { name: "Flask",       bg: "#f0f0f0", el: <FlaskSVG /> },
  { name: "Docker",      bg: "#e5f2fd", el: <DockerSVG /> },
  { name: "Git",         bg: "#fdecea", el: <GitSVG /> },
  { name: "Java",        bg: "#fff3e0", el: <JavaSVG /> },
  { name: "MySQL",       bg: "#e8f4fb", el: <MySQLSVG /> },
  { name: "AI / LLM",   bg: "#f3eaff", el: <AISVG /> },
];

// ── component ────────────────────────────────────────────────────────
export default function Hero() {
  return (
    <section id="top" style={{ background: "#faf8f4", width: "100%" }}>
      <style>{`
        .hero-grid { display: grid; grid-template-columns: 1fr 1fr; max-width: 1440px; margin: 0 auto; min-height: 500px; align-items: center; }
        .hero-left { padding: 60px 48px 60px 52px; }
        .hero-right { position: relative; height: 480px; overflow: hidden; }
        .pillars-grid { display: grid; grid-template-columns: repeat(4,1fr); max-width: 1440px; margin: 0 auto; }
        .pillar-item { display: flex; align-items: center; gap: 16px; padding: 22px 32px; }
        .tech-wrap { padding: 32px 52px; }
        .aim-wrap { padding: 0 52px 52px; max-width: 1440px; margin: 0 auto; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr; min-height: unset; }
          .hero-left { padding: 40px 20px 28px; }
          .hero-right { display: none; }
          .pillars-grid { grid-template-columns: 1fr 1fr; }
          .pillar-item { padding: 16px 18px; gap: 12px; border-right: none !important; border-bottom: 1px solid rgba(0,0,0,0.08); }
          .tech-wrap { padding: 24px 20px; }
          .aim-wrap { padding: 0 20px 36px; }
        }
        @media (max-width: 480px) {
          .pillars-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* HERO — two columns */}
      <div className="hero-grid">

        {/* LEFT */}
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
          className="hero-left">
          {/* availability pill */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", background: "rgba(34,197,94,0.08)", border: "1.5px solid rgba(34,197,94,0.30)", borderRadius: "999px", padding: "4px 12px 4px 8px", marginBottom: "14px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 0 3px rgba(34,197,94,0.20)", display: "inline-block", animation: "pulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "#15803d", letterSpacing: "0.04em" }}>Open to freelance projects</span>
          </div>
          <p style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "1.6rem", fontWeight: 700, fontStyle: "italic", color: "#1a0f05", margin: "0 0 12px" }}>
            Bhargav N V
          </p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <span style={{ width: "24px", height: "2px", background: "#e8481d", borderRadius: "2px" }} />
            <span style={{
              fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase",
              color: "#e8481d", background: "rgba(232,72,29,0.08)",
              padding: "5px 14px", borderRadius: "999px",
              border: "1.5px solid rgba(232,72,29,0.25)",
            }}>
              Software Developer
            </span>
            <span style={{ width: "24px", height: "2px", background: "#e8481d", borderRadius: "2px" }} />
          </div>
          <h1 style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "clamp(2.2rem,3.5vw,3.4rem)", fontWeight: 800, fontStyle: "italic", lineHeight: 1.1, color: "#1a0f05", margin: 0 }}>
            Plan → Build → Test →{" "}<span style={{ color: "#e8481d" }}>Deploy</span>
          </h1>
          {/* squiggle */}
          <svg viewBox="0 0 200 14" style={{ display: "block", width: "min(220px,55%)", height: "12px", marginTop: "5px" }}>
            <path d="M2 9 Q33 2 66 9 Q99 16 132 9 Q165 2 198 9" stroke="#e8481d" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
          </svg>
          <p style={{ marginTop: "18px", fontSize: "0.97rem", lineHeight: 1.65, color: "#5c4033", maxWidth: "400px" }}>
            Designing and delivering reliable, scalable and user-centric software solutions.
          </p>
          <div style={{ marginTop: "30px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a href="#projects" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#e8481d", color: "#fff", borderRadius: "999px", padding: "12px 26px", fontSize: "0.9rem", fontWeight: 600, textDecoration: "none" }}>
              View Projects <ArrowUpRight size={16} />
            </a>
            <a href={profile.resumeHref} download style={{ display: "inline-flex", alignItems: "center", gap: "8px", border: "2px solid #1a0f05", color: "#1a0f05", borderRadius: "999px", padding: "10px 24px", fontSize: "0.9rem", fontWeight: 600, textDecoration: "none", background: "transparent" }}>
              Resume <Download size={16} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT — road + cards */}
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
          className="hero-right" aria-hidden="true">

          {/* cream oval glow */}
          <div style={{ position: "absolute", top: "42%", left: "52%", transform: "translate(-50%,-50%)", width: "480px", height: "360px", borderRadius: "50%", background: "radial-gradient(ellipse, #f0e2c8 0%, #f5ead8 42%, transparent 70%)", zIndex: 0 }} />

          {/* ORIGINAL road path */}
          <svg viewBox="0 0 520 100" style={{ position: "absolute", bottom: "60px", left: 0, width: "100%", height: "120px", zIndex: 1 }}>
            <path d="M-10 95 Q100 30 240 58 Q360 80 530 42" stroke="#d4b896" strokeWidth="40" fill="none" strokeLinecap="round" opacity="0.50"/>
            <path d="M-10 95 Q100 30 240 58 Q360 80 530 42" stroke="#c8a272" strokeWidth="40" fill="none" strokeLinecap="round" opacity="0.12"/>
            <path d="M-10 95 Q100 30 240 58 Q360 80 530 42" stroke="rgba(255,255,255,0.88)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeDasharray="13 10"/>
          </svg>

          {/* cards on the bezier
              Seg1 M(-10,95)Q(100,30)(240,58): t=0.15→(24,78) t=0.55→(120,52)
              Seg2 (240,58)Q(360,80)(530,42):  t=0.25→(303,65) t=0.75→(448,57)
              bottom = (100-y)/100*120  */}
          {steps.map((step) => (
            <div key={step.label}
              style={{
                position: "absolute",
                left: step.left,
                bottom: `${step.bottom}px`,
                zIndex: 2,
                background: step.bg,
                border: `1.5px solid ${step.border}`,
                borderRadius: "18px",
                padding: "18px 14px",
                width: "110px",
                boxShadow: step.shadow,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "9px",
                transition: "transform 0.2s ease",
                cursor: "default",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ background: step.iconBg, borderRadius: "12px", padding: "11px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <step.Icon c={step.ic} />
              </div>
              <span style={{ fontWeight: 700, fontSize: "0.88rem", color: step.tc, textAlign: "center" }}>{step.label}</span>
              <span style={{ fontSize: "0.6rem", color: step.sc, textAlign: "center", lineHeight: 1.35 }}>({step.sub})</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* PILLARS BAR */}
      <div style={{ background: "#fff", borderTop: "1px solid rgba(0,0,0,0.07)", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <div className="pillars-grid">
          {pillars.map(({ icon: Icon, title, sub }, idx) => (
            <div key={title} className="pillar-item" style={{ borderRight: idx < 3 ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
              <div style={{ background: "rgba(232,72,29,0.09)", borderRadius: "50%", padding: "11px", flexShrink: 0 }}>
                <Icon size={20} color="#e8481d" />
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: "0.875rem", color: "#1a0f05", margin: 0 }}>{title}</p>
                <p style={{ fontSize: "0.78rem", color: "#9c7b6a", margin: "2px 0 0" }}>{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* MY AIM — rounded card with padding */}
      <div className="aim-wrap">
        <div style={{ position: "relative", background: "linear-gradient(112deg,#2d1a0a 0%,#5c2e0c 52%,#7c3d14 100%)", borderRadius: "18px", padding: "26px 38px", display: "flex", alignItems: "center", gap: "22px", overflow: "hidden" }}>
          {/* wave decoration */}
          <svg viewBox="0 0 500 90" style={{ position: "absolute", right: 0, top: 0, height: "100%", width: "280px", opacity: 0.26 }} aria-hidden="true">
            <path d="M0 45 Q80 15 160 45 Q240 75 320 45 Q400 15 500 45" stroke="#e8481d" strokeWidth="2.5" fill="none"/>
            <path d="M0 63 Q80 33 160 63 Q240 93 320 63 Q400 33 500 63" stroke="#f97316" strokeWidth="2" fill="none"/>
            <path d="M0 27 Q80 -3 160 27 Q240 57 320 27 Q400 -3 500 27" stroke="#e8481d" strokeWidth="1.5" fill="none"/>
            <path d="M40 78 Q120 48 200 78 Q280 108 360 78" stroke="#f97316" strokeWidth="1" fill="none"/>
          </svg>
          <div style={{ background: "rgba(232,72,29,0.24)", borderRadius: "50%", padding: "13px", flexShrink: 0 }}>
            <Target size={24} color="#e8481d" />
          </div>
          <div style={{ width: "1px", height: "50px", background: "rgba(255,255,255,0.20)", flexShrink: 0 }} aria-hidden="true" />
          <div>
            <p style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "1.2rem", fontWeight: 700, fontStyle: "italic", color: "#fff", margin: 0 }}>My Aim</p>
            <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.72)", margin: "5px 0 0", lineHeight: 1.6, maxWidth: "560px" }}>
              To build impactful, reliable and user-friendly software solutions that solve real-world problems and create value for people.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
