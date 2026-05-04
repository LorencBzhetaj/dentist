import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Johnson", role: "Patient since 2019",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    text: "SmileCare transformed my smile completely! The team is incredibly professional and the environment is so calming. I used to dread dentist appointments, but now I actually look forward to them.",
  },
  {
    name: "Michael Torres", role: "Patient since 2021",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    text: "After getting dental implants here, I feel like I have my natural teeth back. The technology they use is state-of-the-art and the results are incredible. Highly recommend!",
  },
  {
    name: "Emily Chen", role: "Patient since 2020",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    text: "The teeth whitening treatment gave me amazing results. Everyone at SmileCare is so friendly and knowledgeable. They explained everything and made me feel completely at ease.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" style={{ padding: "80px 0", backgroundColor: "#0f2744" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span style={{
            display: "inline-block", backgroundColor: "rgba(255,255,255,0.1)",
            color: "#93c5fd", fontSize: "13px", fontWeight: 500,
            padding: "6px 16px", borderRadius: "999px", marginBottom: "16px",
          }}>Patient Reviews</span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: 700, color: "white", margin: "0 0 16px 0",
          }}>What Our Patients Say</h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "17px", maxWidth: "480px", margin: "0 auto" }}>
            Real stories from real patients. See why 1,200+ people trust SmileCare.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {testimonials.map((t) => (
            <figure key={t.name} style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "20px", padding: "28px",
              margin: 0, display: "flex", flexDirection: "column",
            }}>
              <div style={{ color: "#f59e0b", fontSize: "16px", marginBottom: "16px", letterSpacing: "2px" }}>★★★★★</div>
              <blockquote style={{
                color: "rgba(255,255,255,0.75)", fontSize: "14px",
                lineHeight: 1.8, flex: 1, margin: "0 0 24px 0",
                fontStyle: "italic",
              }}>
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <figcaption style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", overflow: "hidden", backgroundColor: "#334155", flexShrink: 0 }}>
                  <Image src={t.avatar} alt={t.name} width={44} height={44} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: "white", fontSize: "14px" }}>{t.name}</div>
                  <div style={{ color: "#93c5fd", fontSize: "12px" }}>{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
