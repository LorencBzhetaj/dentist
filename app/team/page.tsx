import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Team from "../components/Team";
import CTA from "../components/CTA";

export const metadata: Metadata = {
  title: "Our Dental Team | Expert Dentists & Specialists",
  description: "Meet the SmileCare team — experienced dentists, orthodontists, and oral surgeons dedicated to providing exceptional dental care with compassion and expertise.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <div className="pt-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-blue-100">Our Team</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy mb-4">Meet Your Dental Experts</h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Our board-certified dental professionals bring decades of combined experience and a passion for helping patients achieve their healthiest smiles.</p>
          </div>
        </div>
        <Team />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
