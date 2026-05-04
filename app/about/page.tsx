import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import About from "../components/About";
import Stats from "../components/Stats";
import Team from "../components/Team";
import CTA from "../components/CTA";

export const metadata: Metadata = {
  title: "About SmileCare Dental Clinic | 15+ Years of Excellence",
  description: "Learn about SmileCare Dental Clinic — 15+ years of providing top-quality dental care. Meet our experienced team and discover our commitment to patient comfort and advanced technology.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About SmileCare Dental Clinic", description: "15+ years of providing top-quality dental care with advanced technology." },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <div className="pt-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-blue-100">About Us</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy mb-4">Passionate About Your Oral Health</h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Founded on the belief that everyone deserves exceptional dental care, SmileCare has been transforming smiles for over 15 years.</p>
          </div>
        </div>
        <About />
        <Stats />
        <Team />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
