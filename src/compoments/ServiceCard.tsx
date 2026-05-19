// components/ServiceCard.tsx
import Image from "next/image";

type ServiceCardProps = {
  title: string;
  description: string;
  image: string;
  icon: string;
};

export default function ServiceCard({ title, description, image, icon }: ServiceCardProps) {
  return (
    <div className="group flex flex-col cursor-pointer w-full">
      <div className="relative overflow-hidden rounded-2xl aspect-[373/260]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute -bottom-5 right-3 sm:-bottom-6 sm:right-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-lg flex items-center justify-center ring-4 ring-white">
          <Image
            src={icon}
            alt=""
            width={80}
            height={80}
            className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 mt-8 sm:mt-10 px-1">
        <h2 className="text-xl sm:text-2xl font-bold text-[#142335] group-hover:text-[#1a3a5c] transition-colors">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-[#142335]/70 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}