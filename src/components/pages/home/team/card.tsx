import Image from "next/image";

export default function TeamCard({ name, role, image, imgAlt, extra }: { name: string, role: string, image: string, imgAlt: string, extra?:string }) {
    return <div className="flex flex-col rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
    <div className="relative w-full aspect-square bg-gray-200">
      <Image
        src={image}
        alt={imgAlt}
        fill
        className="object-cover object-top"
      />
    </div>
    <div className="bg-orange-500 text-white p-4 text-center rounded-b-lg h-full">
      <h3 className="font-bold text-lg">{name}</h3>
      <p className="text-xs md:text-sm">{role}</p>
      {extra && <p className="text-xs md:text-sm">{extra}</p>}
    </div>
  </div>
}