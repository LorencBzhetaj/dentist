"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/team", label: "Our Team" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "#ffffff",
        boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.08)" : "none",
        borderBottom: "1px solid #f1f5f9",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <nav
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: "38px", height: "38px", borderRadius: "10px",
            backgroundColor: "#1e6fb5", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8 2 5 5 5 8c0 2 1 4 2 5.5C8.5 16 9 18 9 20h6c0-2 .5-4 2-6.5C18 12 19 10 19 8c0-3-3-6-7-6z" fill="white" fillOpacity="0.9"/>
              <path d="M9 20h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "18px", color: "#0f2744", lineHeight: 1.1 }}>SmileCare</div>
            <div style={{ fontSize: "11px", color: "#94a3b8", lineHeight: 1 }}>Dental Clinic</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul style={{ display: "none", listStyle: "none", margin: 0, padding: 0, gap: "4px" }} className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} style={{
                display: "block", padding: "8px 16px", borderRadius: "10px",
                fontSize: "14px", fontWeight: 500, color: "#475569",
                textDecoration: "none", transition: "all 0.2s",
              }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = "#1e6fb5"; (e.target as HTMLElement).style.backgroundColor = "#eff6ff"; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = "#475569"; (e.target as HTMLElement).style.backgroundColor = "transparent"; }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="desktop-cta" style={{ display: "none", alignItems: "center", gap: "12px" }}>
          <a href="tel:+15555550000" style={{ fontSize: "13px", color: "#475569", textDecoration: "none", fontWeight: 500 }}>
            📞 (555) 555-0000
          </a>
          <Link href="/contact" style={{
            backgroundColor: "#0f2744", color: "white", padding: "10px 20px",
            borderRadius: "12px", fontSize: "14px", fontWeight: 600, textDecoration: "none",
            display: "flex", alignItems: "center", gap: "6px",
          }}>
            Book Appointment →
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            background: "none", border: "1px solid #e2e8f0", padding: "8px 10px",
            borderRadius: "8px", cursor: "pointer", fontSize: "16px",
          }}
          className="mobile-menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{
          backgroundColor: "#fff", borderTop: "1px solid #f1f5f9",
          padding: "12px 24px 20px",
        }}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} style={{
              display: "block", padding: "12px 16px", borderRadius: "10px",
              fontSize: "15px", fontWeight: 500, color: "#374151",
              textDecoration: "none", marginBottom: "4px",
            }}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} style={{
            display: "block", marginTop: "8px", backgroundColor: "#0f2744", color: "white",
            padding: "14px", borderRadius: "12px", textAlign: "center",
            fontSize: "15px", fontWeight: 600, textDecoration: "none",
          }}>
            Book Appointment →
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav { display: flex !important; }
          .desktop-cta { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
}
