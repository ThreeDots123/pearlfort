import TreatmentOpt from "./treatment-opt";

export default function WhatWeTreat() {
  return (
    <div
      id="what-we-treat"
      className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-18"
    >
      <h2 className="text-4xl font-heading font-semibold text-center mb-6 lg:mb-10">
        What We <span className="text-[#110EF8]">Treat</span>
      </h2>

      <p className="text-sm">
        At Pearl Fort, we treat bone, joint, muscle, and spine conditions with
        precision, compassion, and modern medical expertise. Whether you're
        dealing with chronic pain, a sports injury, or mobility issues, our
        specialists are here to guide your recovery every step of the way.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8 mt-8">
        <TreatmentOpt opt="Deformity correction" />
        <TreatmentOpt opt="Joint pain and arthritis" />
        <TreatmentOpt opt="Back and spine disorders" />
        <TreatmentOpt opt="Knee, hip, and shoulder problems" />
        <TreatmentOpt opt="Sports and activity-related injuries" />
        <TreatmentOpt opt="Physiotherapy services" />
        <TreatmentOpt opt="Post-accident and post-surgery rehabilitation" />
        <TreatmentOpt opt="Ligament and tendon injuries" />
        <TreatmentOpt opt="Fractures and trauma care" />
      </div>
    </div>
  );
}
