import Link from "next/link";
import Image from "next/image";

const avatars = [
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=face", alt: "Patient 1" },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=48&h=48&fit=crop&crop=face", alt: "Patient 2" },
  { src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face", alt: "Patient 3" },
  { src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face", alt: "Patient 4" },
];

export default function Hero() {
  return (
    <section style={{ paddingTop: "90px", paddingBottom: "60px", background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #eff6ff 100%)", overflow: "hidden" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "48px", alignItems: "center" }} className="hero-grid">

          {/* Left */}
          <div className="hero-content" style={{ order: 2 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              backgroundColor: "#eff6ff", color: "#1e6fb5", padding: "8px 16px",
              borderRadius: "999px", fontSize: "13px", fontWeight: 500,
              marginBottom: "24px", border: "1px solid #bfdbfe",
            }}>
              ⭐ Trusted Dental Care
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 5vw, 60px)",
              fontWeight: 700, color: "#0f2744", lineHeight: 1.15,
              marginBottom: "24px", margin: "0 0 24px 0",
            }}>
              Your <span style={{ color: "#1e6fb5", fontStyle: "italic" }}>Smile</span>,<br />
              Our Priority
            </h1>

            <p style={{ color: "#64748b", fontSize: "18px", lineHeight: 1.7, marginBottom: "36px", maxWidth: "480px" }}>
              We provide high-quality dental care in a comfortable and friendly environment. Healthy smile, happy life.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
              <Link href="/contact#book" style={{
                backgroundColor: "#0f2744", color: "white",
                padding: "14px 28px", borderRadius: "14px",
                fontSize: "15px", fontWeight: 600, textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: "8px",
                boxShadow: "0 4px 20px rgba(15,39,68,0.25)",
              }}>
                Book Appointment →
              </Link>
              <Link href="/services" style={{
                border: "2px solid #e2e8f0", color: "#374151",
                padding: "14px 28px", borderRadius: "14px",
                fontSize: "15px", fontWeight: 600, textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: "8px",
              }}>
                Our Services
              </Link>
            </div>

            {/* Social proof */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ display: "flex" }}>
                {avatars.map((a, i) => (
                  <div key={i} style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    border: "2px solid white", overflow: "hidden",
                    marginLeft: i > 0 ? "-10px" : "0",
                    backgroundColor: "#e2e8f0", position: "relative",
                  }}>
                    <Image src={a.src} alt={a.alt} width={40} height={40} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
                  </div>
                ))}
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "2px" }}>
                  <span style={{ color: "#f59e0b", fontSize: "14px" }}>★★★★★</span>
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "#1e293b" }}>4.9/5</span>
                </div>
                <p style={{ fontSize: "12px", color: "#64748b", margin: 0 }}>Trusted by 1,200+ patients</p>
              </div>
            </div>
          </div>

          {/* Right - image grid */}
          <div className="hero-images" style={{ order: 1 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", height: "460px" }}>

              {/* Top left */}
              <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden", backgroundColor: "#e2e8f0" }}>
                <Image
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop"
                  alt="Modern dental clinic chair"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  priority
                />
              </div>

              {/* Top right */}
              <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden", backgroundColor: "#e2e8f0" }}>
                <Image
                  src="https://images.unsplash.com/photo-1579165466741-7f35e4755169?w=600&h=400&fit=crop"
                  alt="Healthy smile result"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  priority
                />
              </div>

              {/* Bottom left - blue card */}
              <div style={{
                borderRadius: "20px", overflow: "hidden",
                background: "linear-gradient(135deg, #1e6fb5, #1d4ed8)",
                padding: "28px", display: "flex", flexDirection: "column", justifyContent: "space-between",
              }}>
                <div style={{
                  width: "44px", height: "44px", borderRadius: "12px",
                  backgroundColor: "rgba(255,255,255,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px",
                }}>🦷</div>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", color: "white", fontSize: "20px", fontWeight: 700, margin: "0 0 8px 0" }}>
                    Modern Technology
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", lineHeight: 1.6, margin: 0 }}>
                    Advanced equipment for precise and comfortable treatment.
                  </p>
                </div>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "22px" }}>→</span>
              </div>

              {/* Bottom right */}
              <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden", backgroundColor: "#e2e8f0" }}>
                <Image
                  src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&h=400&fit=crop"
                  alt="Dental clinic reception"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 1024px) 45vw, 25vw"
                />
              </div>

            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .hero-grid { grid-template-columns: 1fr 1fr !important; }
          .hero-content { order: 1 !important; }
          .hero-images { order: 2 !important; }
        }
      `}</style>
    </section>
  );
}
