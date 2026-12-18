import About from '@/components/about/About'
import Hero from '@/components/about/Hero'
import OurMission from '@/components/about/OurMission'
import Stats from '@/components/about/Stats'
import WhyNyla from '@/components/home/WhyNyla'
import OverVision from '@/components/about/OverVision'
import MdkalimMessage from '@/components/about/MdkalimMessage'
import React from 'react'
import Faq from '@/components/about/ Faq'
import Testimonials from '@/components/home/Testimonials'

// app/about/metadata.ts (ya page.tsx me export const metadata)


export const metadata = {
  title: "About Us",

  description:
    "Learn more about Goldcoast Tourism L.L.C, your trusted travel partner for flights, hotels, visa services, airport transfers, car rentals, and holiday packages worldwide.",

  keywords: [
    "About Goldcoast Tourism L.L.C",
    "Travel Agency",
    "Flights",
    "Hotels",
    "Visa Services",
    "Holiday Packages",
    "Airport Transfers",
    "Car Rental",
    "Travel Company",
  ],

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About Goldcoast Tourism L.L.C",
    description:
      "Discover who we are and why thousands of travelers trust Goldcoast Tourism L.L.C for flights, hotels, visas, airport transfers, and holiday packages.",
    url: "https://goldcoasttourisms.com/about",
    siteName: "Goldcoast Tourism L.L.C",
    type: "website",
    images: [
      {
        url: "/og-about.png", // 1200×630 image
        width: 1200,
        height: 630,
        alt: "About Goldcoast Tourism L.L.C",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About Goldcoast Tourism L.L.C",
    description:
      "Learn more about Goldcoast Tourism L.L.C and our travel services.",
    images: ["/og-about.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

function page() {

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Goldcoast Tourism L.L.C",
    url: "https://goldcoasttourisms.com",
    logo: "https://goldcoasttourisms.com/goldcoast.svg",
    image: "https://goldcoasttourisms.com/og-about.png",
    description:
      "Goldcoast Tourism L.L.C is a trusted travel agency offering flight booking, visa services, holiday packages, airport assistance, travel activities, and car rental services.",
    email: "info@goldcoasttourisms.com",
    telephone: "+971 56 224 4842 ",
    address: {
      "@type": "PostalAddress",
      addressLocality: " Residence 1072, Al Muteena (Deira, Dubai) — Office 2A-09",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
    sameAs: [
      "https://www.facebook.com/nyla.travels",
      "https://www.instagram.com/nylatravels",
      "https://www.linkedin.com/company/nylatravels"
    ]
  };


  return (
    <>
     <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(jsonLd),
    }}
  />
      <Hero />
      <About />
      <Stats />
      <MdkalimMessage />
      <OverVision />
      <OurMission />
      <WhyNyla />
      <Testimonials />
      <Faq />

    </>
  )
}

export default page
