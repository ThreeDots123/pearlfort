import Image from "next/image";
import WhyComeToUsReason from "./reason";

export default function WhyComeToUsComponent() {
  return (
    <div className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-18">
      <div className="flex items-center justify-between gap-10 max-lg:flex-col-reverse max-lg:items-start">
        <Image
          src="/why-choose-us.jpg"
          alt="Why Come to Us"
          width={596}
          height={528}
          className="rounded-2xl mx-auto"
        />
        <div className="max-w-lg mx-auto">
          <h2 className="text-4xl font-heading font-semibold">
            Why people <span className="text-[#110EF8]">come</span> to Us
          </h2>

          <p className="mt-3 text-sm">
            We are dedicated to getting you back to the activities, the people,
            and the life you love. People come to us when:
          </p>

          <div className="mt-5 space-y-3">
            <WhyComeToUsReason reason="Walking has become painful or difficult" />
            <WhyComeToUsReason reason="Joint pain is affecting work or daily life" />
            <WhyComeToUsReason reason="An accident or injury needs proper care" />
            <WhyComeToUsReason reason="Movement feels limited, stiff, or uncertain" />
            <WhyComeToUsReason reason="A loved one needs orthopedic support" />
          </div>
        </div>
      </div>
    </div>
  );
}
