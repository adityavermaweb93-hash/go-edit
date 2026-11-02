import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://udsounds.in"),
  title: "UD Sounds | Professional Sound System Rental & Church Audio Workshops",
  description:
    "Official website for UD Sounds. Premier live sound system rentals, custom flight cases, live audio engineering, and 2-Day Church Sound System Management Workshops across Nagaland.",
  keywords: [
    "UD Sounds",
    "sound system rental Nagaland",
    "church sound workshop",
    "basic sound system management",
    "Dimapur live audio",
    "Medziphema sound workshop",
    "Kohima sound rental",
    "Yamaha TF3 mixer",
    "custom flight cases",
  ],
  authors: [{ name: "UD Sounds" }],
  openGraph: {
    title: "UD Sounds | Professional Sound System Rental & Church Audio Workshops",
    description:
      "Premier sound system rentals, custom flight cases, and specialized church sound management workshops in Dimapur, Medziphema & Kohima, Nagaland.",
    url: "https://udsounds.in",
    siteName: "UD Sounds",
    images: [
      {
        url: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
        width: 1200,
        height: 630,
        alt: "UD Sounds live sound reinforcement at Town Baptist Church Youth Golden Jubilee Concert",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UD Sounds | Professional Live Sound & Audio Workshops",
    description: "Live sound system rentals, custom flight cases, and church audio workshops in Nagaland.",
    images: ["/media/gallery/town-baptist-youth-golden-jubilee.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/media/logo/ud-sounds-logo.jpg" />
      </head>
      <body className="bg-[#08090d] text-zinc-100 antialiased selection:bg-sky-500 selection:text-black overflow-x-hidden w-full max-w-[100vw]">
        <Navbar />
        <main className="min-h-screen overflow-x-hidden w-full max-w-[100vw]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
