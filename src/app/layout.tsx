import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RentSoundModal from "@/components/RentSoundModal";
import JamRoomModal from "@/components/JamRoomModal";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes("localhost")
    ? process.env.NEXT_PUBLIC_SITE_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://ud-sounds.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UD Sounds | Sound System Rental & Church Audio Workshops in Nagaland",
    template: "%s | UD Sounds",
  },
  description:
    "Official website for UD Sounds. Premier live sound reinforcement, concert audio system rentals, custom flight cases, and specialized 2-Day Church Sound System Management Workshops across Dimapur, Medziphema, Kohima, and Nagaland.",
  keywords: [
    "UD Sounds",
    "UD Sounds Nagaland",
    "UD Sounds Dimapur",
    "sound system rental Nagaland",
    "sound system rental Dimapur",
    "sound system rental Kohima",
    "sound system rental Medziphema",
    "church sound system management workshop",
    "church sound workshop Nagaland",
    "basic sound system management",
    "live sound reinforcement Nagaland",
    "front of house mixing engineer Dimapur",
    "FOH mixing Nagaland",
    "custom flight cases Nagaland",
    "road cases Dimapur",
    "Yamaha TF series digital mixer rental",
    "concert audio production Nagaland",
    "event sound setup Dimapur",
    "Town Baptist Church Youth Golden Jubilee sound",
  ],
  authors: [{ name: "UD Sounds", url: SITE_URL }],
  creator: "UD Sounds",
  publisher: "UD Sounds",
  applicationName: "UD Sounds Pro Audio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "UD Sounds | Sound System Rental & Church Audio Workshops in Nagaland",
    description:
      "Premier live sound reinforcement, custom flight cases, and specialized church sound management workshops in Dimapur, Medziphema, Kohima, and Nagaland.",
    url: SITE_URL,
    siteName: "UD Sounds",
    images: [
      {
        url: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
        width: 1200,
        height: 630,
        alt: "UD Sounds live sound reinforcement at Town Baptist Church Youth Golden Jubilee Concert",
      },
      {
        url: "/media/logo/ud-sounds-logo.jpg",
        width: 600,
        height: 600,
        alt: "UD Sounds Official Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UD Sounds | Pro Live Sound & Church Audio Workshops",
    description:
      "Premier live sound rentals, custom flight cases, and church audio workshops across Dimapur, Medziphema & Kohima, Nagaland.",
    images: ["/media/gallery/town-baptist-youth-golden-jubilee.jpg"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "UD Sounds",
  "alternateName": [
    "UD Sounds Nagaland",
    "UD Sounds Pro Audio",
    "UD Sounds Audio Engineering & Workshops"
  ],
  "url": SITE_URL,
  "logo": `${SITE_URL}/media/logo/ud-sounds-logo.jpg`,
  "image": [
    `${SITE_URL}/media/gallery/town-baptist-youth-golden-jubilee.jpg`,
    `${SITE_URL}/media/events/golden-jubilee-concert-stage.jpg`,
    `${SITE_URL}/media/gallery/medziphema-sound-workshop.jpg`
  ],
  "description": "Professional live sound reinforcement, concert audio system rentals, custom flight cases, and specialized 2-Day Church Sound System Management workshops across Dimapur, Medziphema, Kohima, and Nagaland.",
  "telephone": "+919862000000",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Dimapur",
    "addressRegion": "Nagaland",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 25.9068,
    "longitude": 93.7271
  },
  "areaServed": [
    { "@type": "City", "name": "Dimapur" },
    { "@type": "City", "name": "Kohima" },
    { "@type": "City", "name": "Medziphema" },
    { "@type": "City", "name": "Chümoukedima" },
    { "@type": "AdministrativeArea", "name": "Nagaland" }
  ],
  "sameAs": [
    "https://www.instagram.com/ud_sounds/"
  ],
  "priceRange": "₹₹",
  "currenciesAccepted": "INR",
  "paymentAccepted": "Cash, UPI, Bank Transfer",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "08:00",
    "closes": "21:00"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "UD Sounds Audio Offerings",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Live Sound System Rental",
          "description": "Full concert sound systems, stage monitoring, line arrays, and digital consoles."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Church Sound System Management Workshop",
          "description": "2-Day intensive hands-on audio training for church choir and sound ministry teams."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Custom Flight Cases & Road Cases",
          "description": "Custom-designed heavy-duty aluminum road cases for audio mixers and delicate electronics."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "FOH Live Audio Mixing & Engineering",
          "description": "Front-of-house sound engineers for live concerts, youth jubilees, and regional conferences."
        }
      }
    ]
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/media/logo/ud-sounds-logo.jpg" />
        {/* Google Structured Data / Rich Snippets (Schema.org) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className="bg-white text-zinc-900 antialiased selection:bg-amber-400 selection:text-black overflow-x-hidden w-full max-w-[100vw]">
        <Navbar />
        <main className="min-h-screen overflow-x-hidden w-full max-w-[100vw]">{children}</main>
        <Footer />
        <RentSoundModal />
        <JamRoomModal />
      </body>
    </html>
  );
}
