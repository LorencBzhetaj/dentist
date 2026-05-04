import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | SmileCare Dental Clinic",
  description: "Read SmileCare Dental Clinic's privacy policy.",
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-navy mb-4">Privacy Policy</h1>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <p>SmileCare Dental Clinic is committed to protecting your privacy and complying with HIPAA regulations.</p>
            <h2 className="font-serif text-2xl font-bold text-navy mt-8">Information We Collect</h2>
            <p>We collect personal and dental health information necessary to provide care.</p>
            <h2 className="font-serif text-2xl font-bold text-navy mt-8">Contact</h2>
            <p>Questions: <a href="mailto:privacy@smilecare.com" className="text-blue-600 hover:underline">privacy@smilecare.com</a></p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
