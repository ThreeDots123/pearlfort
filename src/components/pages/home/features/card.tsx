import CareIcon from "./icons/care";

export default function FeaturesCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-[#EFF7FF] rounded-3xl p-6 md:p-8 text-black space-y-4 md:space-y-5 w-full text-center h-full">
      <div className="mx-auto w-fit">{icon}</div>
      <h2 className="text-xl md:text-2xl font-medium font-heading">{title}</h2>
      <p className="text-sm md:text-base">{description}</p>
    </div>
  );
}
