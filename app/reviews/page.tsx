import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";
import Stats from "../components/Stats";
import CTA from "../components/CTA";

export const metadata: Metadata = {
  title: "Patient Reviews | 4.9/5 Rating | SmileCare Dental",
  description: "Read real patient reviews for SmileCare Dental Clinic. 4.9/5 average rating from 1,200+ happy patients. See why our patients love their dental experience.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <div className="pt-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-blue-100">Patient Reviews</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy mb-4">What Our Patients Say</h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Don&apos;t just take our word for it. Read real experiences from the 1,200+ patients who trust SmileCare.</p>
            <div className="flex items-center justify-center gap-2 mt-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
              <span className="font-bold text-navy text-xl ml-2">4.9/5</span>
            </div>
          </div>
        </div>
        <Testimonials />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
