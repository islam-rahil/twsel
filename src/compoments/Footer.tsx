import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const pages = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ];

  const resources = [
    { label: "Fret Aérien", href: "/services" },
    { label: "Fret Maritime", href: "/services" },
    { label: "Transport Terrestre", href: "/services" },

  ];

  const socials = [
    { label: "LinkedIn", href: "https://linkedin.com"    , icon:"/social/x.png"     },
    { label: "Instagram", href: "https://instagram.com"  , icon:"/social/fb.png"    },
    { label: "Twitter / X", href: "https://twitter.com"  , icon:"/social/insta.png" },
    { label: "Facebook", href: "https://facebook.com"    , icon:"/social/link.png"  },
  ];

  return (
    <footer className="bg-[#0E0E0E] text-white w-full mt-24 sm:mt-32 md:mt-40 lg:mt-48">
      {/* Hero block — image + overlay text */}
      <div className="relative w-full overflow-hidden">
        <Image
          src="/footerhero.png"
          alt="Footer hero"
          width={1920}
          height={630}
          className="w-full h-[280px] sm:h-[360px] md:h-[480px] lg:h-[560px] xl:h-[624px] object-cover"
          priority={false}
        />

        {/* Overlay text — positionné en absolu pour suivre l'image */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24">
          <h1 className="flex flex-col gap-1 sm:gap-2 leading-[1.1]">
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white">
              Prêt à franchir le pas ?
            </span>
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white/55">
              Obtenez votre devis des maintenant.
            </span>
          </h1>

          <Link
            href="/InscrivezVous"
            className="mt-5 sm:mt-6 md:mt-8 lg:mt-10 inline-flex w-fit text-black bg-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-xl text-sm md:text-base font-semibold hover:bg-white/90 transition-colors"
          >
            Ouvrir un compte
          </Link>
        </div>
      </div>

      {/* Columns */}
      <div className="px-6 sm:px-10 md:px-16 lg:px-24 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 md:gap-12">
          {/* Brand */}
          <div className="flex flex-col justify-between items-start gap-8 md:gap-16 max-w-xl sm:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-4 items-start">
              <Image
                src="/logo2.png"
                alt="Logo"
                width={150}
                height={53}
                priority
                className="h-auto w-[120px] sm:w-[140px] md:w-[150px]"
              />
              <h2 className="text-sm md:text-base text-white max-w-md">
                Tournez-vous vers Logistic pour un modèle Webflow haut de gamme conçu pour le transport de marchandises moderne.
              </h2>
            </div>
            <span className="hidden lg:block text-sm text-white/60">
              © This website is designed &amp; developed by{" "}
              <Link
                href="https://www.agencyams.com/"
                className="text-white/60 hover:text-white/90 transition-colors"
              >
                AMS Agency
              </Link>
            </span>
          </div>

          {/* Pages */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs sm:text-sm uppercase tracking-wider text-white/40">
              Pages
            </h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              {pages.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm md:text-base text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs sm:text-sm uppercase tracking-wider text-white/40">
              Domaines de pratique
            </h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              {resources.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm md:text-base text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

           {/* Socials */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs sm:text-sm uppercase tracking-wider text-white/40">
             Suivez-nous sur
            </h3>

            <ul className="flex flex-row gap-10">
              {socials.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-70 hover:opacity-100 transition-opacity"
                  >
                    <Image
                      src={item.icon}
                      alt={item.label}
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <span className="text-white/80">contact@twselexpress.com / inscription@twselexpress.com</span>
          </div>
        

        </div>

        {/* Copyright mobile/tablet */}
        <span className="block lg:hidden text-xs sm:text-sm text-white/60 mt-10 pt-6 border-t border-white/10">
          © This website is designed &amp; developed by{" "}
          <Link
            href="https://www.agencyams.com/"
            className="text-white/60 hover:text-white/90 transition-colors"
          >
            AMS Agency
          </Link>
        </span>
      </div>
    </footer>
  );
}