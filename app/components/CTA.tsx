import Link from "next/link";

export default function CTA() {
  return (
    <section style={{ padding: "72px 0", background: "linear-gradient(135deg, #1e6fb5 0%, #1d4ed8 100%)" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 40px)",
          fontWeight: 700, color: "white", margin: "0 0 16px 0",
        }}>Ready for Your Best Smile?</h2>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "18px", marginBottom: "40px" }}>
          Book your appointment today and take the first step toward a healthier, brighter smile.
        </p>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/contact#book" style={{
            backgroundColor: "white", color: "#1e6fb5",
            padding: "14px 32px", borderRadius: "14px",
            fontSize: "15px", fontWeight: 700, textDecoration: "none",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}>
            Book Appointment →
          </Link>
          <a href="tel:+15555550000" style={{
            border: "2px solid rgba(255,255,255,0.5)", color: "white",
            padding: "14px 32px", borderRadius: "14px",
            fontSize: "15px", fontWeight: 700, textDecoration: "none",
          }}>
            📞 (555) 555-0000
          </a>
        </div>
      </div>
    </section>
  );
}
