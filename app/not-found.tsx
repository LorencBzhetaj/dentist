import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center px-4">
          <div className="font-serif text-8xl font-bold text-blue-100 mb-4" aria-hidden="true">404</div>
          <h1 className="font-serif text-3xl font-bold text-navy mb-3">Page Not Found</h1>
          <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist. Let us help you find your way back.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="bg-navy text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
              Go Home
            </Link>
            <Link href="/contact" className="border-2 border-gray-200 text-gray-700 px-7 py-3.5 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
