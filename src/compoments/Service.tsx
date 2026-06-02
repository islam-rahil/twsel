import ServiceCard from "./ServiceCard";

const services = [
  {
    title: "Fret Aérien",
    description:
      "Livraisons internationales express. Idéal pour vos envois urgents et marchandises à haute valeur ajoutée.",
    image: "/avion.png",
    icon: "/avionicon.png",
  },
  {
    title: "Fret Maritime",
    description:
      "Transport conteneurisé FCL et LCL. La solution économique pour vos volumes importants à l'international.",
    image: "/bateux.png",
    icon: "/bateuxicon.png",
  },
  {
    title: "Transport Terrestre",
    description:
      "Distribution nationale sur les 58 wilayas. Tournées optimisées et livraison de bout en bout.",
    image: "/camion.png",
    icon: "/camionicon.png",
  },
];

export default function()
{
    return(
        <>
         <section className="flex flex-col justify-center items-center mt-10 sm:mt-60 gap-10 " >
            <div className="flex flex-col justify-center items-center max-w-5xl">
                <span className="text-[#F5AA32] bg-[#F3F1FF] py-2 px-4 rounded-[10%]">Nos Services</span>
                <h1 className="text-4xl sm:text-6xl text-center font-bold text-[#142335] mt-4 mx-2 sm:mx-0">Du transport de marchandises à l’entreposage,
                  <span className="text-[#F5AA32]">
                    nous offrons un accompagnement inégalé.
                  </span>
                </h1>
            </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-5 max-w-5xl w-full">
    {services.map((service, index) => (
      <ServiceCard key={index} {...service} />
    ))}
  </div>

         </section>
        
        </>
    );
}