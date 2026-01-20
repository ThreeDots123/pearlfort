"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NavigationComponent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerHeight = headerRef.current?.offsetHeight || 0;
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
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node) &&
        isMenuOpen
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="md:absolute md:top-0 md:left-0 md:right-0 md:z-50 md:bg-transparent bg-white sticky top-0 z-50"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-4 sm:py-7">
        <a href="#">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Logo" width={120} height={120} />
          </div>
        </a>
        <div className="text-white flex items-center gap-6 text-lg font-normal max-md:hidden font-heading">
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, "home")}
            className="hover:text-primary"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => handleSmoothScroll(e, "about")}
            className="hover:text-primary"
          >
            About us
          </a>
          <a
            href="#what-we-treat"
            onClick={(e) => handleSmoothScroll(e, "what-we-treat")}
            className="hover:text-primary"
          >
            What we treat
          </a>
          <a
            href="#faqs"
            onClick={(e) => handleSmoothScroll(e, "faqs")}
            className="hover:text-primary"
          >
            FAQs
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="/contact-us"
            data-slot="button"
            className="focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex shrink-0 items-center justify-center gap-2 font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([className*='size-'])]:size-4 border border-white text-white h-10 px-6 has-[&gt;svg]:px-4 rounded-lg text-base max-md:hidden"
          >
            Contact us
          </a>
          <button
            onClick={toggleMenu}
            className="md:hidden focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([className*='size-'])]:size-4 bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 border shadow-xs size-9"
            type="button"
            aria-haspopup="menu"
            aria-expanded={isMenuOpen}
            data-state={isMenuOpen ? "open" : "closed"}
          >
            <div className="relative w-6 h-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`lucide lucide-x absolute inset-0 transition-all duration-300 ${
                  isMenuOpen ? "rotate-0 opacity-100" : "rotate-90 opacity-0"
                }`}
                aria-hidden="true"
              >
                <path d="M18 6L6 18"></path>
                <path d="M6 6l12 12"></path>
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`lucide lucide-menu absolute inset-0 transition-all duration-300 ${
                  isMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                }`}
                aria-hidden="true"
              >
                <path d="M4 12h16"></path>
                <path d="M4 18h16"></path>
                <path d="M4 6h16"></path>
              </svg>
            </div>
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 py-6 space-y-2">
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, "home")}
            className={`group flex items-center gap-3 text-foreground hover:text-primary hover:bg-accent/50 font-heading text-base font-medium py-3.5 px-4 rounded-lg transition-all duration-200 ${
              isMenuOpen
                ? "translate-x-0 opacity-100"
                : "-translate-x-4 opacity-0"
            }`}
            style={{ transitionDelay: isMenuOpen ? "0.1s" : "0s" }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            <span>Home</span>
          </a>
          <a
            href="#about"
            onClick={(e) => handleSmoothScroll(e, "about")}
            className={`group flex items-center gap-3 text-foreground hover:text-primary hover:bg-accent/50 font-heading text-base font-medium py-3.5 px-4 rounded-lg transition-all duration-200 ${
              isMenuOpen
                ? "translate-x-0 opacity-100"
                : "-translate-x-4 opacity-0"
            }`}
            style={{ transitionDelay: isMenuOpen ? "0.15s" : "0s" }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            <span>About us</span>
          </a>
          <a
            href="#what-we-treat"
            onClick={(e) => handleSmoothScroll(e, "what-we-treat")}
            className={`group flex items-center gap-3 text-foreground hover:text-primary hover:bg-accent/50 font-heading text-base font-medium py-3.5 px-4 rounded-lg transition-all duration-200 ${
              isMenuOpen
                ? "translate-x-0 opacity-100"
                : "-translate-x-4 opacity-0"
            }`}
            style={{ transitionDelay: isMenuOpen ? "0.2s" : "0s" }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            <span>What we treat</span>
          </a>
          <a
            href="#faqs"
            onClick={(e) => handleSmoothScroll(e, "faqs")}
            className={`group flex items-center gap-3 text-foreground hover:text-primary hover:bg-accent/50 font-heading text-base font-medium py-3.5 px-4 rounded-lg transition-all duration-200 ${
              isMenuOpen
                ? "translate-x-0 opacity-100"
                : "-translate-x-4 opacity-0"
            }`}
            style={{ transitionDelay: isMenuOpen ? "0.25s" : "0s" }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            <span>FAQs</span>
          </a>
          <div className="pt-4 mt-4">
            <a
              href="/contact-us"
              className={`block transition-all duration-200 ${
                isMenuOpen
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-4 opacity-0"
              }`}
              style={{ transitionDelay: isMenuOpen ? "0.3s" : "0s" }}
              onClick={() => setIsMenuOpen(false)}
            >
              <button className="w-full focus-visible:border-ring focus-visible:ring-ring/50 inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 bg-black text-primary-foreground hover:bg-primary/90 h-12 px-6 rounded-lg text-base shadow-md hover:shadow-lg">
                Contact us
              </button>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
