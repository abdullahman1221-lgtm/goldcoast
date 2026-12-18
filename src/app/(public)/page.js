import Hero from "@/components/home/Hero";
import Nav from "@/components/Nav";

import WhyNyla from "@/components/home/WhyNyla";
import TopAttraction from "@/components/home/TopAttraction";
import PopularPackages from "@/components/home/PopularPackages";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import Customise from "@/components/home/Customise";

export const metadata = {
  title: "Goldcoast Tourism L.L.C | Flights, Hotels, Visa, Car Rental & Holiday Packages",

  description:
    "Goldcoast Tourism L.L.C offers flight booking, hotel reservations, visa services, holiday packages, airport assistance, car rental, and travel activities at competitive prices.",

  keywords: [
    "Goldcoast Tourism L.L.C",
    "Travel Agency",
    "Flight Booking",
    "Hotel Booking",
    "Visa Services",
    "Holiday Packages",
    "Car Rental",
    "Airport Assistance",
    "Travel Activities",
    "Travel Deals",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Goldcoast Tourism L.L.C | Your Trusted Travel Partner",
    description:
      "Book flights, hotels, visa services, holiday packages, airport assistance, car rentals, and travel activities with Goldcoast Tourism L.L.C.",
    url: "https://goldcoasttourisms.com",
    siteName: "Goldcoast Tourism L.L.C",
    type: "website",
    images: [
      {
        url: "/og-home.png",
        width: 1200,
        height: 630,
        alt: "Goldcoast Tourism L.L.C",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Goldcoast Tourism L.L.C | Flights, Hotels & Visa Services",
    description:
      "Your one-stop travel partner for flights, hotels, visas, holidays, airport assistance, and car rentals.",
    images: ["/og-home.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Goldcoast Tourism L.L.C",
    url: "https://goldcoasttourisms.com",
    logo: "https://goldcoasttourisms.com/goldcoast.svg",
    image: "https://goldcoasttourisms.com/og-home.png",
    description:
      "Book flights, visa services, car rentals, activities and airport assistance with Goldcoast Tourism L.L.C.",
    telephone: "+971 56 224 4842 ",
    address: {
      "@type": "PostalAddress",
      addressLocality: " Residence 1072, Al Muteena (Deira, Dubai) — Office 2A-09",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <Nav />
      <Hero />
      <TopAttraction />
      <PopularPackages />
      <WhyNyla />
      <Testimonials />
      <FAQ />
      <Customise />
    </>
  );
}
