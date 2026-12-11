import { media, type Media } from "./media";

export type AmenityGroup = {
  id: string;
  label: string;
  heading: string;
  body: string;
  amenities: string[];
  images: Media[];
};

/** Amenity list from the master plan legend, brochure and previous website. */
export const amenityGroups: AmenityGroup[] = [
  {
    id: "relax",
    label: "Relax & Unwind",
    heading: "Take a moment for yourself.",
    body: "Still water, open lawns and flowering beds, laid out so there is always somewhere quiet to sit, read or simply look up.",
    amenities: ["Swimming pool", "Water features", "Floral gardens", "Club lawn"],
    images: [media.waterBody, media.floralGarden],
  },
  {
    id: "move",
    label: "Move & Play",
    heading: "Make movement a part of your day.",
    body: "Courts and open-air training spaces a short walk from your front door, for early starts and evening games alike.",
    amenities: ["Badminton court", "Half basketball court", "Skating rink", "Open gym"],
    images: [media.court, media.pavilion],
  },
  {
    id: "connect",
    label: "Connect & Celebrate",
    heading: "Good moments are better together.",
    body: "A multi-level clubhouse, a stepped amphitheatre and a lawn for gatherings give the community room to meet, mark occasions and get to know one another.",
    amenities: ["Multi-level clubhouse", "Community spaces", "Amphitheatre", "Barbecue court"],
    images: [media.partyLawn, media.skating],
  },
  {
    id: "work",
    label: "Work & Focus",
    heading: "Space to work, close to home.",
    body: "A business centre within the clubhouse offers a quiet, separate place for focused work and meetings, without a commute.",
    amenities: ["Business centre"],
    images: [],
  },
  {
    id: "family",
    label: "Childhood & Family",
    heading: "Room to play. Space to grow.",
    body: "A children’s park within sight of shaded seating, and gardens where grandparents can walk at their own pace.",
    amenities: ["Children’s park", "Recreational spaces", "Elders’ garden"],
    images: [media.kids, media.elders],
  },
  {
    id: "security",
    label: "Comfort & Security",
    heading: "Everyday peace of mind.",
    body: "Security arrangements as stated in the project brochure and previous website. Full details are available from our team.",
    amenities: ["CCTV surveillance at the main gate", "Manned security", "Access-controlled entry", "Digital smart lock on each main door"],
    images: [media.entrance],
  },
];

/** Homepage horizontal gallery. */
export const lifestyleReel: { title: string; image: Media }[] = [
  { title: "Multi-level clubhouse", image: media.partyLawn },
  { title: "Swimming pool & water features", image: media.waterBody },
  { title: "Landscaped gardens", image: media.floralGarden },
  { title: "Sports & recreation", image: media.court },
  { title: "Skating rink & amphitheatre", image: media.skating },
  { title: "Community spaces", image: media.barbecue },
  { title: "Children’s park", image: media.kids },
];

/** Master plan legend. x/y are % positions of the numbered labels printed on the approved plan image. */
export const masterPlanLegend: { n: string; label: string; spots: { x: number; y: number }[] }[] = [
  { n: "01", label: "Main entry", spots: [{ x: 59.4, y: 58.8 }] },
  { n: "02", label: "Water body", spots: [{ x: 58.8, y: 54.6 }, { x: 59.5, y: 63.1 }] },
  { n: "03", label: "Club lawn", spots: [{ x: 56.25, y: 49.0 }] },
  { n: "04", label: "Clubhouse", spots: [{ x: 52.5, y: 48.3 }] },
  { n: "05", label: "Swimming pool", spots: [{ x: 56.25, y: 41.7 }] },
  { n: "06", label: "Open gym", spots: [{ x: 58.6, y: 43.8 }] },
  { n: "07", label: "Badminton court / Half basketball court", spots: [{ x: 51.25, y: 33.6 }] },
  { n: "08", label: "Floral garden", spots: [{ x: 52.45, y: 30.3 }] },
  { n: "09", label: "Skating rink / Amphitheatre", spots: [{ x: 50.9, y: 21.6 }] },
  { n: "10", label: "STP", spots: [{ x: 20.7, y: 20.8 }, { x: 59.4, y: 81.3 }] },
  { n: "11", label: "Transformer yard", spots: [{ x: 59.5, y: 85.0 }] },
  { n: "12", label: "Children’s park", spots: [{ x: 59.3, y: 71.9 }] },
  { n: "13", label: "Underground sump", spots: [{ x: 47.9, y: 15.1 }, { x: 59.4, y: 65.8 }] },
];

export const plotCategories = [
  { size: `25'6" × 43'7"`, label: "North villas" },
  { size: `25'6" × 43'7"`, label: "East villas" },
  { size: `25'6" × 43'7"`, label: "West villas" },
  { size: `30'0" × 43'7"`, label: "East villas" },
  { size: `30'0" × 43'7"`, label: "West villas" },
];

export type LandmarkCategory = "Technology and Business" | "Education" | "Healthcare" | "Shopping and Lifestyle" | "Transport";

/** Landmark names only. Travel times are deliberately not published until verified. */
export const landmarks: { category: LandmarkCategory; items: { name: string; query: string }[] }[] = [
  {
    category: "Technology and Business",
    items: [
      { name: "RGA Tech Park", query: "RGA Tech Park, Sarjapur Road, Bengaluru" },
      { name: "Whitefield", query: "Whitefield, Bengaluru" },
      { name: "ITPL", query: "International Tech Park Bangalore, Whitefield" },
    ],
  },
  {
    category: "Education",
    items: [
      { name: "VIBGYOR High", query: "VIBGYOR High School Varthur Bengaluru" },
      { name: "Inventure Academy", query: "Inventure Academy, Whitefield-Sarjapur Road, Bengaluru" },
      { name: "Greenwood High", query: "Greenwood High International School, Varthur, Bengaluru" },
    ],
  },
  {
    category: "Healthcare",
    items: [
      { name: "Sakra World Hospital", query: "Sakra World Hospital, Bellandur, Bengaluru" },
      { name: "Columbia Asia Hospital", query: "Columbia Asia Hospital Whitefield Bengaluru" },
      { name: "Narayana Multispeciality Hospital", query: "Narayana Multispeciality Hospital Whitefield Bengaluru" },
    ],
  },
  {
    category: "Shopping and Lifestyle",
    items: [
      { name: "Phoenix Marketcity", query: "Phoenix Marketcity, Whitefield Road, Bengaluru" },
      { name: "VR Bengaluru", query: "VR Bengaluru, Whitefield Main Road" },
      { name: "Inorbit Mall", query: "Inorbit Mall, Whitefield, Bengaluru" },
    ],
  },
  {
    category: "Transport",
    items: [
      { name: "Kempegowda International Airport", query: "Kempegowda International Airport Bengaluru" },
      { name: "Whitefield (Kadugodi) Metro", query: "Whitefield Kadugodi Metro Station" },
      { name: "Outer Ring Road", query: "Outer Ring Road, Marathahalli, Bengaluru" },
    ],
  },
];

export const faqs: { q: string; a: string }[] = [
  { q: "Where is Bhuvana Boulevard located?", a: "Bhuvana Boulevard is located opposite Campan Valley, off Varthur Road, Bengaluru – 560087." },
  { q: "What villa configurations are available?", a: "The project offers four-bedroom villas in advertised sizes ranging from 2,915 to 3,685 sq. ft. Please contact our sales team for current availability." },
  { q: "What is the starting price?", a: "Villas are advertised from ₹2.89 crore. Please contact our team for current pricing, inclusions and applicable terms." },
  { q: "Do the villas have private lifts?", a: "Individual private lifts are a signature feature of Bhuvana Boulevard’s villa residences." },
  { q: "Do the villas have private terrace gardens?", a: "Private terrace gardens are part of the advertised villa offering, providing residents with personal outdoor space." },
  { q: "What amenities are available?", a: "The development includes a multi-level clubhouse, swimming pool, landscaped spaces, sports facilities, business centre and recreational areas." },
  { q: "Is the project RERA registered?", a: "The development’s RERA registration details are available below. Contact our team for further project documentation." },
  { q: "What is the current construction status?", a: "Please contact our sales team for the latest construction progress and possession information." },
  { q: "How can I arrange a site visit?", a: "Submit a site visit request through our website or contact our sales team directly to arrange your visit." },
];
