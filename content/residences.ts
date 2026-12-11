/**
 * Villa configurations. Source: client brochure "Bhuvana Brochure - 16082024_V5.pdf"
 * (floor plan captions) and the previous website's floor plan images.
 * The brochure states "Carpet area" and "SBA" (super built-up area). These have not been
 * reconciled with the RERA carpet area definition — see docs/CONTENT-VERIFICATION.md.
 */
export type Floor = { key: "ground" | "first" | "second" | "terrace"; label: string; src: string; width: number; height: number };

export type Villa = {
  id: string;
  name: string;
  facing: string;
  superBuiltUp: number; // sq. ft. (brochure "SBA")
  carpet: number; // sq. ft. (brochure "Carpet area")
  plot: string | null; // only when confirmed
  bedrooms: number;
  levels: string;
  highlights: string[];
  floors: Floor[];
  download: string;
};

const floors = (id: string, w: [number, number, number, number]): Floor[] =>
  (["ground", "first", "second", "terrace"] as const).map((key, i) => ({
    key,
    label: `${key[0].toUpperCase()}${key.slice(1)} floor`,
    src: `/plans/${id}-${key}.jpg`,
    width: w[i],
    height: 742,
  }));

export const villas: Villa[] = [
  {
    id: "north",
    name: "North Villa",
    facing: "North",
    superBuiltUp: 2915,
    carpet: 2077,
    plot: `25'6" × 43'7"`,
    bedrooms: 4,
    levels: "Ground + two floors + terrace",
    highlights: ["Lift shaft 5'0\" × 4'0\"", "Parking bay 12'6\" × 18'0\"", "Party terrace on the roof"],
    floors: floors("north", [451, 449, 411, 411]),
    download: "/plans/north-all-floors.jpg",
  },
  {
    id: "east",
    name: "East Villa",
    facing: "East",
    superBuiltUp: 2925,
    carpet: 2114,
    plot: null,
    bedrooms: 4,
    levels: "Ground + two floors + terrace",
    highlights: ["Lift shaft 5'0\" × 4'0\"", "Parking bay 12'6\" × 18'0\"", "Party terrace on the roof"],
    floors: floors("east", [454, 449, 411, 411]),
    download: "/plans/east-all-floors.jpg",
  },
  {
    id: "west",
    name: "West Villa",
    facing: "West",
    superBuiltUp: 3010,
    carpet: 2179,
    plot: null,
    bedrooms: 4,
    levels: "Ground + two floors + terrace",
    highlights: ["Lift shaft 5'0\" × 4'0\"", "Parking bay 12'6\" × 18'0\"", "Party terrace on the roof"],
    floors: floors("west", [453, 449, 411, 411]),
    download: "/plans/west-all-floors.jpg",
  },
  {
    id: "east-l",
    name: "East Villa (L)",
    facing: "East",
    superBuiltUp: 3680,
    carpet: 2620,
    plot: null,
    bedrooms: 4,
    levels: "Ground + two floors + terrace",
    highlights: ["Lift shaft 5'0\" × 5'0\"", "Parking bay 16'5\" × 18'0\"", "5'0\" wide upper-floor corridors"],
    floors: floors("east-l", [522, 508, 472, 472]),
    download: "/plans/east-l-all-floors.jpg",
  },
  {
    id: "west-l",
    name: "West Villa (L)",
    facing: "West",
    superBuiltUp: 3685,
    carpet: 2621,
    plot: null,
    bedrooms: 4,
    levels: "Ground + two floors + terrace",
    highlights: ["Lift shaft 5'0\" × 5'0\"", "Parking bay 16'5\" × 18'0\"", "5'0\" wide upper-floor corridors"],
    floors: floors("west-l", [505, 508, 472, 472]),
    download: "/plans/west-l-all-floors.jpg",
  },
];

export const areaNote =
  "Areas are as stated in the project brochure: SBA (super built-up area) and carpet area. RERA carpet area and plot areas will be confirmed in the agreement for sale. Plans are indicative and not to scale.";

export const formatSqft = (n: number) => `${n.toLocaleString("en-IN")} sq. ft.`;

/** Specifications transcribed from the brochure. Brand names are as listed; "or equivalent" applies. */
export const specifications: { title: string; items: string[] }[] = [
  {
    title: "Structure",
    items: ["Earthquake-resistant RCC frame structure", "External and internal partition walls with cement blocks / bricks or equivalent"],
  },
  {
    title: "Flooring",
    items: [
      "Living and dining areas: premium vitrified flooring, 2' × 4'",
      "Master bedroom on the first floor: laminated wooden flooring",
      "Other bedrooms: premium vitrified tiles, 2' × 4'",
      "Bathrooms: anti-skid ceramic tiles",
    ],
  },
  {
    title: "Wall finishes",
    items: [
      "Internal walls: emulsion paint by Asian Paints / Nerolac / Berger or equivalent",
      "External walls: Asian Paints / Nerolac / Berger or equivalent",
      "Acrylic waterproof or weather-coat paint / texture, or equivalent",
    ],
  },
  {
    title: "Doors and windows",
    items: [
      "Main door: 8' engineered teak door with wooden frame",
      "Main door with digital smart lock and provision for a video door phone",
      "Internal doors: 8', wooden frame with flush doors, laminate on both sides, or engineered doors and frames or equivalent",
      "Washroom doors: 7', flush doors with laminate and wooden / engineered frames or equivalent",
      "Windows: heavy-duty UPVC with mosquito mesh",
      "Balconies: glass / MS / SS railing or equivalent",
    ],
  },
  {
    title: "Electrical",
    items: [
      "3-phase power supply in all units, 8–10 KVA",
      "Partial power backup for all units, 5 KVA",
      "TV points in living room and bedrooms; data point provision in living room",
      "AC point provision in living room and bedrooms",
      "5 A power points for fridge, microwave, washing machine, RO and geyser",
      "15 A socket for electric vehicle charging",
      "Switchgear by Schneider / Havells / Legrand or equivalent",
      "Internal wiring by Havells / Finolex / Polycab or equivalent",
    ],
  },
  {
    title: "Plumbing and sanitary fittings",
    items: [
      "CP fittings and accessories by Jaquar / Artis / Kohler or equivalent",
      "Wall / floor mounted sanitary ware by Jaquar / Artis / Kohler or equivalent",
      "Individual water meter for fresh water in each villa",
    ],
  },
  { title: "Lift", items: ["Each villa comes with a provision for a personal elevator"] },
  { title: "Staircase", items: ["Granite staircase with glass or SS railings"] },
  { title: "Terrace garden", items: ["Terracotta finish tiles"] },
  {
    title: "Community infrastructure and security",
    items: [
      "Concrete / paver blocks in roads and parking areas; designer pavers in car parks",
      "Centralised water supply network with storage",
      "Sewage and drain network with sewage treatment plant",
      "Energy-efficient LED street lighting",
      "CCTV surveillance at the main gate",
    ],
  },
];
