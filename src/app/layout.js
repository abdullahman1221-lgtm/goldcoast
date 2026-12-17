import { Geist, Geist_Mono ,Cinzel} from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import { GoogleAnalytics } from "@next/third-parties/google";
import Footer from "@/components/Footer";
  import {LenisProvider} from "@/components/SmoothScroll";
import WhatsappSvg from "@/components/ icons/WhatsappSvg";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://goldcoasttourisms.com"),

  title: {
    default: "Goldcoast Tourism L.L.C | Flights, Hotels, Visa & Holiday Packages",
    template: "%s | Goldcoast Tourism L.L.C",
  },

  description:
    "Book flights, hotels, visa services, airport transfers, and holiday packages with Goldcoast Tourism L.L.C at affordable prices.",

  keywords: [
    "Goldcoast Tourism L.L.C",
    "Flights",
    "Dubai Visa",
    "Holiday Packages",
    "Hotels",
    "Airport Transfer",
    "Travel Agency",
    "Travel Booking",
    "Cheap Flights",
    "UAE Visa",
  ],

  authors: [
    {
      name: "Goldcoast Tourism L.L.C",
    },
  ],

  creator: "Goldcoast Tourism L.L.C",

  publisher: "Goldcoast Tourism L.L.C",

  applicationName: "Goldcoast Tourism L.L.C",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Goldcoast Tourism L.L.C",
    description:
      "Book flights, hotels, visas and holiday packages with Goldcoast Tourism L.L.C.",
    url: "https://goldcoasttourisms.com",
    siteName: "Goldcoast Tourism L.L.C",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Goldcoast Tourism L.L.C",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Goldcoast Tourism L.L.C",
    description:
      "Flights, Hotels, Visa Services & Holiday Packages",
    images: ["/og-home.jpg"],
  },
    icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/apple-touch-icon.svg",
  },

};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-100">
         <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        <LenisProvider>
             <header className="sticky z-50 top-0 right-0 left-0">
          <nav>
            <Nav />
          </nav>
        </header>
        {children}
        <div className='fixed bottom-10 right-5 z-50'><WhatsappSvg width={50} height={50} /></div>
        <Footer />
        </LenisProvider>
    
      </body>
    </html>
  );
}
