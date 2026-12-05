import type { Metadata } from "next";
import "./globals.css";
import SdsHeader from "@/components/sds/SdsHeader";
import SdsFooter from "@/components/sds/SdsFooter";
import SdsFloatingActions from "@/components/sds/SdsFloatingActions";
import SdsBookNowModal from "@/components/sds/SdsBookNowModal";
import { SDS_COMPANY } from "@/lib/sdsData";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes("localhost")
    ? process.env.NEXT_PUBLIC_SITE_URL
    : "https://sdscraneservices.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SDS Crane Services | Crane Rental, JCB & Industrial Fabrication in Lucknow",
    template: "%s | SDS Crane Services",
  },
  description:
    "SDS Crane Services in Lucknow, UP offers Telescopic Crane Rental, Rough Terrain Crane Rental, JCB Rental Services, and Steel Welding & Fabrication. Call +91 7607318849.",
  keywords: [
    "Crane Rental Services in Lucknow",
    "Telescopic Crane Rental",
    "Rough Terrain Crane Rental",
    "JCB Rental Services",
    "Industrial Fabrication Services",
    "SDS Crane Services",
  ],
  openGraph: {
    title: "SDS Crane Services | Heavy Lifting & Reliable Solutions",
    description:
      "Your trusted partner for crane rentals, JCB services and industrial fabrication solutions in Lucknow & Uttar Pradesh.",
    url: SITE_URL,
    siteName: SDS_COMPANY.name,
    images: [
      {
        url: SDS_COMPANY.heroImage,
        width: 1497,
        height: 1024,
        alt: "SDS Crane Services Heavy Lifting Operations",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SDS_COMPANY.name,
  description: SDS_COMPANY.tagline,
  url: SITE_URL,
  logo: SDS_COMPANY.logo,
  image: SDS_COMPANY.heroImage,
  telephone: SDS_COMPANY.phonePrimary,
  email: SDS_COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Faizabad Rd, Near D.P.Bora Petrol Pump, Hasangarden Colony, Chinhat",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    postalCode: "226028",
    addressCountry: "IN",
  },
  areaServed: "Lucknow and Uttar Pradesh",
  sameAs: [
    SDS_COMPANY.socials.facebook,
    SDS_COMPANY.socials.instagram,
    SDS_COMPANY.socials.youtube,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen w-full overflow-x-hidden flex flex-col bg-sds-dark text-sds-light antialiased selection:bg-sds-yellow selection:text-sds-black">
        <SdsHeader />
        <main className="flex-1 w-full overflow-x-hidden">{children}</main>
        <SdsFooter />
        <SdsFloatingActions />
        <SdsBookNowModal />
      </body>
    </html>
  );
}
