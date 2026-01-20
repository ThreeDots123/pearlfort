"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import Link from "next/link";

export default function Footer() {
  const router = useRouter();
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerHeight = 80; // Approximate header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    } else {
      router.push("/");
    }
  };
  return (
    <div className="w-full bg-[#110EF8] text-white">
      <div className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:py-18">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-white">
          <div className="space-y-4 col-span-2">
            <Image src="/logo-alt.svg" alt="Logo" width={150} height={150} />
            <p className="leading-relaxed text-sm">
              Expert care for bones, joints, and movement - delivered with
              skill, empathy, and integrity, helping you get back to living
              fully
            </p>
          </div>
          <div className="flex gap-10 col-span-2 max-lg:flex-col lg:justify-end max-lg:mt-10">
            <div className="space-y-4 flex-1">
              <h3 className="text-2xl font-bold font-heading">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => handleSmoothScroll(e, "home")}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleSmoothScroll(e, "about")}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    href="#what-we-treat"
                    onClick={(e) => handleSmoothScroll(e, "what-we-treat")}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    What we treat
                  </a>
                </li>
                <li>
                  <a
                    href="#faqs"
                    onClick={(e) => handleSmoothScroll(e, "faqs")}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4 flex-1">
              <h3 className="text-2xl font-bold font-heading">Get in touch</h3>
              <ul className="space-y-4">
                <p>
                  No 13, Ezillo Street, Independence Layout, Enugu, Nigeria.
                </p>
                <Button className="w-full py-5" asChild>
                  <Link href="/contact-us">Contact us</Link>
                </Button>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black bg-opacity-40 max-lg:mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center">
          <p className="text-white text-xs md:text-sm">
            © 2026. Pearl Fort. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
