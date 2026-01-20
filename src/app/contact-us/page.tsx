import type { Metadata } from "next";
import ContactUsComponent from "@/components/pages/contact-us";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Pearl Fort Hospital. Contact us via email, phone, or visit us at No 13, Ezillo Street, Independence Layout, Enugu, Nigeria. We're available 24/7.",
  keywords: [
    "contact Pearl Fort Hospital",
    "orthopedic hospital contact",
    "Enugu hospital",
    "hospital phone number",
    "hospital address Enugu",
  ],
  openGraph: {
    title: "Contact Us - Pearl Fort Hospital",
    description:
      "Get in touch with Pearl Fort Hospital. We're available 24/7 to help with your orthopedic care needs.",
    url: "https://pearlforthospital.com/contact-us",
  },
};

export default function ContactUsPage() {
  return <ContactUsComponent />;
}
