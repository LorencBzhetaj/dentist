import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ backgroundColor: "#0f2744", color: "white" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "48px", padding: "64px 0" }}>

          {/* Brand */}
          <div>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", marginBottom: "20px" }}>
              <div style={{ width: "38px", height: "38px", borderRadius: "10px", backgroundColor: "#1e6fb5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "18px" }}>🦷</span>
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "18px", color: "white" }}>SmileCare</div>
                <div style={{ fontSize: "11px", color: "#93c5fd" }}>Dental Clinic</div>
              </div>
            </Link>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: "24px" }}>
              Providing high-quality dental care in a comfortable, friendly environment.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {["f", "ig", "x"].map((s) => (
                <a key={s} href="#" style={{
                  width: "36px", height: "36px", borderRadius: "10px",
                  backgroundColor: "rgba(255,255,255,0.1)", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontSize: "13px", color: "white", textDecoration: "none",
                  fontWeight: 700,
                }}>{s}</a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: "white", marginBottom: "20px", margin: "0 0 20px 0" }}>Services</h3>
            {["General Dentistry", "Dental Implants", "Cosmetic Dentistry", "Orthodontics", "Root Canal", "Teeth Whitening"].map((s) => (
              <Link key={s} href="/services" style={{ display: "block", color: "rgba(255,255,255,0.55)", fontSize: "14px", textDecoration: "none", marginBottom: "10px" }}>
                › {s}
              </Link>
            ))}
          </div>

          {/* Links */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: "white", marginBottom: "20px", margin: "0 0 20px 0" }}>Quick Links</h3>
            {[["About Us", "/about"], ["Our Team", "/team"], ["Reviews", "/reviews"], ["Contact", "/contact"], ["Book Appointment", "/contact#book"]].map(([label, href]) => (
              <Link key={label} href={href} style={{ display: "block", color: "rgba(255,255,255,0.55)", fontSize: "14px", textDecoration: "none", marginBottom: "10px" }}>
                › {label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 600, color: "white", marginBottom: "20px", margin: "0 0 20px 0" }}>Contact</h3>
            <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 2 }}>
              <p style={{ margin: "0 0 8px 0" }}>📍 123 Smile Street, NY 10001</p>
              <a href="tel:+15555550000" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", display: "block", marginBottom: "8px" }}>📞 (555) 555-0000</a>
              <a href="mailto:hello@smilecare.com" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", display: "block", marginBottom: "16px" }}>✉️ hello@smilecare.com</a>
              <p style={{ margin: 0 }}>🕐 Mon–Fri: 8AM–6PM<br />Sat: 9AM–2PM</p>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.1)", padding: "24px 0",
          display: "flex", flexWrap: "wrap", justifyContent: "space-between",
          alignItems: "center", gap: "12px",
          fontSize: "12px", color: "rgba(255,255,255,0.35)",
        }}>
          <span>© {year} SmileCare Dental Clinic. All rights reserved.</span>
          <div style={{ display: "flex", gap: "20px" }}>
            <Link href="/privacy" style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none" }}>Terms</Link>
            <Link href="/sitemap.xml" style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none" }}>Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
