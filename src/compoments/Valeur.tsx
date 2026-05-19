import {
  ShieldCheck,
  MapPin,
  Zap,
  Eye,
  Handshake,
  Truck,
} from "lucide-react";
import ValueCard from "./ValeurCard";

const valeurs = [
  {
    icon: ShieldCheck,
    title: "Fiabilité",
    description:
      "Vos marchandises arrivent à destination, intactes et dans les délais. Nos engagements ne se négocient pas.",
  },
  {
    icon: MapPin,
    title: "Proximité",
    description:
      "Présents dans plus de 40 wilayas, nous sommes là où vos clients se trouvent — pas à distance, mais sur le terrain.",
  },
  {
    icon: Zap,
    title: "Réactivité",
    description:
      "Une demande, une réponse. Nos équipes prennent en charge vos envois sans délai administratif inutile.",
  },
  {
    icon: Eye,
    title: "Transparence",
    description:
      "Suivi en temps réel, communication claire, tarification sans surprise. Vous savez où va votre colis et combien il coûte.",
  },
  {
    icon: Handshake,
    title: "Engagement",
    description:
      "Nos clients ne sont pas des numéros. Chaque livraison porte la responsabilité de toute notre équipe.",
  },
  {
    icon: Truck,
    title: "Excellence opérationnelle",
    description:
      "Une flotte maîtrisée, des processus rodés, une logistique pensée pour le terrain algérien — du Nord au Grand Sud.",
  },
];

export default function Valeur() {
  return (
    <section className="py-4 px-6 mt-20 bg-gray-50 sm:mt60">
      <div className="max-w-6xl  mx-auto">
        {/* En-tête de section */}
        <div className="text-center mb-14">
          <span className="text-sm uppercase tracking-widest text-[#F5AA32] font-semibold">
            Nos valeurs
          </span>
          <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#1a1f3a]">
            Ce qui guide chacune de nos livraisons
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Plus qu'une promesse marketing, nos valeurs sont les règles de
            fonctionnement quotidiennes de toutes nos équipes.
          </p>
        </div>

        {/* Grille de valeurs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-5">
          {valeurs.map((v) => (
            <ValueCard
              key={v.title}
              icon={v.icon}
              title={v.title}
              description={v.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}