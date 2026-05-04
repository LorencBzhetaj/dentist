import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Services from "../components/Services";
import CTA from "../components/CTA";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Dental Services | General, Cosmetic & Orthodontic Care",
  description: "Explore SmileCare's comprehensive dental services: general dentistry, dental implants, cosmetic dentistry, orthodontics, root canal therapy, and professional teeth whitening.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Comprehensive Dental Services | SmileCare",
    description: "From routine check-ups to advanced treatments — general dentistry, implants, cosmetic care, orthodontics, and more.",
  },
};

const serviceDetails = [
  {
    id: "general",
    title: "General Dentistry",
    description: "Preventive care is the foundation of a healthy smile. Our general dentistry services include comprehensive exams, professional cleanings, X-rays, fluoride treatments, dental sealants, and more. We recommend twice-yearly visits to maintain optimal oral health.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    alt: "Dentist performing a general dental examination",
  },
  {
    id: "implants",
    title: "Dental Implants",
    description: "Dental implants are the gold standard for replacing missing teeth. Our titanium implants fuse with your jawbone to provide a permanent, natural-looking solution. With proper care, implants can last a lifetime.",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=400&fit=crop",
    alt: "Dental professional explaining implant procedure",
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Transform your smile with our cosmetic dentistry services including porcelain veneers, dental bonding, smile makeovers, and tooth-colored fillings. We create personalized treatment plans to achieve your dream smile.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffbb4e1d7d2?w=600&h=400&fit=crop",
    alt: "Beautiful healthy smile result of cosmetic dentistry",
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    description: "Straighten your teeth with our modern orthodontic solutions including traditional braces, clear aligners, and retainers. We treat patients of all ages and create customized treatment plans for beautiful, aligned smiles.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop",
    alt: "Modern dental clinic for orthodontic treatment",
  },
  {
    id: "rootcanal",
    title: "Root Canal Therapy",
    description: "Modern root canal therapy is comfortable and effective. We use advanced techniques and anesthesia to ensure a pain-free experience while saving your natural tooth from extraction. Most procedures are completed in one or two visits.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    alt: "Advanced dental equipment for root canal treatment",
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    description: "Achieve a dramatically brighter smile with our professional whitening treatments. We offer in-office whitening for immediate results and take-home kits for gradual whitening at your convenience. Both are safe and effective.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffbb4e1d7d2?w=600&h=400&fit=crop",
    alt: "Bright white smile after professional teeth whitening",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <div className="pt-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-blue-50 text-blue-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-blue-100">Our Services</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy mb-4">Comprehensive Dental Care</h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">From routine check-ups to advanced treatments, our expert team provides everything you need for optimal oral health.</p>
          </div>
        </div>

        <Services />

        {/* Detailed service descriptions */}
        <section className="py-20 bg-white" aria-label="Detailed service information">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
            {serviceDetails.map((service, i) => (
              <article
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
                aria-labelledby={`service-${service.id}-heading`}
              >
                <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden">
                  <Image src={service.image} alt={service.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                </div>
                <div>
                  <h2 id={`service-${service.id}-heading`} className="font-serif text-3xl font-bold text-navy mb-4">{service.title}</h2>
                  <p className="text-gray-500 leading-relaxed text-lg">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
