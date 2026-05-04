import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LogoBar from "./components/LogoBar";
import Services from "./components/Services";
import About from "./components/About";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Team from "./components/Team";
import CTA from "./components/CTA";

export const metadata: Metadata = {
  title: "SmileCare Dental Clinic | Your Smile, Our Priority",
  description:
    "SmileCare Dental Clinic offers high-quality dental care including general dentistry, implants, cosmetic dentistry, orthodontics, root canal, and teeth whitening. Trusted by 1,200+ patients. 4.9/5 rating. Book your appointment today.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-lg z-50">
          Skip to main content
        </a>
        <Hero />
        <LogoBar />
        <Services />
        <About />
        <Stats />
        <Testimonials />
        <Team />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
