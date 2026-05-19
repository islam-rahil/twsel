"use client";

import Navbar from "@/src/compoments/Navbar";
import { useMemo, useState } from "react";

// ─── Types ──────────────────────────────────────────────────────────────────
type Tariff = {
  code: number;
  wilaya: string;
  domicile: number;
  stopDesk: number | null;
  retour?: number;
};

type TabKey = "soustraitant" | "tawssal";
type SortKey = "code" | "wilaya" | "domicile" | "stopDesk" | "retour";
type SortDir = "asc" | "desc";

// ─── Données ─────────────────────────────────────────────────────────────────
const SOUSTRAITANT_DATA: Tariff[] = [
  { code: 16, wilaya: "Alger", domicile: 400, stopDesk: 300, retour: 200 },
  { code: 35, wilaya: "Boumerdes", domicile: 500, stopDesk: 350, retour: 200 },
  { code: 9,  wilaya: "Blida", domicile: 500, stopDesk: 350, retour: 200 },
  { code: 42, wilaya: "Tipaza", domicile: 500, stopDesk: 350, retour: 200 },
  { code: 15, wilaya: "Tizi Ouzou", domicile: 600, stopDesk: 400, retour: 200 },
  { code: 10, wilaya: "Bouira", domicile: 600, stopDesk: 400, retour: 200 },
  { code: 26, wilaya: "Médéa", domicile: 600, stopDesk: 400, retour: 200 },
  { code: 6,  wilaya: "Bejaia", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 34, wilaya: "Bordj Bou Arreridj", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 44, wilaya: "Ain Defla", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 46, wilaya: "Ain Temouchent", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 23, wilaya: "Annaba", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 5,  wilaya: "Batna", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 2,  wilaya: "Chlef", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 25, wilaya: "Constantine", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 29, wilaya: "Mascara", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 43, wilaya: "Mila", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 27, wilaya: "Mostaganem", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 28, wilaya: "M'Sila", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 31, wilaya: "Oran", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 4,  wilaya: "Oum El Bouagui", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 48, wilaya: "Relizane", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 38, wilaya: "Tissemsilt", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 13, wilaya: "Tlemcen", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 19, wilaya: "Setif", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 22, wilaya: "Sidi Bel Abbes", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 21, wilaya: "Skikda", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 18, wilaya: "Jijel", domicile: 700, stopDesk: 400, retour: 200 },
  { code: 36, wilaya: "El Tarf", domicile: 800, stopDesk: 500, retour: 200 },
  { code: 24, wilaya: "Guelma", domicile: 800, stopDesk: 500, retour: 200 },
  { code: 40, wilaya: "Kenchela", domicile: 800, stopDesk: 500, retour: 200 },
  { code: 20, wilaya: "Saida", domicile: 800, stopDesk: 500, retour: 200 },
  { code: 41, wilaya: "Souk Ahrass", domicile: 800, stopDesk: 500, retour: 200 },
  { code: 12, wilaya: "Tebessa", domicile: 800, stopDesk: 500, retour: 200 },
  { code: 14, wilaya: "Tiaret", domicile: 800, stopDesk: 500, retour: 200 },
  { code: 51, wilaya: "Ouled Djellal", domicile: 900, stopDesk: 500, retour: 200 },
  { code: 17, wilaya: "Djelfa", domicile: 900, stopDesk: 500, retour: 200 },
  { code: 3,  wilaya: "Laghouat", domicile: 900, stopDesk: 500, retour: 200 },
  { code: 7,  wilaya: "Biskra", domicile: 900, stopDesk: 500, retour: 200 },
  { code: 47, wilaya: "Ghardaïa", domicile: 1000, stopDesk: 600, retour: 200 },
  { code: 39, wilaya: "El Oued", domicile: 1000, stopDesk: 600, retour: 200 },
  { code: 57, wilaya: "El M'Ghair", domicile: 1000, stopDesk: null, retour: 200 },
  { code: 30, wilaya: "Ouargla", domicile: 1000, stopDesk: 600, retour: 200 },
  { code: 55, wilaya: "Touggourt", domicile: 1000, stopDesk: 600, retour: 200 },
  { code: 58, wilaya: "El Meniaa", domicile: 1000, stopDesk: 700, retour: 200 },
  { code: 32, wilaya: "El Bayadh", domicile: 1100, stopDesk: 700, retour: 200 },
  { code: 45, wilaya: "Naama", domicile: 1100, stopDesk: 700, retour: 200 },
  { code: 8,  wilaya: "Bechar", domicile: 1100, stopDesk: 700, retour: 200 },
  { code: 52, wilaya: "Beni Abbes", domicile: 1100, stopDesk: 700, retour: 200 },
  { code: 1,  wilaya: "Adrar", domicile: 1400, stopDesk: 900, retour: 200 },
  { code: 49, wilaya: "Timimoun", domicile: 1400, stopDesk: 900, retour: 200 },
  { code: 56, wilaya: "Djanet", domicile: 2200, stopDesk: 1600, retour: 200 },
  { code: 37, wilaya: "Tindouf", domicile: 1600, stopDesk: 900, retour: 200 },
  { code: 53, wilaya: "In Salah", domicile: 1700, stopDesk: 1100, retour: 200 },
  { code: 33, wilaya: "Illizi", domicile: 1800, stopDesk: 1400, retour: 200 },
  { code: 11, wilaya: "Tamanrasset", domicile: 1900, stopDesk: 1400, retour: 200 },
];

const TAWSSAL_DATA: Tariff[] = [
  { code: 16, wilaya: "Alger", domicile: 500, stopDesk: 400 },
  { code: 35, wilaya: "Boumerdes", domicile: 600, stopDesk: 450 },
  { code: 9,  wilaya: "Blida", domicile: 600, stopDesk: 450 },
  { code: 42, wilaya: "Tipaza", domicile: 600, stopDesk: 450 },
  { code: 15, wilaya: "Tizi Ouzou", domicile: 700, stopDesk: 500 },
  { code: 10, wilaya: "Bouira", domicile: 700, stopDesk: 500 },
  { code: 26, wilaya: "Médéa", domicile: 700, stopDesk: 500 },
  { code: 6,  wilaya: "Bejaia", domicile: 800, stopDesk: 500 },
  { code: 34, wilaya: "Bordj Bou Arreridj", domicile: 800, stopDesk: 500 },
  { code: 44, wilaya: "Ain Defla", domicile: 800, stopDesk: 500 },
  { code: 46, wilaya: "Ain Temouchent", domicile: 800, stopDesk: 500 },
  { code: 23, wilaya: "Annaba", domicile: 800, stopDesk: 500 },
  { code: 5,  wilaya: "Batna", domicile: 800, stopDesk: 500 },
  { code: 2,  wilaya: "Chlef", domicile: 800, stopDesk: 500 },
  { code: 25, wilaya: "Constantine", domicile: 800, stopDesk: 500 },
  { code: 29, wilaya: "Mascara", domicile: 800, stopDesk: 500 },
  { code: 43, wilaya: "Mila", domicile: 800, stopDesk: 500 },
  { code: 27, wilaya: "Mostaganem", domicile: 800, stopDesk: 500 },
  { code: 28, wilaya: "M'Sila", domicile: 800, stopDesk: 500 },
  { code: 31, wilaya: "Oran", domicile: 800, stopDesk: 500 },
  { code: 4,  wilaya: "Oum El Bouagui", domicile: 800, stopDesk: 500 },
  { code: 48, wilaya: "Relizane", domicile: 800, stopDesk: 500 },
  { code: 38, wilaya: "Tissemsilt", domicile: 800, stopDesk: 500 },
  { code: 13, wilaya: "Tlemcen", domicile: 800, stopDesk: 500 },
  { code: 19, wilaya: "Setif", domicile: 800, stopDesk: 500 },
  { code: 22, wilaya: "Sidi Bel Abbes", domicile: 800, stopDesk: 500 },
  { code: 21, wilaya: "Skikda", domicile: 800, stopDesk: 500 },
  { code: 18, wilaya: "Jijel", domicile: 800, stopDesk: 500 },
  { code: 36, wilaya: "El Tarf", domicile: 900, stopDesk: 600 },
  { code: 24, wilaya: "Guelma", domicile: 900, stopDesk: 600 },
  { code: 40, wilaya: "Kenchela", domicile: 900, stopDesk: 600 },
  { code: 20, wilaya: "Saida", domicile: 900, stopDesk: 600 },
  { code: 41, wilaya: "Souk Ahrass", domicile: 900, stopDesk: 600 },
  { code: 12, wilaya: "Tebessa", domicile: 900, stopDesk: 600 },
  { code: 14, wilaya: "Tiaret", domicile: 900, stopDesk: 600 },
  { code: 51, wilaya: "Ouled Djellal", domicile: 1000, stopDesk: 600 },
  { code: 17, wilaya: "Djelfa", domicile: 1000, stopDesk: 600 },
  { code: 3,  wilaya: "Laghouat", domicile: 1000, stopDesk: 600 },
  { code: 7,  wilaya: "Biskra", domicile: 1000, stopDesk: 600 },
  { code: 47, wilaya: "Ghardaïa", domicile: 1100, stopDesk: 700 },
  { code: 39, wilaya: "El Oued", domicile: 1100, stopDesk: 700 },
  { code: 57, wilaya: "El M'Ghair", domicile: 1100, stopDesk: 100 },
  { code: 30, wilaya: "Ouargla", domicile: 1100, stopDesk: 700 },
  { code: 55, wilaya: "Touggourt", domicile: 1100, stopDesk: 700 },
  { code: 58, wilaya: "El Meniaa", domicile: 1100, stopDesk: 800 },
  { code: 32, wilaya: "El Bayadh", domicile: 1200, stopDesk: 800 },
  { code: 45, wilaya: "Naama", domicile: 1200, stopDesk: 800 },
  { code: 8,  wilaya: "Bechar", domicile: 1200, stopDesk: 800 },
  { code: 52, wilaya: "Beni Abbes", domicile: 1200, stopDesk: 800 },
  { code: 1,  wilaya: "Adrar", domicile: 1500, stopDesk: 1000 },
  { code: 49, wilaya: "Timimoun", domicile: 1500, stopDesk: 1000 },
  { code: 56, wilaya: "Djanet", domicile: 2300, stopDesk: 1700 },
  { code: 37, wilaya: "Tindouf", domicile: 1700, stopDesk: 1000 },
  { code: 53, wilaya: "In Salah", domicile: 1800, stopDesk: 1200 },
  { code: 33, wilaya: "Illizi", domicile: 1900, stopDesk: 1500 },
  { code: 11, wilaya: "Tamanrasset", domicile: 2000, stopDesk: 1500 },
];

// ─── Couleurs marque (extraites du PDF) ──────────────────────────────────────
const BRAND = {
  orange: "#F39C12",
  orangeDark: "#E08907",
  orangeLight: "#FDE7C2",
  navy: "#1B2845",
  cream: "#FDF6EC",
};

// ─── Composant principal ─────────────────────────────────────────────────────
export default function Home() {
  const [tab, setTab] = useState<TabKey>("soustraitant");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("code");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  const rawData = tab === "soustraitant" ? SOUSTRAITANT_DATA : TAWSSAL_DATA;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let result = rawData.filter((r) => {
      const matchesSearch =
        !q ||
        r.wilaya.toLowerCase().includes(q) ||
        String(r.code).includes(q);
      const matchesPrice =
        maxPrice === "" || r.domicile <= Number(maxPrice);
      return matchesSearch && matchesPrice;
    });

    result = [...result].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === "string" && typeof bv === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === "asc"
        ? Number(av) - Number(bv)
        : Number(bv) - Number(av);
    });

    return result;
  }, [rawData, search, sortKey, sortDir, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  };

  const switchTab = (next: TabKey) => {
    setTab(next);
    setPage(1);
    if (sortKey === "retour" && next === "tawssal") setSortKey("code");
  };

  const showRetour = tab === "soustraitant";

  return (
    <>
    <Navbar/>

    <main
      className="min-h-screen w-full my-20 bg-white"
      
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-16">
        {/* Header */}
        <header className="mb-8 md:mb-12">
          
          <h1
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight"
            style={{ color: BRAND.navy }}
          >
            Offre Tarifaire 2026
          </h1>
          <p className="mt-6 text-sm md:text-base text-black/60 max-w-2xl">
            Consultez nos tarifs de livraison par wilaya. Tous les prix sont
            exprimés en DZD et incluent la prise en charge du colis depuis
            Alger.
          </p>
        </header>

        {/* Tabs */}
        <div
          className="inline-flex p-1 rounded-xl mb-6"
          style={{ background: "white", border: `1px solid ${BRAND.orangeLight}` }}
        >
          <TabButton active={tab === "soustraitant"} onClick={() => switchTab("soustraitant")}>
            Sous-traitant — Alger NOEST
          </TabButton>
          <TabButton active={tab === "tawssal"} onClick={() => switchTab("tawssal")}>
            Tawssal Express
          </TabButton>
        </div>

        {/* Filtres */}
        <div
          className="rounded-2xl p-4 md:p-5 mb-6 grid gap-3 md:grid-cols-[1fr_180px_140px] items-end"
          style={{ background: "white", border: `1px solid ${BRAND.orangeLight}` }}
        >
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: BRAND.navy }}>
              Rechercher
            </label>
            <input
              type="text"
              placeholder="Wilaya ou code..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-all focus:ring-2"
              style={{
                border: `1px solid ${BRAND.orangeLight}`,
                color: BRAND.navy,
                ["--tw-ring-color" as never]: BRAND.orange,
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: BRAND.navy }}>
              Prix max. (À domicile)
            </label>
            <input
              type="number"
              placeholder="Aucune limite"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value === "" ? "" : Number(e.target.value));
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-all focus:ring-2"
              style={{
                border: `1px solid ${BRAND.orangeLight}`,
                color: BRAND.navy,
                ["--tw-ring-color" as never]: BRAND.orange,
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: BRAND.navy }}>
              Par page
            </label>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-all focus:ring-2 bg-white"
              style={{
                border: `1px solid ${BRAND.orangeLight}`,
                color: BRAND.navy,
                ["--tw-ring-color" as never]: BRAND.orange,
              }}
            >
              {[10, 15, 25, 50].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Résumé */}
        <div className="flex items-center justify-between mb-3 text-sm" style={{ color: BRAND.navy }}>
          <span className="font-medium">
            {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
          </span>
          <span className="text-black/50">
            Page {currentPage} sur {totalPages}
          </span>
        </div>

        {/* Tableau */}
        <div
          className="rounded-2xl overflow-hidden shadow-sm"
          style={{ background: "white", border: `1px solid ${BRAND.orangeLight}` }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: BRAND.orange }}>
                  <Th onClick={() => handleSort("code")} active={sortKey === "code"} dir={sortDir}>
                    Code
                  </Th>
                  <Th onClick={() => handleSort("wilaya")} active={sortKey === "wilaya"} dir={sortDir} align="left">
                    Wilaya
                  </Th>
                  <Th onClick={() => handleSort("domicile")} active={sortKey === "domicile"} dir={sortDir}>
                    À domicile
                  </Th>
                  <Th onClick={() => handleSort("stopDesk")} active={sortKey === "stopDesk"} dir={sortDir}>
                    Stop Desk
                  </Th>
                  {showRetour && (
                    <Th onClick={() => handleSort("retour")} active={sortKey === "retour"} dir={sortDir}>
                      Retour
                    </Th>
                  )}
                </tr>
              </thead>
              <tbody>
                {paged.length === 0 && (
                  <tr>
                    <td
                      colSpan={showRetour ? 5 : 4}
                      className="text-center py-10 text-black/50"
                    >
                      Aucun résultat ne correspond à votre recherche.
                    </td>
                  </tr>
                )}
                {paged.map((row, idx) => (
                  <tr
                    key={`${tab}-${row.code}`}
                    className="transition-colors"
                    style={{
                      background: idx % 2 === 0 ? "white" : BRAND.cream,
                    }}
                  >
                    <td
                      className="py-3 px-4 text-center font-mono font-semibold"
                      style={{ color: BRAND.orangeDark }}
                    >
                      {row.code}
                    </td>
                    <td className="py-3 px-4 font-medium" style={{ color: BRAND.navy }}>
                      {row.wilaya}
                    </td>
                    <td className="py-3 px-4 text-center" style={{ color: BRAND.navy }}>
                      <span className="font-semibold">{row.domicile}</span>
                      <span className="text-xs text-black/40 ml-1">DZD</span>
                    </td>
                    <td className="py-3 px-4 text-center" style={{ color: BRAND.navy }}>
                      {row.stopDesk === null ? (
                        <span className="text-black/30">—</span>
                      ) : (
                        <>
                          <span className="font-semibold">{row.stopDesk}</span>
                          <span className="text-xs text-black/40 ml-1">DZD</span>
                        </>
                      )}
                    </td>
                    {showRetour && (
                      <td className="py-3 px-4 text-center" style={{ color: BRAND.navy }}>
                        <span className="font-semibold">{row.retour}</span>
                        <span className="text-xs text-black/40 ml-1">DZD</span>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6 flex-wrap">
            <PaginationButton
              onClick={() => setPage(1)}
              disabled={currentPage === 1}
            >
              «
            </PaginationButton>
            <PaginationButton
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Précédent
            </PaginationButton>

            {getPageNumbers(currentPage, totalPages).map((p, i) =>
              p === "..." ? (
                <span key={`gap-${i}`} className="px-2 text-black/40">
                  …
                </span>
              ) : (
                <PaginationButton
                  key={p}
                  active={p === currentPage}
                  onClick={() => setPage(p as number)}
                >
                  {p}
                </PaginationButton>
              )
            )}

            <PaginationButton
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Suivant
            </PaginationButton>
            <PaginationButton
              onClick={() => setPage(totalPages)}
              disabled={currentPage === totalPages}
            >
              »
            </PaginationButton>
          </div>
        )}

        {/* Footer note */}
        <p className="text-xs text-center text-black/40 mt-10">
          SARL TWSEL EXPRESS · Boulevard 11 Décembre 1960, Groupe Propriétaire 71,
          N°71, Lot 15, 2ème étage, El Biar, Alger · +213 (0) 770 70 62 46
        </p>
      </div>
    </main>
    </>

  );
}

// ─── Sous-composants ─────────────────────────────────────────────────────────
function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 text-sm font-semibold rounded-lg transition-all"
      style={{
        background: active ? BRAND.orange : "transparent",
        color: active ? "white" : BRAND.navy,
      }}
    >
      {children}
    </button>
  );
}

function Th({
  children,
  onClick,
  active,
  dir,
  align = "center",
}: {
  children: React.ReactNode;
  onClick: () => void;
  active: boolean;
  dir: SortDir;
  align?: "left" | "center";
}) {
  return (
    <th
      onClick={onClick}
      className={`py-3 px-4 text-${align} text-xs font-bold uppercase tracking-wider cursor-pointer select-none transition-colors hover:bg-black/10`}
      style={{ color: "white" }}
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {active && <span className="text-[10px]">{dir === "asc" ? "▲" : "▼"}</span>}
      </span>
    </th>
  );
}

function PaginationButton({
  children,
  onClick,
  disabled,
  active,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="min-w-[36px] h-9 px-3 rounded-lg text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
      style={{
        background: active ? BRAND.orange : "white",
        color: active ? "white" : BRAND.navy,
        border: `1px solid ${active ? BRAND.orange : BRAND.orangeLight}`,
      }}
    >
      {children}
    </button>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getPageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "...")[] = [1];
  if (current > 3) pages.push("...");
  for (
    let i = Math.max(2, current - 1);
    i <= Math.min(total - 1, current + 1);
    i++
  ) {
    pages.push(i);
  }
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}