import { Button } from "@/components/ui/button";
import DocIcon from "./doc-icon";
import Link from "next/link";

export default function HeroComponent() {
  return (
    <div
      id="home"
      className="bg-[url('/hero.jpg')] bg-cover lg:bg-top bg-position-[70%_20%] bg-no-repeat relative text-white max-sm:min-h-[70vh] min-h-[90vh] flex items-center"
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 w-full">
        <div className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-28 space-y-4 md:space-y-6">
          <div className="flex flex-col gap-1 md:gap-2 font-heading">
            <h1 className="text-5xl lg:text-6xl xl:text-[68px] font-semibold tracking-tight leading-tight">
              Move Better.
            </h1>
            <h3 className="text-5xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[68px] font-semibold tracking-tight leading-tight">
              Live Without Pain.
            </h3>
          </div>

          <p className="text-sm sm:text-lg md:text-xl lg:text-xl font-normal tracking-tight max-w-2xl leading-relaxed">
            Pain, injury, or limited mobility shouldn't hold you back. Our
            Orthopedic specialists focus on helping you move comfortably,
            confidently, and independently again.
          </p>

          <Button className="px-5! py-6 font-semibold mt-3 w-full sm:w-auto max-w-52">
            <Link
              href="/contact-us"
              className="w-full flex items-center justify-center gap-2"
            >
              <DocIcon />
              Consult a specialist
            </Link>
          </Button>

          <div className="backdrop-blur-lg bg-black/10 border border-black/20 shadow-xl rounded-2xl p-4 sm:p-6 max-w-xl w-full flex flex-row justify-between gap-4 sm:gap-6 mt-6 md:mt-9">
            <div className="text-center sm:text-left">
              <h4 className="text-3xl sm:text-4xl font-semibold">100+</h4>
              <p className="text-sm sm:text-base">Patients Treated</p>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-3xl sm:text-4xl font-semibold">50+</h4>
              <p className="text-sm sm:text-base">Expert Doctors</p>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-3xl sm:text-4xl font-semibold">98%</h4>
              <p className="text-sm sm:text-base">Satisfied Rates</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
