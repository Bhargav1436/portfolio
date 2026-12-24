export default function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={className}
      style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}
    >
      <span style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "1.2rem", fontWeight: 700, color: "#1a0f05", letterSpacing: "-0.01em" }}>
        Bhargav N V
      </span>
    </a>
  );
}
