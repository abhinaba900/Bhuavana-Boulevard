/**
 * Image registry. Every project image is an architectural render / artist's impression
 * supplied by the client (Drive: "Rendering files - BB") or taken from the previous site.
 * `kind` must be updated to "photo" for genuine site photography and "progress" for
 * construction progress photography.
 */
export type MediaKind = "render" | "photo" | "progress";
export type GalleryCategory = "Exteriors" | "Living Spaces" | "Bedrooms" | "Kitchen" | "Terrace Gardens" | "Amenities" | "Construction Progress";

export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  kind: MediaKind;
  category: GalleryCategory;
};

const r = (file: string, width: number, height: number, category: GalleryCategory, caption: string, alt: string): Media => ({
  src: `/images/${file}.jpg`,
  width,
  height,
  caption,
  alt,
  kind: "render",
  category,
});

export const media = {
  exteriorDay: r("exterior-day", 2560, 1440, "Exteriors", "Villa elevation, daytime", "Row of three-storey villas with timber-clad bays, terrace planting and private parking, in daylight"),
  exteriorNight: r("exterior-night", 2560, 1440, "Exteriors", "Villa elevation at dusk", "Villa facades lit at dusk, warm light from windows and balconies above private driveways"),
  exteriorNight2: r("exterior-night-2", 2560, 1440, "Exteriors", "Villa elevation, evening", "Evening view of the villa row with lit balconies and terrace gardens"),
  exteriorRow: r("exterior-row", 2560, 1440, "Exteriors", "The villa avenue", "Villa row along a landscaped avenue with lit facades and terrace pergolas"),
  exteriorCourt: r("exterior-court", 2560, 1376, "Exteriors", "Villas facing the courts", "Three-storey villas seen from the sports court, with terrace pergolas above"),
  exteriorStreet: r("exterior-street", 2560, 1440, "Exteriors", "Internal avenue", "Internal avenue lined with villas, trees and a multipurpose court"),
  entrance: r("entrance-gate", 2560, 1440, "Exteriors", "Arrival gateway", "The Bhuvana Boulevard entrance gateway with timber screen and landscaped approach at dusk"),
  aerial: r("aerial", 2560, 1440, "Exteriors", "Aerial view of the development", "Aerial view of the villa community set among mature trees, with the clubhouse and pool"),
  terraceDusk: r("terrace-dusk", 2560, 1440, "Terrace Gardens", "Private terrace garden at dusk", "Private terrace with timber deck, pergola, built-in sofa and planters at dusk"),
  terraceDay: r("terrace-day", 2560, 1440, "Terrace Gardens", "Private terrace garden", "Open-air terrace with timber decking, pergola and lounge seating"),
  living: r("living", 2560, 1440, "Living Spaces", "Living room", "Living room with a long sofa, timber media wall and soft daylight"),
  livingTv: r("living-tv", 2560, 1440, "Living Spaces", "Family lounge", "Family lounge with media unit and timber panelling"),
  dining: r("dining", 2560, 1440, "Living Spaces", "Dining room", "Dining room with a six-seat table, sculptural shelving and pendant light"),
  kitchen: r("kitchen", 2560, 1440, "Kitchen", "Kitchen", "Kitchen with warm-ivory cabinetry, stone backsplash and glass-fronted wall units"),
  bedroom1: r("bedroom-1", 2256, 2220, "Bedrooms", "Bedroom", "Bedroom with sage feature wall, upholstered bed and pendant lights"),
  bedroom2: r("bedroom-2", 2256, 2960, "Bedrooms", "Principal bedroom", "Principal bedroom with padded headboard wall and layered lighting"),
  bedroom3: r("bedroom-3", 2560, 1440, "Bedrooms", "Bedroom", "Bedroom with timber-panelled headboard and full-height curtains"),
  bedroom4: r("bedroom-4", 2560, 1440, "Bedrooms", "Bedroom", "Bedroom with a botanical feature wall and wardrobe wall"),
  bedroom5: r("bedroom-5", 2560, 1440, "Bedrooms", "Bedroom", "Bedroom with a chevron upholstered headboard and pendant lights"),
  waterBody: r("water-body", 2560, 1440, "Amenities", "Water feature and pavilion", "Timber pavilion beside a raised water feature"),
  partyLawn: r("party-lawn", 2560, 1440, "Amenities", "Club lawn", "Club lawn set for an evening gathering, framed by trees"),
  floralGarden: r("floral-garden", 2560, 1440, "Amenities", "Floral garden", "Floral garden with flowering beds beside a sports court"),
  court: r("court", 2560, 1440, "Amenities", "Multipurpose court", "Multipurpose court for badminton and half-court basketball"),
  skating: r("skating-rink", 2560, 1440, "Amenities", "Skating rink and amphitheatre", "Skating rink with stepped amphitheatre seating"),
  pavilion: r("aerobic-pavilion", 2560, 1440, "Amenities", "Garden pavilion", "Timber garden pavilion on a lawn"),
  barbecue: r("barbecue", 2560, 1440, "Amenities", "Barbecue court", "Sunken barbecue court with a fire bowl and planting"),
  elders: r("elders-garden", 2560, 1440, "Amenities", "Elders’ garden", "Shaded garden walk with pergola and terracotta urns"),
  kids: r("kids-play", 2560, 1440, "Amenities", "Children’s park", "Children’s play area with a slide tower and swings on a lawn"),
  seating: r("seating-garden", 2560, 1440, "Amenities", "Garden seating", "Garden seating benches among flowering beds"),
} satisfies Record<string, Media>;

export const galleryOrder: Media[] = [
  media.exteriorNight, media.entrance, media.living, media.terraceDusk, media.exteriorDay, media.kitchen,
  media.bedroom5, media.aerial, media.dining, media.waterBody, media.bedroom2, media.exteriorRow,
  media.terraceDay, media.court, media.bedroom3, media.livingTv, media.skating, media.exteriorCourt,
  media.bedroom4, media.partyLawn, media.floralGarden, media.kids, media.bedroom1, media.exteriorNight2,
  media.barbecue, media.elders, media.exteriorStreet, media.pavilion, media.seating,
];

export const kindLabel: Record<MediaKind, string> = {
  render: "Artist’s impression",
  photo: "Photograph",
  progress: "Construction progress",
};
