"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import Reveal from "./Reveal";
import SectionShell from "./SectionShell";

// ── inline SVG icons per skill ────────────────────────────────────────
const skillIcons: Record<string, React.JSX.Element> = {
  "Java": <svg width="32" height="32" viewBox="0 0 24 24"><path d="M8.8 16.5s-.9.5.6.7c1.8.2 2.8.2 4.8-.2 0 0 .5.3 1.3.6-4.6 2-10.4-.1-6.7-1.1zm-.6-2.5s-1 .7.5.9c2 .2 3.5.2 6.2-.3 0 0 .4.4 1 .6-5.5 1.6-11.6.1-7.7-1.2z" fill="#e76f00"/><path d="M13.4 9.8c1.1 1.3-.3 2.4-.3 2.4s2.8-1.5 1.5-3.3c-1.2-1.8-2.1-2.6 2.9-5.6 0 0-7.9 2-4.1 6.5z" fill="#e76f00"/><path d="M18.8 18.2s.7.6-.7.9c-2.7.8-11.1 1-13.5 0-.8-.4.7-.9 1.2-.9h1.4c-1.6-.4-10.1 2.2-4.3 3.1 15.7 2.5 28.6-1.1 15.9-3.1zm-9.5-6.8s-7.3 1.7-2.6 2.3c2 .3 5.9.2 9.6-.1 3-.3 6-.9 6-.9s-1 .4-1.8.9c-7.2 1.9-21.1 1-17.1-.9 3.4-1.6 5.9-1.3 5.9-1.3z" fill="#5c8db8"/><path d="M15.9 14.6c7.3-3.8 3.9-7.4 1.6-6.9-.6.1-.9.3-.9.3s.2-.4.7-.5c5-1.8 8.8 5.2-1.5 7.9 0 0 .1-.1.1-.8z" fill="#e76f00"/><path d="M14.1 2s4.2 4.2-4 10.6c-6.6 5.2-1.5 8.2 0 11.6-3.9-3.5-6.7-6.5-4.8-9.4C8 11.3 15.6 9.3 14.1 2z" fill="#e76f00"/></svg>,
  "Spring Boot": <svg width="32" height="32" viewBox="0 0 24 24"><path d="M20.6 4.3c-.4 1-1 1.8-1.8 2.4C17 3.1 13.7 1 10 1 5 1 1 5 1 10c0 4.1 2.6 7.6 6.2 9 .3.1.6-.1.7-.4l.4-1.4c.1-.3-.1-.6-.3-.7C5.4 15.3 4 12.8 4 10c0-3.3 2.7-6 6-6 2.6 0 4.9 1.7 5.7 4.1L14 8c-.4.2-.3.8.1.9l5.5 1.8c.4.1.8-.2.7-.6L19 4.7c-.1-.4-.6-.6-.9-.4l-.5.3z" fill="#6db33f"/></svg>,
  "Python": <svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 2C8.5 2 8 3.5 8 5v2h4v1H6C4.3 8 3 9.3 3 11v3c0 1.7 1.3 3 3 3h1v-2.5c0-1.9 1.6-3.5 3.5-3.5h3c1.4 0 2.5-1.1 2.5-2.5V5c0-1.7-1.4-3-3.5-3zm-1.5 2c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1z" fill="#3776ab"/><path d="M12 22c3.5 0 4-1.5 4-3v-2h-4v-1h6c1.7 0 3-1.3 3-3v-3c0-1.7-1.3-3-3-3h-1v2.5c0 1.9-1.6 3.5-3.5 3.5h-3C9.1 13 8 14.1 8 15.5V19c0 1.7 1.4 3 3.5 3zm1.5-2c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z" fill="#ffd343"/></svg>,
  "Flask": <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2h12M9 2v6L4 17a2 2 0 0 0 1.8 2.9h12.4A2 2 0 0 0 20 17L15 8V2"/><line x1="8.5" y1="14" x2="15.5" y2="14"/></svg>,
  "Spring MVC": <svg width="32" height="32" viewBox="0 0 24 24"><path d="M20.6 4.3c-.4 1-1 1.8-1.8 2.4C17 3.1 13.7 1 10 1 5 1 1 5 1 10c0 4.1 2.6 7.6 6.2 9 .3.1.6-.1.7-.4l.4-1.4c.1-.3-.1-.6-.3-.7C5.4 15.3 4 12.8 4 10c0-3.3 2.7-6 6-6 2.6 0 4.9 1.7 5.7 4.1L14 8c-.4.2-.3.8.1.9l5.5 1.8c.4.1.8-.2.7-.6L19 4.7c-.1-.4-.6-.6-.9-.4l-.5.3z" fill="#6db33f" opacity="0.7"/></svg>,
  "REST APIs": <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.6" strokeLinecap="round"><path d="M4 12h16M4 6h16M4 18h10"/><circle cx="20" cy="18" r="2" fill="#6366f1" stroke="none"/></svg>,
  "Hibernate / JDBC": <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.6" strokeLinecap="round"><ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7v5c0 1.66 3.58 3 8 3s8-1.34 8-3V7"/><path d="M4 12v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5"/></svg>,
  "React.js": <svg width="32" height="32" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.4" fill="#61dafb"/><ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="#61dafb" strokeWidth="1.2"/><ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="#61dafb" strokeWidth="1.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.8" fill="none" stroke="#61dafb" strokeWidth="1.2" transform="rotate(120 12 12)"/></svg>,
  "Next.js": <svg width="32" height="32" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#000"/><text x="7.5" y="16.5" fill="#fff" fontSize="11" fontWeight="700" fontFamily="Arial,sans-serif">N</text></svg>,
  "HTML / CSS": <svg width="32" height="32" viewBox="0 0 24 24"><path d="M4 3l1.6 18L12 23l6.4-2L20 3H4zm13 4H7.5l.2 2.5h9l-.6 7-4.1 1.1-4.1-1.1-.3-3h2.4l.1 1.4 2 .5 2-.5.2-2.9H7.2L6.8 7h10.4l-.2 0z" fill="#e34c26"/></svg>,
  "Tailwind CSS": <svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 6C9.6 6 8.1 7.2 7.5 9.6c.9-1.2 1.95-1.65 3.15-1.35.685.171 1.174.667 1.715 1.215C13.24 10.39 14.26 11.4 16.5 11.4c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.174-.667-1.715-1.215C15.26 7.01 14.24 6 12 6zm-4.5 6c-2.4 0-3.9 1.2-4.5 3.6.9-1.2 1.95-1.65 3.15-1.35.685.171 1.174.667 1.715 1.215C8.74 16.39 9.76 17.4 12 17.4c2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.685-.171-1.174-.667-1.715-1.215C11.76 13.01 10.74 12 7.5 12z" fill="#38bdf8"/></svg>,
  "Thymeleaf": <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6db33f" strokeWidth="1.6" strokeLinecap="round"><path d="M12 3C8 7 6 10 6 13a6 6 0 0 0 12 0c0-3-2-6-6-10z"/><path d="M12 13v5"/></svg>,
  "JavaScript": <svg width="32" height="32" viewBox="0 0 24 24"><rect width="24" height="24" rx="3" fill="#f7df1e"/><text x="5" y="18" fontSize="11" fontWeight="700" fontFamily="Arial,sans-serif" fill="#000">JS</text></svg>,
  "MySQL": <svg width="32" height="32" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3" fill="#00618a"/><path d="M4 6v4c0 1.66 3.58 3 8 3s8-1.34 8-3V6" fill="none" stroke="#00618a" strokeWidth="1.4"/><path d="M4 10v4c0 1.66 3.58 3 8 3s8-1.34 8-3v-4" fill="none" stroke="#00618a" strokeWidth="1.4"/></svg>,
  "PostgreSQL": <svg width="32" height="32" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3.5" fill="#336791"/><path d="M4 6v5c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6" fill="none" stroke="#336791" strokeWidth="1.5"/><path d="M4 11v5c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5v-5" fill="none" stroke="#336791" strokeWidth="1.5"/></svg>,
  "SQL / PL-SQL": <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="1.6" strokeLinecap="round"><rect x="3" y="3" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="17" width="18" height="4" rx="1"/></svg>,
  "Database Design": <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.6" strokeLinecap="round"><ellipse cx="12" cy="5" rx="7" ry="2.5"/><path d="M5 5v4c0 1.38 3.13 2.5 7 2.5S19 10.38 19 9V5"/><path d="M5 9v4c0 1.38 3.13 2.5 7 2.5S19 14.38 19 13V9"/><path d="M5 13v4c0 1.38 3.13 2.5 7 2.5S19 18.38 19 17v-4"/></svg>,
  "Git & GitHub": <svg width="32" height="32" viewBox="0 0 24 24"><path d="M23 11.5l-11-11a1.7 1.7 0 0 0-2.4 0L7.3 2.9l3 3a2 2 0 0 1 2.5 2.5l2.9 2.9a2 2 0 0 1 2.1.5 2 2 0 0 1 0 2.8 2 2 0 0 1-2.8 0 2 2 0 0 1-.4-2.2L12 9.9v6.3a2 2 0 0 1 .5.4 2 2 0 0 1 0 2.8 2 2 0 0 1-2.8 0 2 2 0 0 1 0-2.8c.2-.2.4-.3.7-.4V9.8a2 2 0 0 1-.7-.5A2 2 0 0 1 9.3 7L6.4 4.1 1 9.6a1.7 1.7 0 0 0 0 2.4l11 11a1.7 1.7 0 0 0 2.4 0l8.6-8.6a1.7 1.7 0 0 0 0-2.4z" fill="#f05032"/></svg>,
  "Agile Collaboration": <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="1.6" strokeLinecap="round"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M1 20c0-3.31 3.58-6 8-6s8 2.69 8 6"/><path d="M16 14c2.21 0 4 1.79 4 4"/></svg>,
  "MVC Architecture": <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e8481d" strokeWidth="1.6" strokeLinecap="round"><rect x="2" y="3" width="6" height="5" rx="1"/><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="16" y="3" width="6" height="5" rx="1"/><path d="M5 8v4M12 8v4M19 8v4M5 12h14M12 12v4"/><rect x="9" y="16" width="6" height="5" rx="1"/></svg>,
  "Eclipse / VS Code": <svg width="32" height="32" viewBox="0 0 24 24"><path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 19.89V4.11a1.5 1.5 0 0 0-.85-1.523zM16.51 18.09l-6.63-5.9 6.63-5.9v11.8z" fill="#007acc"/></svg>,
};

const categoryColors: Record<string, { bg: string; border: string; icon: string; heading: string }> = {
  "Backend":          { bg: "rgba(232,72,29,0.04)",  border: "rgba(232,72,29,0.16)",  icon: "#e8481d", heading: "#c23a15" },
  "Frontend":         { bg: "rgba(59,130,246,0.04)", border: "rgba(59,130,246,0.16)", icon: "#3b82f6", heading: "#1d4ed8" },
  "Database":         { bg: "rgba(16,185,129,0.04)", border: "rgba(16,185,129,0.16)", icon: "#10b981", heading: "#047857" },
  "Tools & Practices":{ bg: "rgba(139,92,246,0.04)", border: "rgba(139,92,246,0.16)", icon: "#8b5cf6", heading: "#6d28d9" },
};

export default function Skills() {
  return (
    <SectionShell id="skills">
      <div className="px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Skills
          </p>
          <h2 className="font-heading max-w-2xl text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Tools I build production software with
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat, idx) => {
            const colors = categoryColors[cat.category] ?? categoryColors["Backend"];
            return (
              <Reveal key={cat.category} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: "16px", padding: "24px 20px" }}
                >
                  {/* category heading */}
                  <p style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: colors.heading, marginBottom: "18px" }}>
                    {cat.category}
                  </p>

                  {/* skill icon grid */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                    {cat.skills.map((skill) => (
                      <div key={skill.name}
                        title={skill.name}
                        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", cursor: "default" }}>
                        <div style={{ background: "#fff", borderRadius: "10px", padding: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {skillIcons[skill.name] ?? (
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={colors.icon} strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><text x="8" y="16" fontSize="8" fill={colors.icon} fontFamily="Arial">{skill.name.slice(0,2)}</text></svg>
                          )}
                        </div>
                        <span style={{ fontSize: "0.62rem", fontWeight: 500, color: "#5c4033", textAlign: "center", lineHeight: 1.3 }}>
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
