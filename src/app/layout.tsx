import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Dangal Gym | Transform Your Body. Transform Your Life.',
  description: 'Hyderabad\'s Premier Fitness Destination in Mehdipatnam. Offering modern equipment, expert trainers, and personalized programs for weight loss, muscle building, and overall wellness.',
  keywords: ["Gym in Hyderabad, Best Gym in Mehdipatnam, Fitness Center Hyderabad, Personal Trainer Hyderabad, Dangal Gym, weight loss, muscle building, fitness programs, Hyderabad fitness"],
  openGraph: {
    "title": "Dangal Gym | Hyderabad's Premier Fitness Destination",
    "description": "Hyderabad's Premier Fitness Destination in Mehdipatnam. Offering modern equipment, expert trainers, and personalized programs for weight loss, muscle building, and overall wellness.",
    "url": "https://dangal-gym.com",
    "siteName": "Dangal Gym",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/woman-training-gym_23-2148024297.jpg",
        "alt": "Dangal Gym Interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Dangal Gym | Hyderabad's Premier Fitness Destination",
    "description": "Hyderabad's Premier Fitness Destination in Mehdipatnam. Offering modern equipment, expert trainers, and personalized programs for weight loss, muscle building, and overall wellness.",
    "images": [
      "http://img.b2bpic.net/free-photo/woman-training-gym_23-2148024297.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
