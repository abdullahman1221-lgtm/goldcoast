import FlightSearchForm from "@/components/form/FlightSearchForm";
export const metadata = {
  title: "Flight Booking | Goldcoast Tourism L.L.C",

  description:
    "Search and book domestic and international flights with Goldcoast Tourism L.L.C. Compare airfares, find the best flight deals, and book your journey online with ease.",

  keywords: [
    "Flight Booking",
    "Book Flights",
    "Cheap Flights",
    "Air Tickets",
    "International Flights",
    "Domestic Flights",
    "Flight Deals",
    "Airfare",
    "Airline Tickets",
    "Goldcoast Tourism L.L.C",
  ],

  alternates: {
    canonical: "/flights",
  },

  openGraph: {
    title: "Flight Booking | Goldcoast Tourism L.L.C",
    description:
      "Compare and book flights at the best prices with Goldcoast Tourism L.L.C. Domestic and international flight booking made easy.",
    url: "https://goldcoasttourisms.com/flights",
    siteName: "Goldcoast Tourism L.L.C",
    type: "website",
    images: [
      {
        url: "/og-flights.png",
        width: 1200,
        height: 630,
        alt: "Flight Booking - Goldcoast Tourism L.L.C",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Flight Booking | Goldcoast Tourism L.L.C",
    description:
      "Book domestic and international flights with Goldcoast Tourism L.L.C.",
    images: ["/og-flights.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};
export default function page(){

  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",

  name: "Flight Booking",

  serviceType: "Flight Booking",

  description:
    "Search and book domestic and international flights with Goldcoast Tourism L.L.C. Compare airfares and book airline tickets at the best prices.",

  url: "https://goldcoasttourisms.com/flights",

  image: "https://goldcoasttourisms.com/og-flights.png",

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

    return(
        <>
           <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
           <FlightSearchForm/>
        </>
    
    )
}