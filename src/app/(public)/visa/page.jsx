import SearchInput from "@/components/admin/SearchInput"
import VisaList from "@/components/admin/visa/VisaList"
import SkeletonLoader from "@/components/SkeletonLoader"
import {Suspense} from 'react'


export const metadata = {
  title: "Visa Services | Goldcoast Tourism L.L.C",

  description:
    "Apply for tourist, business, and visit visas with Goldcoast Tourism L.L.C. Fast visa processing, expert assistance, and competitive prices for UAE and international destinations.",

  keywords: [
    "Visa Services",
    "Tourist Visa",
    "Visit Visa",
    "Business Visa",
    "Dubai Visa",
    "UAE Visa",
    "Travel Visa",
    "Visa Assistance",
    "Visa Application",
    "Goldcoast Tourism L.L.C",
  ],

  alternates: {
    canonical: "/visa",
  },

  openGraph: {
    title: "Visa Services | Goldcoast Tourism L.L.C",
    description:
      "Get fast and reliable visa services with Goldcoast Tourism L.L.C. Apply for tourist, business, and visit visas online.",
    url: "https://goldcoasttourisms.com/visa",
    siteName: "Goldcoast Tourism L.L.C",
    type: "website",
    images: [
      {
        url: "/og-visa.png",
        width: 1200,
        height: 630,
        alt: "Visa Services - Goldcoast Tourism L.L.C",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Visa Services | Goldcoast Tourism L.L.C",
    description:
      "Apply for UAE and international visas with Goldcoast Tourism L.L.C.",
    images: ["/og-visa.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function page({searchParams}) {
  const param = await searchParams
  const search = param.search || ''

  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",

  name: "Visa Services",

  serviceType: "Visa Services",

  description:
    "Apply for tourist, business, and visit visas with Goldcoast Tourism L.L.C. Fast visa processing and expert visa assistance.",

  url: "https://goldcoasttourisms.com/visa",

  image: "https://goldcoasttourisms.com/og-visa.png",

  provider: {
    "@type": "TravelAgency",
    name: "Goldcoast Tourism L.L.C",
    url: "https://goldcoasttourisms.com",
    logo: "https://goldcoasttourisms.com/goldcoast.png",
    telephone: "+971 56 224 4842 ",
  },

  areaServed: {
    "@type": "Country",
    name: "UAE",
  },

  availableLanguage: [
    "English",
    "Hindi",
    "Urdu",
  ],
};
  

 

  return (
    <>
      <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
     <SearchInput divClassName={''}/>
      <Suspense key={search} fallback={<SkeletonLoader cardClassName="w-72" gridClassName={'lg:grid-cols-4 max-w-7xl m-auto'} count={'12'} />}>
                <VisaList search={search}/>
           
      </Suspense>
 
    </>
  )
}