"use client";
import Navbar from "../../compoments/Navbar";
import Footer from "../../compoments/Footer";
import Image from "next/image";
import Link from "next/link";
 
const services = [
  {
    num: "01",
    title: "Livraison 55 wilayas",
    description:
      "Livraison à domicile Express 24h grâce à notre flotte dédiée et nos tournées optimisées. Réseau de 55 points Stopdesk pour retrait sans contrainte d'horaire. Jusqu'à 48-72h max pour les wilayas les plus éloignées.",
    highlight: true,
  },
  {
    num: "02",
    title: "Inscription e-commerçant & suivi intégral",
    description:
      "Créez votre compte e-commerçant en ligne. Suivi intégral en partenariat avec ECOTRACK : ajout facile de colis, tracking temps réel, notifications automatiques à chaque étape.",
  },
  {
    num: "03",
    title: "Confirmation de commande",
    description:
      "Confirmation instantanée et gratuite par SMS & e-mail dès le dépôt de vos colis. Garantie de traçabilité de la prise en charge jusqu'à la livraison.",
  },
  {
    num: "04",
    title: "Stockage sécurisé",
    description:
      "Gratuit dès l'envoi de 20 colis. 10 colis stockés offerts pour chaque tranche de 20 envoyés. Entrepôts sécurisés avec vidéosurveillance et contrôle d'accès.",
  },
  {
    num: "05",
    title: "Emballage professionnel",
    description:
      "Matériaux haute résistance et calage anti-choc pour protéger vos colis. Tarif : 50 DA par colis.",
  },
  {
    num: "06",
    title: "Service client réactif",
    description:
      "Équipe dédiée du samedi au jeudi, de 8h30 à 17h30. Prise en charge rapide de vos questions, retours et litiges.",
  },
  {
    num: "07",
    title: "Service de ramassage",
    description:
      "Gratuit à partir de 10 colis/jour à Kouba et environs (rayon 5 km). Gratuit à partir de 20 colis/jour partout ailleurs à Alger.",
  },
  {
    num: "08",
    title: "Suivi complet des commandes",
    description:
      "Tableau de bord en ligne ECOTRACK. Alertes de livraison et rapports exportables pour piloter votre activité.",
  },
  {
    num: "09",
    title: "Paiement & commission",
    description:
      "Zéro commission sur vos envois. Vous récupérez vos paiements 48h après la réception et le paiement du colis par votre client.",
  },
  {
    num: "10",
    title: "Appels agents & qualité",
    description:
      "Appels gratuits de nos agents pour maximiser la satisfaction et réduire les retours. Tarifs livraison applicables de 0,5 à 5 kg. Au-delà : 70 DA HT par kg supplémentaire.",
  },
];
 
const includedServices = [
  "Confirmation instantanée : gratuite",
  "Stockage : gratuit dès 20 colis",
  "Emballage professionnel : 50 DA / colis",
  "Suivi ECOTRACK en temps réel : gratuit",
  "Appel de nos agents : gratuit",
  "Zéro commission sur vos envois",
];



export default function Home()
{
    return (
    <>
      <Navbar />
 
      {/* HERO */}
      <section className="mt-24 sm:mt-28 md:mt-32 px-4 sm:px-6 md:px-10 lg:px-16 pb-12 md:pb-20">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          <span className="text-xs sm:text-sm text-[#F5AA32] uppercase tracking-wider mb-4">
            Nos services
          </span>
          <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] text-[#142335]">
            Offre de <span className="text-[#F5AA32]">service</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[#142335]/70 mt-6 max-w-3xl">
            TWSEL Express Logistics accompagne les e-commerçants dans toute
            l&apos;Algérie avec une solution de livraison rapide, fiable et
            transparente — pensée pour votre croissance.
          </p>
 
          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12 w-full max-w-4xl">
            {[
              { value: "55", label: "Wilayas couvertes" },
              { value: "24h", label: "Livraison express" },
              { value: "0%", label: "Commission" },
              { value: "48h", label: "Délai de paiement" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center p-4 sm:p-6 rounded-2xl bg-[#F8F7FF]"
              >
                <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5AA32]">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-[#142335]/70 mt-1 sm:mt-2 text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* SERVICES GRID */}
      <section className="px-4 sm:px-6 md:px-10 lg:px-16 py-12 md:py-20 bg-[#F8F7FF]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-10 md:mb-16">
            <span className="text-xs sm:text-sm text-[#F5AA32] uppercase tracking-wider mb-3">
              Ce que nous offrons
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl text-[#142335] leading-tight">
              10 services pensés pour <br className="hidden sm:block" />
              les e-commerçants
            </h2>
          </div>
 
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {services.map((service) => (
              <article
                key={service.num}
                className={`group flex flex-col p-6 sm:p-8 rounded-2xl bg-white hover:shadow-xl transition-all duration-300 ${
                  service.highlight ? "lg:col-span-2 lg:row-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-[#F5AA32]/30 group-hover:text-[#F5AA32] transition-colors">
                    {service.num}
                  </span>
                  
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#142335] mb-3">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-[#142335]/70 leading-relaxed">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
 
      {/* SERVICES INCLUS */}
      <section className="px-4 sm:px-6 md:px-10 lg:px-16 py-12 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="text-xs sm:text-sm text-[#F5AA32] uppercase tracking-wider mb-3 block">
              Offre de base
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl text-[#142335] leading-tight mb-4 sm:mb-6">
              Tout ce qui est inclus, <span className="text-[#F5AA32]">gratuitement</span>
            </h2>
            <p className="text-base sm:text-lg text-[#142335]/70 leading-relaxed">
              Notre offre de base intègre tous les services essentiels pour
              que vous puissiez vous concentrer sur votre activité, sans
              mauvaise surprise.
            </p>
          </div>
 
          <div className="bg-[#142335] rounded-2xl p-6 sm:p-8 md:p-10">
            <ul className="flex flex-col gap-4">
              {includedServices.map((item, i) => (
                <li key={i} className="flex items-start gap-3 sm:gap-4">
                  <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F5AA32] flex items-center justify-center mt-0.5">
                    <svg
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span className="text-sm sm:text-base md:text-lg text-white">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
 
      {/* CTA */}
      <section className="px-4 sm:px-6 md:px-10 lg:px-16 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto bg-[#F5AA32] rounded-2xl p-8 sm:p-10 md:p-16 text-center flex flex-col items-center">
          <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight max-w-3xl">
            Prêt à livrer plus vite, plus loin&nbsp;?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mt-4 sm:mt-6 max-w-2xl">
            Créez votre compte e-commerçant en quelques minutes et
            bénéficiez de l&apos;ensemble de nos services.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10 w-full sm:w-auto">
            <Link
              href="/contact"
              className="inline-flex justify-center items-center bg-[#142335] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl text-sm sm:text-base font-semibold hover:bg-[#142335]/90 transition-colors"
            >
              Nous contacter
            </Link>
            <a
              href="tel:+213770706246"
              className="inline-flex justify-center items-center bg-white text-[#142335] px-6 py-3 sm:px-8 sm:py-4 rounded-xl text-sm sm:text-base font-semibold hover:bg-white/90 transition-colors"
            >
              +213 (0) 770 70 62 46
            </a>
          </div>
        </div>
      </section>
 
      <Footer />
    </>
  );
}