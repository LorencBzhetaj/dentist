import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | SmileCare Dental Clinic",
  description: "Terms of service for SmileCare.",
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-navy mb-4">Terms of Service</h1>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <p>By using SmileCare services, you agree to these terms.</p>
            <h2 className="font-serif text-2xl font-bold text-navy mt-8">Appointments</h2>
            <p>Appointments are confirmed within 24 hours of request.</p>
            <h2 className="font-serif text-2xl font-bold text-navy mt-8">Contact</h2>
            <p>Questions: <a href="mailto:legal@smilecare.com" className="text-blue-600 hover:underline">legal@smilecare.com</a></p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
