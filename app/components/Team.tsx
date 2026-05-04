import Image from "next/image";

const team = [
  {
    name: "Dr. Amanda Richards", role: "Lead Dentist & Founder", specialty: "General & Cosmetic Dentistry",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop",
    bio: "15+ years of experience transforming smiles with precision and care.",
  },
  {
    name: "Dr. James Park", role: "Orthodontist", specialty: "Braces & Aligners",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop",
    bio: "Board-certified orthodontist specializing in modern alignment techniques.",
  },
  {
    name: "Dr. Sofia Martinez", role: "Oral Surgeon", specialty: "Implants & Surgery",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=500&fit=crop",
    bio: "Expert in complex oral surgeries and dental implant procedures.",
  },
];

export default function Team() {
  return (
    <section id="team" style={{ padding: "80px 0", backgroundColor: "#f8fafc" }}>
      <style>{`
        .team-card { transition: box-shadow 0.3s; }
        .team-card:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.12); }
        .team-img img { transition: transform 0.5s; }
        .team-card:hover .team-img img { transform: scale(1.05); }
      `}</style>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span style={{
            display: "inline-block", backgroundColor: "#eff6ff", color: "#1e6fb5",
            fontSize: "13px", fontWeight: 500, padding: "6px 16px",
            borderRadius: "999px", marginBottom: "16px", border: "1px solid #bfdbfe",
          }}>Our Team</span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: 700, color: "#0f2744", margin: "0 0 16px 0",
          }}>Meet Our Experts</h2>
          <p style={{ color: "#64748b", fontSize: "17px", maxWidth: "480px", margin: "0 auto" }}>
            Dedicated professionals committed to your oral health.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
          {team.map((m) => (
            <article key={m.name} className="team-card" style={{
              backgroundColor: "white", borderRadius: "20px",
              overflow: "hidden", border: "1px solid #f1f5f9",
            }}>
              <div className="team-img" style={{ position: "relative", height: "280px", backgroundColor: "#e2e8f0", overflow: "hidden" }}>
                <Image
                  src={m.image}
                  alt={`${m.name}, ${m.role}`}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div style={{ padding: "24px" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#0f2744", margin: "0 0 4px 0" }}>{m.name}</h3>
                <p style={{ color: "#1e6fb5", fontSize: "13px", fontWeight: 600, margin: "0 0 4px 0" }}>{m.role}</p>
                <p style={{ color: "#94a3b8", fontSize: "12px", margin: "0 0 12px 0" }}>{m.specialty}</p>
                <p style={{ color: "#64748b", fontSize: "14px", margin: 0, lineHeight: 1.6 }}>{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
