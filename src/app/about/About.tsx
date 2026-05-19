import Footer from "@/src/compoments/Footer";
import AlgeriaMap from "@/src/compoments/map";
import Navbar from "@/src/compoments/Navbar";
import Valeur from "@/src/compoments/Valeur";

export default function Home() {
  return (
    <>
      <Navbar />
      <section className="mt-30 flex flex-col sm:flex-row items-center justify-evenly gap-8 px-6">
       <div className="flex flex-col items-start justify-center max-w-xl gap-6 p-4">
          <span className="text-sm uppercase tracking-widest text-[#F5AA32] font-semibold">
            Notre couverture nationale
          </span>

          <h1 className="text-4xl lg:text-5xl text-[#1a1f3a] font-bold leading-tight">
            Une société de logistique <br />
            présente dans plus de <span className="text-[#F5AA32]">55 wilayas .</span>
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed">
            De l'extrême nord aux confins du Sahara, nous livrons là où nos clients en ont besoin. Notre réseau de bureaux maille le territoire algérien pour garantir des délais maîtrisés et un service de proximité.
          </p>

          <div className="grid grid-cols-3 gap-6 w-full pt-4 border-t border-gray-200">
            <div>
              <div className="text-3xl font-bold text-[#F5AA32]">40+</div>
              <div className="text-sm text-gray-500">Wilayas couvertes</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F5AA32]">XX</div>
              <div className="text-sm text-gray-500">Bureaux actifs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F5AA32]">24h</div>
              <div className="text-sm text-gray-500">Délai moyen</div>
            </div>
          </div>

          <button className="mt-2 px-6 py-3 bg-[#F5AA32] text-white font-semibold rounded-lg hover:bg-[#d88f1a] transition">
            Découvrir notre réseau
          </button>
        </div>
        <AlgeriaMap />
      </section>
      <Valeur/>
      <Footer/>
    </>
  );
}