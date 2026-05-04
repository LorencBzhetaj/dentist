export default function Stats() {
  const stats = [
    { icon: "👥", value: "1,200+", label: "Happy Patients" },
    { icon: "📅", value: "15+", label: "Years of Experience" },
    { icon: "📋", value: "2,500+", label: "Treatments Completed" },
    { icon: "⭐", value: "4.9/5", label: "Patient Rating" },
  ];

  return (
    <section style={{ padding: "60px 0", backgroundColor: "#ffffff", borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "32px" }} className="stats-grid">
          {stats.map((s, i) => (
            <div key={s.label} style={{
              display: "flex", alignItems: "center", gap: "16px",
              paddingRight: i % 2 === 0 ? "32px" : "0",
            }}>
              <div style={{
                width: "52px", height: "52px", borderRadius: "16px",
                backgroundColor: "#eff6ff", display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: "22px", flexShrink: 0,
              }}>{s.icon}</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: "#0f2744" }}>{s.value}</div>
                <div style={{ fontSize: "14px", color: "#64748b" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (min-width: 768px) {
          .stats-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
