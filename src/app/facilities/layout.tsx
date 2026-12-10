import type { Metadata } from "next";
import { DM_Sans, Palanquin, STIX_Two_Text } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const palanquin = Palanquin({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-palanquin",
  display: "swap",
});

const stixTwoText = STIX_Two_Text({
  subsets: ["latin"],
  variable: "--font-stix",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Facilities — Calvary Baptist Bible College & Seminary",
  description:
    "Explore the campus facilities, student life spaces, classrooms, chapel, dining, and recreation grounds.",
};

export default function FacilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${dmSans.variable} ${palanquin.variable} ${stixTwoText.variable} min-h-screen bg-white text-[#B98E2B]`}
      style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
    >
      {children}
    </div>
  );
}
