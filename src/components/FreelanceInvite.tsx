"use client";
import { ArrowUpRight } from "lucide-react";

export default function FreelanceInvite() {
  return (
    <section style={{ background: "#fff", borderTop: "1px solid rgba(45,26,10,0.08)", borderBottom: "1px solid rgba(45,26,10,0.08)", padding: "clamp(48px,8vw,80px) 20px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>

        {/* availability pill */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", background: "rgba(34,197,94,0.08)", border: "1.5px solid rgba(34,197,94,0.28)", borderRadius: "999px", padding: "5px 14px 5px 10px", marginBottom: "32px" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 0 3px rgba(34,197,94,0.20)", display: "inline-block", animation: "pulse 2s ease-in-out infinite" }} />
          <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#15803d", letterSpacing: "0.05em" }}>Open to freelance projects</span>
        </div>

        {/* headline */}
        <h2 style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, fontStyle: "italic", lineHeight: 1.2, color: "#1a0f05", margin: "0 0 20px" }}>
          Have an idea? Let&apos;s turn it into a{" "}
          <span style={{ color: "#e8481d" }}>working product.</span>
        </h2>

        {/* supporting text */}
        <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#5c4033", margin: "0 0 40px", maxWidth: "560px", marginLeft: "auto", marginRight: "auto" }}>
          I&apos;m available for freelance projects and collaborations. Whether you need a modern website, a full-stack application, or help bringing your idea to life — let&apos;s build something meaningful together.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", flexWrap: "wrap" }}>
          <a
            href="#contact"
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "#e8481d", color: "#fff",
              borderRadius: "999px", padding: "13px 28px",
              fontSize: "0.9rem", fontWeight: 600, textDecoration: "none",
              transition: "background 0.2s, transform 0.2s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#c93d17"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#e8481d"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)"; }}
          >
            Discuss a Project <ArrowUpRight size={16} />
          </a>

          <a
            href="#projects"
            style={{
              fontSize: "0.9rem", fontWeight: 600, color: "#2d1a0a",
              textDecoration: "none", borderBottom: "2px solid rgba(45,26,10,0.20)",
              paddingBottom: "2px", transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#e8481d"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "#e8481d"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#2d1a0a"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(45,26,10,0.20)"; }}
          >
            Explore My Work
          </a>
        </div>
      </div>
    </section>
  );
}
