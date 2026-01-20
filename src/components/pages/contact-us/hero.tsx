export default function HeroComponent() {
  return (
    <div className="bg-[url('/hero.jpg')] bg-cover lg:bg-top bg-position-[70%_20%] bg-no-repeat relative text-white max-sm:min-h-[40vh] min-h-[60vh] flex items-center">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 w-full">
        <div className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-28 space-y-4 md:space-y-6">
          <h1 className="text-5xl lg:text-6xl xl:text-[68px] font-semibold tracking-tight leading-tight text-center">
            Contact Us
          </h1>
        </div>
      </div>
    </div>
  );
}
