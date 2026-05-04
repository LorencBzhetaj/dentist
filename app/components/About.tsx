import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" style={{ padding: "80px 0", backgroundColor: "#f8fafc" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "56px", alignItems: "center" }} className="about-grid">

          {/* Image */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "relative", height: "480px", borderRadius: "28px", overflow: "hidden", backgroundColor: "#e2e8f0" }}>
              <Image
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=600&fit=crop"
                alt="Dental professional providing gentle care"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Badge */}
            <div style={{
              position: "absolute", bottom: "24px", left: "24px",
              backgroundColor: "#1e6fb5", color: "white",
              borderRadius: "20px", padding: "20px 24px",
              boxShadow: "0 8px 32px rgba(30,111,181,0.35)",
            }}>
              <div style={{ fontSize: "32px", fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>15+</div>
              <div style={{ fontSize: "13px", opacity: 0.85 }}>Years of Experience</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span style={{
              display: "inline-block", backgroundColor: "#eff6ff", color: "#1e6fb5",
              fontSize: "13px", fontWeight: 500, padding: "6px 16px",
              borderRadius: "999px", marginBottom: "20px", border: "1px solid #bfdbfe",
            }}>About Us</span>

            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700,
              color: "#0f2744", marginBottom: "20px", margin: "0 0 20px 0", lineHeight: 1.2,
            }}>We Care About<br />Your Smile</h2>

            <p style={{ color: "#64748b", fontSize: "17px", lineHeight: 1.8, marginBottom: "40px" }}>
              Our experienced team is dedicated to providing personalized dental care in a relaxing environment.
              We use the latest technology to ensure the best results for our patients.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "40px" }}>
              {[
                { icon: "🛡️", label: "Experienced Team", desc: "15+ years expertise" },
                { icon: "⚡", label: "Advanced Tech", desc: "Latest equipment" },
                { icon: "❤️", label: "Patient Comfort", desc: "Relaxing environment" },
              ].map((f) => (
                <div key={f.label} style={{ textAlign: "center" }}>
                  <div style={{
                    width: "48px", height: "48px", borderRadius: "14px",
                    backgroundColor: "#eff6ff", margin: "0 auto 12px",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px",
                  }}>{f.icon}</div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f2744", marginBottom: "4px" }}>{f.label}</div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>{f.desc}</div>
                </div>
              ))}
            </div>

            <Link href="/about" style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              backgroundColor: "#0f2744", color: "white",
              padding: "14px 28px", borderRadius: "14px",
              fontSize: "15px", fontWeight: 600, textDecoration: "none",
            }}>
              Learn More About Us →
            </Link>
          </div>

        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .about-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
