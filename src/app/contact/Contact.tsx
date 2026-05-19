"use client";
import Navbar from "../../compoments/Navbar";
import ContactForm from "../../compoments/ContactForm";
import Footer from "../../compoments/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="mt-24 sm:mt-28 md:mt-32 px-4 sm:px-6 md:px-10 lg:px-16 pb-16 md:pb-24">
        <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Colonne gauche : titre + texte + map */}
          <div className="flex flex-col text-c items-center lg:items-center text-center lg:text-left">
            <h1 className="font-semibold text-[#F5AA32] text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight">
              Contactez nous
            </h1>

            <p className="text-center sm:text-lg md:text-xl lg:text-2xl font-medium my-6 sm:my-8 lg:my-10 text-[#142335]/80 max-w-2xl">
              Pour prendre contact avec nous, laissez-nous un message en
              remplissant ce formulaire. Nous vous répondrons dans les plus
              brefs délais.
            </p>

            {/* Map responsive avec aspect ratio */}
            <div className="w-full rounded-lg overflow-hidden shadow-lg aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.51600154937!2d3.027536676268281!3d36.75818697006603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb210e6c058bd%3A0x2b6a31ba65217cb4!2s11%20Chem.%20de%20Val%20d&#39;Hydra%2C%20El%20Biar!5e0!3m2!1sfr!2sdz!4v1779187080147!5m2!1sfr!2sdz"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                title="Localisation AMS Groupe"
              />
            </div>
          </div>

          {/* Colonne droite : formulaire (sticky en desktop) */}
          <div className="w-full lg:sticky lg:top-24">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}