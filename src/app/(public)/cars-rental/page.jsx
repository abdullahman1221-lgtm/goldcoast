
import CarList from "@/components/car/CarList"
import SkeletonLoader from "@/components/SkeletonLoader"
import { Suspense } from "react"
import SearchInput from "@/components/admin/SearchInput"

export const metadata = {
  title: "Car Rental | Goldcoast Tourism L.L.C",

  description:
    "Rent a car with Goldcoast Tourism L.L.C. Choose from economy, SUV, luxury, and family cars at affordable prices with flexible daily, weekly, and monthly rental options.",

  keywords: [
    "Car Rental",
    "Rent a Car",
    "Car Hire",
    "Luxury Car Rental",
    "SUV Rental",
    "Economy Car Rental",
    "Monthly Car Rental",
    "Dubai Car Rental",
    "UAE Car Rental",
    "Goldcoast Tourism L.L.C",
  ],

  alternates: {
    canonical: "/car-rental",
  },

  openGraph: {
    title: "Car Rental | Goldcoast Tourism L.L.C",
    description:
      "Book affordable car rentals with Goldcoast Tourism L.L.C. Economy, SUV, luxury, and family cars available.",
    url: "https://goldcoasttourisms.com/car-rental",
    siteName: "Goldcoast Tourism L.L.C",
    type: "website",
    images: [
      {
        url: "/og-car-rental.png",
        width: 1200,
        height: 630,
        alt: "Car Rental - Goldcoast Tourism L.L.C",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Car Rental | Goldcoast Tourism L.L.C",
    description:
      "Find the perfect rental car with Goldcoast Tourism L.L.C at competitive prices.",
    images: ["/og-car-rental.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

async function page({ searchParams }) {
  const params = await searchParams

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",

    name: "Car Rental",

    serviceType: "Car Rental",

    description:
      "Rent economy, SUV, luxury, and family cars with Goldcoast Tourism L.L.C. Flexible daily, weekly, and monthly car rental services at competitive prices.",

    url: "https://goldcoasttourisms.com/car-rental",

    image: "https://goldcoasttourisms.com/og-car-rental.png",

    provider: {
      "@type": "TravelAgency",
      name: "Goldcoast Tourism L.L.C",
      url: "https://goldcoasttourisms.com",
      logo: "https://goldcoasttourisms.com/goldcoast.png",
      telephone: "+971 56 224 4842",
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
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <SearchInput divClassName={'w-2/3 md:w-full'}/>
      <Suspense fallback={<SkeletonLoader gridClassName={'lg:grid-cols-3 max-w-7xl pt-10 m-auto'} count={'12'} />}  >
        <CarList params={params} />
      </Suspense>

    </div>
  )
}

export default page
