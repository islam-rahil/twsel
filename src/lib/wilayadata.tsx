// src/lib/wilayadata.ts

export function debounce(fn: (arg: any) => void, d: number = 300) {
  let timer: any = null;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(fn, d);
  };
}

export type BureauInfo = {
  count: number;        // nombre de bureaux
  ville?: string;       // ville principale (optionnel)
};

// Bureaux AMS — remplis avec tes vraies données
export const bureauxData: Record<string, BureauInfo> = {
  "Alger":       { count: 2, ville: "Alger Centre" },
  "Oran":        { count: 1, ville: "Oran" },
  "Constantine": { count: 1, ville: "Constantine" },
  "Béjaïa":      { count: 1, ville: "Béjaïa" },
  "Sétif":       { count: 1, ville: "Sétif" },
  "Blida":       { count: 1, ville: "Blida" },
  "Tipaza":      { count: 1, ville: "Tipaza" },
  "Tizi Ouzou":  { count: 1, ville: "Tizi Ouzou" },
  "Bouira":      { count: 1, ville: "Bouira" },
  "Médéa":       { count: 1, ville: "Médéa" },
  "Bordj Bou Arreridj": { count: 1, ville: "Bordj Bou Arreridj" },
  "Ain Defla":   { count: 1, ville: "Ain Defla" },
  "Ain Temouchent": { count: 1, ville: "Ain Temouchent" },
  "Annaba":      { count: 1, ville: "Annaba" },
  "Batna":       { count: 1, ville: "Batna" },
  "Chlef":       { count: 1, ville: "Chlef" },
  "Mascara":     { count: 1, ville: "Mascara" },
  "Mila":        { count: 1, ville: "Mila" },
  "Mostaganem":  { count: 1, ville: "Mostaganem" },
  "M'Sila":      { count: 1, ville: "M'Sila" },
  "Oum El Bouagui": { count: 1, ville: "Oum El Bouagui" },
  "Relizane":    { count: 1, ville: "Relizane" },
  "Tissemsilt":  { count: 1, ville: "Tissemsilt" },
  "Tlemcen":     { count: 1, ville: "Tlemcen" },
  "Sidi Bel Abbes": { count: 1, ville: "Sidi Bel Abbes" },
  "Sikika":      { count: 1, ville: "Sikika" },
  "Jijel":       { count: 1, ville: "Jijel" },
  "El Tarf":     { count: 1, ville: "El Tarf" },
  "Guelma":      { count: 1, ville: "Guelma" },
  "Kenchela":    { count: 1, ville: "Kenchela" },
  "Salda":       { count: 1, ville: "Salda" },
  "Souk Ahras":  { count: 1, ville: "Souk Ahras" },
  "Tebessa":     { count: 1, ville: "Tebessa" },
  "Tiaret":      { count: 1, ville: "Tiaret" },
  "Ouled Djellal": { count: 1, ville: "Ouled Djellal" },
  "Djelfa":      { count: 1, ville: "Djelfa" },
  "Laghouat":    { count: 1, ville: "Laghouat" },
  "Biskra":      { count: 1, ville: "Biskra" },
  "Ghardaia":    { count: 1, ville: "Ghardaia" },
  "El Oued":     { count: 1, ville: "El Oued" },
  "El M'Ghaïr":  { count: 1, ville: "El M'Ghaïr" },
  "Ouargla":     { count: 1, ville: "Ouargla" },
  "Touggourt":   { count: 1, ville: "Touggourt" },
  "El Meniaa":   { count: 1, ville: "El Meniaa" },
  "El Bayadh":   { count: 1, ville: "El Bayadh" },
  "Naama":       { count: 1, ville: "Naama" },
  "Bechar":      { count: 1, ville: "Bechar" },
  "Beni Abbas":  { count: 1, ville: "Beni Abbas" },
  "Adrar":       { count: 1, ville: "Adrar" },
  "Timmoun":     { count: 1, ville: "Timmoun" },
  "Djanet":      { count: 1, ville: "Djanet" },
  "Tindouf":     { count: 1, ville: "Tindouf" },
  "In Salah":    { count: 1, ville: "In Salah" },
  "Illizi":      { count: 1, ville: "Illizi" },
  "Tamanrasset": { count: 1, ville: "Tamanrasset" },
};

// Génère l'objet `data` attendu par <Map>
export const mapWilayas = Object.entries(bureauxData).reduce<Record<string, any>>(
  (acc, [name, info]) => {
    acc[name] = {
      value: info.count,
      color: "#F39C2C",
      wilaya: name,
      ...info,
    };
    return acc;
  },
  {}
);

// Ordre exact des <g> dans le SVG — NE PAS RÉORDONNER
export const wilayas = [
  "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa",
  "Biskra", "Béchar", "Blida", "Bouira", "Tamanrasset", "Tébessa",
  "Tlemcen", "Tiaret", "Tizi Ouzou", "Alger", "Djelfa", "Jijel",
  "Sétif", "Saïda", "Skikda", "Sidi Bel Abbès", "Annaba", "Guelma",
  "Constantine", "Médéa", "Mostaganem", "M'Sila", "Mascara", "Ouargla",
  "Oran", "El Bayadh", "Illizi",
  "Bordj Bou Arreridj",          // ← corrigé (sans accent)
  "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt", "El Oued",
  "Khenchela", "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma",
  "Aïn Témouchent", "Ghardaïa", "Relizane", "Timimoun",
  "Bordj Badji Mokhtar", "Ouled Djellal", "Béni Abbès", "In Salah",
  "In Guezzam", "Touggourt", "Djanet",
  "El Meghaier",                 // ← corrigé
  "El Menia",
];

export const mapWilayasIndexes = Object.keys(mapWilayas);