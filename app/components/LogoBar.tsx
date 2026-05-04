export default function LogoBar() {
  const logos = ["Forbes", "Healthline", "Dental Tribune", "Verywell Health", "WebMD"];
  return (
    <section style={{ borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9", backgroundColor: "#f8fafc", padding: "28px 0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "32px" }}>
          <span style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em" }}>As featured in:</span>
          {logos.map((logo) => (
            <span key={logo} style={{ fontSize: "18px", fontWeight: 700, color: "#cbd5e1", letterSpacing: "-0.02em" }}>{logo}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
