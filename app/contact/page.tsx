import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookingForm from "../components/BookingForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Book an Appointment | Contact SmileCare Dental Clinic",
  description: "Contact SmileCare Dental Clinic to book your appointment. Call (555) 555-0000, email hello@smilecare.com, or fill out our online booking form. Open Mon–Fri 8AM–6PM, Sat 9AM–2PM.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Book a Dental Appointment | SmileCare",
    description: "Book your appointment online or call (555) 555-0000. Mon–Fri 8AM–6PM.",
  },
};

const contactDetails = [
  {
    icon: Phone,
    title: "Phone",
    value: "(555) 555-0000",
    href: "tel:+15555550000",
    desc: "Mon–Fri, 8AM–6PM",
  },
  {
    icon: Mail,
    title: "Email",
    value: "hello@smilecare.com",
    href: "mailto:hello@smilecare.com",
    desc: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    title: "Address",
    value: "123 Smile Street, NY 10001",
    href: "https://maps.google.com",
    desc: "New York, USA",
  },
  {
    icon: Clock,
    title: "Hours",
    value: "Mon–Fri: 8AM–6PM",
    href: null,
    desc: "Sat: 9AM–2PM | Sun: Closed",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <div className="pt-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-blue-100">Contact Us</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy mb-4">Book Your Appointment</h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Ready to smile with confidence? Schedule your visit today. We&apos;ll confirm within 24 hours.</p>
          </div>
        </div>

        <section className="py-20 bg-white" id="book" aria-label="Contact information and booking form">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact info */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-navy mb-3">Get In Touch</h2>
                <p className="text-gray-500 mb-10 text-lg">Have questions? We&apos;re here to help.</p>

                <address className="not-italic space-y-6 mb-10">
                  {contactDetails.map(({ icon: Icon, title, value, href, desc }) => (
                    <div key={title} className="flex gap-4 items-start group">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                        <Icon size={20} className="text-blue-600 group-hover:text-white transition-colors" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{title}</p>
                        {href ? (
                          <a href={href} className="font-semibold text-navy hover:text-blue-600 transition-colors text-base">
                            {value}
                          </a>
                        ) : (
                          <p className="font-semibold text-navy text-base">{value}</p>
                        )}
                        <p className="text-gray-400 text-sm">{desc}</p>
                      </div>
                    </div>
                  ))}
                </address>

                {/* Map embed placeholder */}
                <div className="rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 h-48 flex items-center justify-center" aria-label="Map showing clinic location">
                  <div className="text-center">
                    <MapPin size={32} className="text-blue-600 mx-auto mb-2" aria-hidden="true" />
                    <p className="text-gray-500 text-sm">123 Smile Street, New York, NY 10001</p>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm font-medium hover:underline mt-1 block">
                      View on Google Maps →
                    </a>
                  </div>
                </div>
              </div>

              {/* Booking form */}
              <div>
                <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                  <h2 className="font-serif text-2xl font-bold text-navy mb-2">Request an Appointment</h2>
                  <p className="text-gray-500 text-sm mb-7">Fill out the form and we&apos;ll confirm your appointment within 24 hours.</p>
                  <BookingForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
