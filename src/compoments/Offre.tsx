import React from "react";
import Image from "next/image";
import Link from "next/link";

const sectionBg: React.CSSProperties = {
  backgroundImage: "url('/Background.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

const cardImageBg: React.CSSProperties = {
  backgroundImage: "url('/Background2.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

const features = [
  {
    icon: "/a1.png",
    title: "Innovation technologique",
    description:
      "Des solutions logistiques modernes pensées pour optimiser vos flux et accélérer votre croissance.",
  },
  {
    icon: "/a2.png",
    title: "Expertise locale",
    description:
      "Une connaissance approfondie du marché algérien et des spécificités industrielles régionales.",
  },
  {
    icon: "/a3.png",
    title: "Performance durable",
    description:
      "Un engagement quotidien envers la fiabilité, la qualité et la satisfaction de nos partenaires.",
  },
];

export default function Offre() {
  return (
    <section
      style={sectionBg}
      className="mt-24 sm:mt-32 md:mt-40 lg:mt-48 w-full min-h-[500px] sm:min-h-[700px] lg:min-h-[926px] flex items-center flex-col justify-center px-4 sm:px-6 md:px-10 lg:px-16 py-12"
    >
      {/* Card principale (chevauche le haut sur desktop) */}
      <div className="relative lg:-mt-40 xl:-mt-56 w-full max-w-7xl bg-[#F8F7FF] rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Texte */}
          <div className="flex flex-col justify-center items-start flex-1 w-full">
            <span className="text-xs sm:text-sm text-[#F5AA32] uppercase tracking-wider mb-3">
              About us
            </span>
            <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1]">
              Logistique l&apos;avenir de la technologie{" "}
              <span className="text-[#F5AA32]">commence avec nous.</span>
            </h1>
            <Link href="/about" className="py-3 px-2 mt-10 rounded-lg text-white bg-[#F5AA32] hover:bg-[#de9a2d] transition duration-500 hover:text-white/70">
            En Savoir Plus
            </Link>
          </div>

          {/* Image / visuel */}
          <div
            style={cardImageBg}
            className="w-full lg:w-[400px] xl:w-[450px] h-[240px] sm:h-[320px] md:h-[400px] lg:h-[450px] rounded-2xl flex-shrink-0"
            role="img"
            aria-label="Illustration"
          />
        </div>
      </div>

      {/* Grid des 3 features */}
      <div className="w-full max-w-7xl mt-10 sm:mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {features.map((item, i) => (
          <div
            key={i}
            className="flex flex-col justify-start items-start w-full min-h-[280px] p-6 sm:p-8 md:p-10 rounded-2xl bg-[#F8F7FF] hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white mb-4 sm:mb-6">
              <Image
                src={item.icon}
                alt={item.title}
                width={80}
                height={80}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#0E0E0E] mb-2 sm:mb-3">
              {item.title}
            </h3>
            <p className="text-sm sm:text-base text-[#0E0E0E]/70 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}