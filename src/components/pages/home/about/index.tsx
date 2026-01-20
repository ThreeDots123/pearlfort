export default function About() {
    return <div id="about" className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-18">
        <h2 className="text-4xl font-heading font-semibold text-center mb-6 lg:mb-10">
            About <span className="text-[#110EF8]">Us</span>
        </h2>
        <div className="bg-[#EFF7FF] rounded-sm p-6 md:p-8 text-black space-y-4 md:space-y-5 w-full h-full grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Left Column - Our Story */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-2xl font-bold text-[#FF9E0B] font-heading">Our Story</h3>
              <p className="text-base leading-relaxed text-gray-800">
                At Pearl Fort, we stand as a beacon of hope and healing in the realm of orthopedic care. Our journey
                began with a shared vision: to create a sanctuary where patients find not just treatment, but a pathway
                to restored strength and mobility.
              </p>
              <p className="text-base leading-relaxed text-gray-800">
                Every step we take is guided by compassion. We understand that each individual's journey towards
                wellness is unique, that's why our approach is deeply personalized, tailoring treatments to suit
                specific needs, ensuring comfort, and fostering trust.
              </p>
            </div>

            {/* Right Column - Vision & Approach */}
            <div className="lg:col-span-2 space-y-8">
              {/* Our Vision */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-[#FF9E0B] font-heading">Our Vision</h3>
                <p className="text-base leading-relaxed text-gray-800">
                  We envision to be the healthcare provider of choice be exceeding expectations through our commitment
                  to knowledge, continuous quality improvement and innovative solutions.
                </p>
              </div>

              {/* Our Approach */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-[#FF9E0B] font-heading">Our Approach</h3>
                <p className="text-base leading-relaxed text-gray-800">
                  We believe orthopedic care should be clear, supportive, and centered around the patient. From your
                  first consultation to full recovery, we focus on understanding your condition, explaining your
                  options, and helping you make informed decisions about your health.
                </p>
              </div>
            </div>
        </div>
    </div>
}