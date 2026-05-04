import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://www.smilecare.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SmileCare Dental Clinic | Trusted Dental Care",
    template: "%s | SmileCare Dental Clinic",
  },
  description:
    "SmileCare Dental Clinic provides high-quality dental care. Services include general dentistry, implants, cosmetic dentistry, orthodontics, root canal therapy, and teeth whitening. Trusted by 1,200+ patients.",
  keywords: ["dental clinic", "dentist", "teeth whitening", "dental implants", "cosmetic dentistry", "orthodontics"],
  authors: [{ name: "SmileCare Dental Clinic" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "SmileCare Dental Clinic",
    title: "SmileCare Dental Clinic | Your Smile, Our Priority",
    description: "High-quality dental care in a comfortable environment. Trusted by 1,200+ patients with a 4.9/5 rating.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "SmileCare Dental Clinic" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SmileCare Dental Clinic | Your Smile, Our Priority",
    description: "High-quality dental care. Trusted by 1,200+ patients.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#1e6fb5",
  width: "device-width",
  initialScale: 1,
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "SmileCare Dental Clinic",
  url: siteUrl,
  telephone: "+1-555-555-0000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Smile Street",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10001",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 40.7128, longitude: -74.006 },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "08:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "09:00", closes: "14:00" },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1200" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
