import Link from "next/link";

const services = [
  { id: "general", emoji: "🦷", title: "General Dentistry", desc: "Regular check-ups, cleanings, and preventive care to keep your smile healthy." },
  { id: "implants", emoji: "🔩", title: "Dental Implants", desc: "Permanent solutions for missing teeth with natural look and function." },
  { id: "cosmetic", emoji: "✨", title: "Cosmetic Dentistry", desc: "Enhance your smile with veneers, bonding, and whitening treatments." },
  { id: "orthodontics", emoji: "📐", title: "Orthodontics", desc: "Braces and aligners to straighten your teeth perfectly." },
  { id: "rootcanal", emoji: "💊", title: "Root Canal Therapy", desc: "Relieve pain and save your natural teeth with expert care." },
  { id: "whitening", emoji: "⭐", title: "Teeth Whitening", desc: "Brighten your smile safely and effectively with professional whitening." },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: "80px 0", backgroundColor: "#ffffff" }}>
      <style>{`
        .service-card { transition: box-shadow 0.3s, border-color 0.3s; }
        .service-card:hover { box-shadow: 0 10px 40px rgba(30,111,181,0.12); border-color: #bfdbfe !important; }
      `}</style>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span style={{
            display: "inline-block", backgroundColor: "#eff6ff", color: "#1e6fb5",
            fontSize: "13px", fontWeight: 500, padding: "6px 16px", borderRadius: "999px",
            marginBottom: "16px", border: "1px solid #bfdbfe",
          }}>Our Services</span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 700, color: "#0f2744", marginBottom: "16px", margin: "0 0 16px 0",
          }}>Comprehensive Dental Care</h2>
          <p style={{ color: "#64748b", fontSize: "18px", maxWidth: "500px", margin: "0 auto" }}>
            From routine check-ups to advanced treatments, we&apos;ve got you covered.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {services.map((s) => (
            <article key={s.id} className="service-card" style={{
              backgroundColor: "#ffffff", border: "1px solid #f1f5f9",
              borderRadius: "20px", padding: "28px",
            }}>
              <div style={{
                width: "56px", height: "56px", borderRadius: "16px",
                backgroundColor: "#eff6ff", display: "flex",
                alignItems: "center", justifyContent: "center",
                fontSize: "24px", marginBottom: "20px",
              }}>{s.emoji}</div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif", fontSize: "20px",
                fontWeight: 700, color: "#0f2744", marginBottom: "10px", margin: "0 0 10px 0",
              }}>{s.title}</h3>
              <p style={{ color: "#64748b", fontSize: "14px", lineHeight: 1.7, margin: "0 0 20px 0" }}>{s.desc}</p>
              <Link href={`/services#${s.id}`} style={{
                color: "#1e6fb5", fontSize: "14px", fontWeight: 600,
                textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px",
              }}>Learn more →</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
