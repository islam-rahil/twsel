"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../compoments/Navbar";
import Footer from "../compoments/Footer";
import Service from "../compoments/Service";
import Offre from "../compoments/Offre";
import Contactus from "../compoments/Contactus";

const BRAND = {
  orange: "#F39C12",
};

export default function Hero() {
  return (
    <>
      <Navbar />

      <section className="relative bg-transparent  mt-10 sm:mt-16 md:mt-24 lg:mt-32 xl:mt-40">
        {/* Courbe orange en arrière-plan */}
        <Image
          src="/twsel-header-2.png"
          alt=""
          width={1920}
          height={584}
          sizes="100vw"
          className="absolute inset-x-0 bottom-0 sm:-bottom-20 md:-bottom-40 lg:-bottom-[280px] xl:-bottom-[320px] w-full h-auto z-0 pointer-events-none select-none"
          aria-hidden="true"
          priority
        />

        {/* Contenu */}
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 py-8 sm:py-12 md:py-6 lg:py-10 xl:py-16">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-10 lg:gap-12 items-center justify-between">

            {/* Flotte de véhicules */}
            <div className="order-2 md:order-1 relative flex justify-center w-full">
              <Image
                src="/twsel-header.png"
                alt="Flotte TWSEL Express — camion, fourgon et scooter"
                width={1200}
                height={675}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full max-w-[460px] sm:max-w-[560px] md:max-w-none h-auto object-contain"
                priority
              />
            </div>

            {/* Texte + CTAs */}
            <div className="order-1 md:order-2 flex flex-col items-start text-left w-full">
              <h1 className="text-[2rem] xs:text-[2.4rem] sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl leading-[1.05] font-bold text-[#142335] tracking-tight">
                Élever le
                <br />
                monde de la{" "}
                <br />
                <span style={{ color: BRAND.orange }}>logistique.</span>
              </h1>

              <p className="mt-4 md:mt-5 lg:mt-6 text-sm sm:text-base lg:text-lg text-[#142335] max-w-md leading-relaxed">
                Nous établissons la norme en matière de transport de marchandises d'un point A à un point B.
              </p>

              <div className="mt-6 sm:mt-7 md:mt-8 lg:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 w-full">

                {/* CTA principal */}
                <Link
                  href="/InscrivezVous"
                  className="relative inline-block text-sm md:text-base font-semibold pb-1 transition-opacity hover:opacity-80 self-start sm:self-auto"
                  style={{ color: BRAND.orange }}
                >
                  InscrivezVous
                  <span
                    className="absolute left-0 -bottom-0.5 w-full h-[2px] rounded-full"
                    style={{ background: BRAND.orange }}
                  />
                </Link>

                {/* CTA téléphone */}
                <Link
                  href="tel:+213770706246"
                  className="flex items-center gap-3 group min-w-0"
                >
                  <span className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-white/20 transition-colors shrink-0">
                    <svg
                      className="w-4 h-4 md:w-5 md:h-5 text-[#142335] group-hover:text-[#F39C12] transition-colors"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>

                  <span className="text-xs sm:text-sm text-[#142335] hover:text-[#F39C12] transition-colors min-w-0">
                    Call us:{" "}
                    <span className="font-semibold whitespace-nowrap">
                      +213 770 70 62 46
                    </span>
                  </span>
                </Link>
              </div>
            </div>
            
          </div>
                          

        </div>
        
      </section>

      <Service />
      <Offre/>
      <Contactus/>
      <Footer />
    </>
  );
}