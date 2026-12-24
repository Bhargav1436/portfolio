"use client";
import { useEffect, useState } from "react";
import { X, Menu, Download } from "lucide-react";
import { profile } from "@/lib/data";

const sections = [
  { id: "top",        label: "Home" },
  { id: "about",      label: "About" },
  { id: "skills",     label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects",   label: "Projects" },
  { id: "education",  label: "Education" },
  { id: "contact",    label: "Contact" },
];

export default function DotNav() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <>
      {/* ── Trigger button — always visible top-right ── */}
      <button
        type="button"
        aria-label="Open navigation"
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          top: "18px",
          right: "20px",
          zIndex: 100,
          width: "42px",
          height: "42px",
          borderRadius: "50%",
          background: "#2d1a0a",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 16px rgba(45,26,10,0.30)",
          transition: "background 0.2s",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#e8481d"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "#2d1a0a"; }}
      >
        <Menu size={18} color="#fff" />
      </button>

      {/* ── Backdrop ── */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 110,
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(2px)",
            transition: "opacity 0.2s",
          }}
        />
      )}

      {/* ── Drawer ── */}
      <aside
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          zIndex: 120,
          width: "260px",
          background: "#fff",
          boxShadow: "-6px 0 40px rgba(0,0,0,0.14)",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(.4,0,.2,1)",
          display: "flex",
          flexDirection: "column",
          padding: "28px 0",
        }}
      >
        {/* name + close */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px 20px" }}>
          <div>
            <p style={{ margin: 0, fontFamily: "Georgia,'Times New Roman',serif", fontSize: "1.1rem", fontWeight: 700, fontStyle: "italic", color: "#1a0f05" }}>Bhargav N V</p>
            <p style={{ margin: "2px 0 0", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#e8481d" }}>Software Developer</p>
          </div>
          <button type="button" aria-label="Close navigation" onClick={() => setOpen(false)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", color: "#5c4033" }}>
            <X size={18} />
          </button>
        </div>

        {/* orange divider */}
        <div style={{ height: "3px", background: "linear-gradient(90deg,#e8481d,#f07030)", margin: "0 24px 24px" }} />

        {/* links */}
        <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px", padding: "0 16px" }}>
          {sections.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "11px 12px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: "0.95rem",
                  color: isActive ? "#e8481d" : "#1a0f05",
                  background: isActive ? "rgba(232,72,29,0.07)" : "transparent",
                  transition: "all 0.15s",
                }}
                onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.background = "rgba(45,26,10,0.05)"; }}
                onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
              >
                {/* dot indicator */}
                <span style={{
                  width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0,
                  background: isActive ? "#e8481d" : "rgba(45,26,10,0.20)",
                  boxShadow: isActive ? "0 0 0 3px rgba(232,72,29,0.18)" : "none",
                  transition: "all 0.2s",
                }} />
                {label}
              </a>
            );
          })}
        </nav>

        {/* resume button */}
        <div style={{ padding: "20px 24px 0" }}>
          <a href={profile.resumeHref} download onClick={() => setOpen(false)}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "#2d1a0a", color: "#fff", borderRadius: "999px", padding: "11px 0", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none", width: "100%" }}>
            <Download size={14} /> Download Resume
          </a>
        </div>

        {/* bottom dot rail preview */}
        <div style={{ padding: "28px 24px 0", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
          {sections.map(({ id }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              style={{
                display: "block", width: active === id ? "20px" : "7px", height: "7px",
                borderRadius: "999px",
                background: active === id ? "#e8481d" : "rgba(45,26,10,0.18)",
                transition: "all 0.25s",
              }}
            />
          ))}
        </div>
      </aside>
    </>
  );
}
