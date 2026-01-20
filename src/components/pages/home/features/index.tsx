import FeaturesCard from "./card";
import CareIcon from "./icons/care";
import CompassionIcon from "./icons/compassion";
import DiagnosisIcon from "./icons/diagnosis";
import PersonalizedIcon from "./icons/personalised";

export default function FeaturesComponent() {
  return (
    <div className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-28">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        <FeaturesCard
          title="Expert Care"
          description="Experienced orthopedic specialists who focus on what truly matters — your comfort, safety, and recovery."
          icon={<CareIcon />}
        />
        <FeaturesCard
          title="Clear Diagnosis"
          description="Modern diagnostic tools that help us understand your condition quickly and explain it clearly."
          icon={<DiagnosisIcon />}
        />
        <FeaturesCard
          title="Personalized Treatment"
          description="No one-size-fits-all care. Every treatment plan is tailored to your body, needs, and lifestyle."
          icon={<PersonalizedIcon />}
        />
        <FeaturesCard
          title="Compassion First"
          description="We treat you with patience, respect, and empathy — because healing starts with feeling understood."
          icon={<CompassionIcon />}
        />
      </div>
    </div>
  );
}
