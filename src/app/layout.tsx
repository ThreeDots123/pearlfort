import type { Metadata } from "next";
import "./globals.css";
import { montserrat, wrightSans } from "@/assets/fonts";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: {
    default: "Pearl Fort Hospital - Expert Orthopedic Care in Enugu, Nigeria",
    template: "%s | Pearl Fort Hospital",
  },
  description:
    "Expert orthopedic care for bones, joints, and movement. Pearl Fort Hospital provides personalized treatment for joint pain, fractures, sports injuries, and spine conditions in Enugu, Nigeria.",
  keywords: [
    "orthopedic hospital",
    "orthopedic care",
    "Enugu Nigeria",
    "bone specialist",
    "joint pain treatment",
    "fracture care",
    "sports injury",
    "spine specialist",
    "orthopedic surgeon",
    "physiotherapy",
    "Pearl Fort Hospital",
  ],
  authors: [{ name: "Pearl Fort Hospital" }],
  creator: "Pearl Fort Hospital",
  publisher: "Pearl Fort Hospital",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://pearlforthospital.com"), // Update with actual domain
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://pearlforthospital.com", // Update with actual domain
    siteName: "Pearl Fort Hospital",
    title: "Pearl Fort Hospital - Expert Orthopedic Care in Enugu, Nigeria",
    description:
      "Expert orthopedic care for bones, joints, and movement. Personalized treatment for joint pain, fractures, sports injuries, and spine conditions.",
    images: [
      {
        url: "/hero.jpg", // Update with actual OG image if available
        width: 1200,
        height: 630,
        alt: "Pearl Fort Hospital - Expert Orthopedic Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pearl Fort Hospital - Expert Orthopedic Care",
    description:
      "Expert orthopedic care for bones, joints, and movement in Enugu, Nigeria.",
    images: ["/hero.jpg"], // Update with actual Twitter image if available
  },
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
  verification: {
    // Add verification codes when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${wrightSans.variable} font-body antialiased`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
