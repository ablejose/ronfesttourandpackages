export type StopKind = "travel" | "meal" | "sight" | "stay" | "fun" | "arrive";

export type Stop = { text: string; kind: StopKind; time?: string };

export type Day = {
  label: string;
  title: string;
  place?: string;
  image?: string;
  stops: Stop[];
};

export type Spot = {
  name: string;
  image: string;
  place: string;
  fact: string;
};

export type MenuGroup = { meal: string; note?: string; items: string[] };

export type Region = "south" | "beach" | "north" | "himalaya";

export const regions: { id: Region; label: string; blurb: string }[] = [
  { id: "south", label: "South India", blurb: "Hills, backwaters & temples" },
  { id: "beach", label: "Beaches & Islands", blurb: "Goa & the Andamans" },
  { id: "north", label: "Heritage North", blurb: "Forts, palaces & the Ganga" },
  { id: "himalaya", label: "Himalayas", blurb: "Kashmir to Sikkim" },
];

export type TourPackage = {
  slug: string;
  region: Region;
  days: number;
  /** RONFEST's own fixed-departure group tours from Kerala. Others are sample itineraries, tailored per group. */
  signature?: boolean;
  name: string;
  route: string[];
  kind: "day" | "multi";
  duration: string;
  durationShort: string;
  rhythm: string;
  states: string;
  startsFrom: string;
  idealFor: string;
  stay: string;
  meals: string;
  cover: string;
  hero: string;
  summary: string;
  highlights: string[];
  spots: Spot[];
  itinerary: Day[];
  menu?: MenuGroup[];
  inclusions: string[];
  exclusions?: string[];
  facilities?: string[];
};

const packages: TourPackage[] = [
  {
    slug: "wayanad-ooty",
    region: "south",
    days: 4,
    signature: true,
    name: "Wayanad & Ooty Highlands",
    route: ["Wayanad", "Ooty"],
    kind: "multi",
    duration: "4 Days",
    durationShort: "4D",
    rhythm: "2 overnight journeys · 1 night at a Wayanad pool property",
    states: "Kerala · Tamil Nadu",
    startsFrom: "Your institution or pickup point",
    idealFor: "College & school groups, staff tours",
    stay: "1 night, Wayanad pool property",
    meals: "Unlimited breakfast, lunch & dinner",
    cover: "/images/wayanad.webp",
    hero: "/images/hero-nilgiris.webp",
    summary:
      "Prehistoric cave carvings, India's largest earth dam and a three-tier waterfall in Wayanad, then pine forests, tea country and the lake at Ooty. Unlimited food, a pool stay and a guide the whole way.",
    highlights: [
      "Edakkal Caves petroglyphs",
      "Banasura Sagar Dam",
      "Meenmutty Falls",
      "Ooty Pine Forest & Shooting Point",
      "Tea factory visit",
      "Stay at a Wayanad pool property",
    ],
    spots: [
      {
        name: "Edakkal Caves",
        image: "/images/edakkal.webp",
        place: "Wayanad",
        fact: "A rock shelter high on Ambukuthi Hill, its walls carved with Neolithic petroglyphs thousands of years old.",
      },
      {
        name: "Banasura Sagar Dam",
        image: "/images/banasura.webp",
        place: "Wayanad",
        fact: "The largest earth dam in India, its reservoir dotted with forested islands below the Banasura hills.",
      },
      {
        name: "Meenmutty Falls",
        image: "/images/meenmutty.webp",
        place: "Wayanad",
        fact: "A three-tiered waterfall reached by a short forest trail, one of the tallest in Wayanad.",
      },
      {
        name: "Shooting Point",
        image: "/images/shooting-point.webp",
        place: "Ooty",
        fact: "The open, rolling grasslands of Wenlock Downs, a favourite location for film shoots.",
      },
      {
        name: "Pine Forest",
        image: "/images/pine-forest.webp",
        place: "Ooty",
        fact: "Tall, straight pines on a slope above the Kamaraj Sagar lake, carpeted in needles and mist.",
      },
      {
        name: "Tea Factory",
        image: "/images/tea-factory.webp",
        place: "Ooty",
        fact: "Watch Nilgiri tea go from fresh leaf to packet, and taste it fresh before you leave.",
      },
      {
        name: "Ooty Lake",
        image: "/images/ooty-lake.webp",
        place: "Ooty",
        fact: "A lake laid out in 1824, ringed by eucalyptus, with boating from the old boat house.",
      },
    ],
    itinerary: [
      {
        label: "Day 1",
        title: "Night journey to Wayanad",
        stops: [{ text: "Board the bus and travel overnight to Wayanad", kind: "travel" }],
      },
      {
        label: "Day 2",
        title: "Wayanad",
        place: "Caves, dam & waterfall",
        image: "/images/edakkal.webp",
        stops: [
          { text: "Reach Wayanad", kind: "arrive" },
          { text: "Freshen up & breakfast", kind: "meal" },
          { text: "Edakkal Caves", kind: "sight" },
          { text: "Banasura Sagar Dam", kind: "sight" },
          { text: "Meenmutty Falls", kind: "sight" },
          { text: "Lunch", kind: "meal" },
          { text: "Dinner", kind: "meal" },
          { text: "Overnight stay at a Wayanad pool property", kind: "stay" },
        ],
      },
      {
        label: "Day 3",
        title: "Ooty",
        place: "Hills, pines & tea",
        image: "/images/pine-forest.webp",
        stops: [
          { text: "Early freshen-up and drive to Ooty", kind: "travel" },
          { text: "Breakfast", kind: "meal" },
          { text: "Shooting Point", kind: "sight" },
          { text: "Pine Forest", kind: "sight" },
          { text: "Tea Factory", kind: "sight" },
          { text: "Ooty Lake", kind: "sight" },
          { text: "Lunch", kind: "meal" },
          { text: "Dinner", kind: "meal" },
          { text: "Overnight journey home", kind: "travel" },
        ],
      },
      {
        label: "Day 4",
        title: "Home",
        stops: [{ text: "Reach home", kind: "arrive" }],
      },
    ],
    menu: [
      {
        meal: "Breakfast",
        items: ["Idly", "Dosa", "Poori", "Bread, butter & jam", "Sambar", "Chutney", "Veg curry", "Egg curry", "Tea / coffee"],
      },
      { meal: "Lunch", note: "One of", items: ["Chicken biriyani", "Kerala meals with non-veg"] },
      {
        meal: "Dinner",
        items: ["Chappathi", "Porotta", "Ghee rice", "Biriyani rice", "Chicken curry", "Chicken kebab", "Alfaham", "Ice cream"],
      },
    ],
    inclusions: [
      "All sightseeing as per the itinerary",
      "Unlimited food",
      "Drinking water",
      "Experienced tour guide",
      "Separate rooms for faculty",
      "Bus, tax, toll, permit & driver bata",
      "Hospitality throughout",
      "Washroom stops at petrol bunks and restaurants",
    ],
    exclusions: [
      "Activities not in the itinerary",
      "Personal expenses",
      "Shopping",
      "Damage caused to provided facilities",
    ],
  },
  {
    slug: "kuttanad-backwaters",
    region: "south",
    days: 1,
    signature: true,
    name: "Kuttanad Backwater Day Trip",
    route: ["Kuttanad", "Alappuzha"],
    kind: "day",
    duration: "1 Day",
    durationShort: "1D",
    rhythm: "Departs Adoor 4:00 AM · back by 8:00 PM",
    states: "Kerala",
    startsFrom: "Adoor",
    idealFor: "Day outings for schools, colleges, families & offices",
    stay: "Day trip, no overnight stay",
    meals: "Breakfast, Kerala lunch, tea & snacks",
    cover: "/images/kuttanad-ducks.webp",
    hero: "/images/hero-backwaters.webp",
    summary:
      "A full day in the rice bowl of Kerala: a shikara ride through narrow canals, paddy fields that sit below sea level, a traditional Kerala lunch and sunset over the backwaters.",
    highlights: [
      "Shikara backwater boat ride",
      "Kuttanad village life",
      "Paddy fields below sea level",
      "Traditional Kerala lunch",
      "Sunset over the backwaters",
      "Group photography",
    ],
    spots: [
      {
        name: "Shikara Ride",
        image: "/images/shikara.webp",
        place: "Alappuzha",
        fact: "A covered boat slips into canals too narrow for houseboats, past homes, temples and churches on the water.",
      },
      {
        name: "Kuttanad Villages",
        image: "/images/kuttanad-ducks.webp",
        place: "Kuttanad",
        fact: "Duck herders, toddy shops and canal-side homes: daily life here still runs on the water.",
      },
      {
        name: "Paddy Fields",
        image: "/images/paddy.webp",
        place: "Kuttanad",
        fact: "Known as the rice bowl of Kerala, Kuttanad farms rice one to two metres below sea level.",
      },
      {
        name: "Backwater Sunset",
        image: "/images/sunset.webp",
        place: "Vembanad",
        fact: "The day ends where the canals open out towards Vembanad, Kerala's longest lake.",
      },
    ],
    itinerary: [
      {
        label: "One day",
        title: "Kuttanad & Alappuzha",
        place: "Backwaters, villages & paddy",
        image: "/images/shikara.webp",
        stops: [
          { time: "04:00 AM", text: "Departure from Adoor", kind: "travel" },
          { time: "06:30 AM", text: "Breakfast", kind: "meal" },
          { time: "08:00 AM", text: "Arrive at Alappuzha", kind: "arrive" },
          { time: "08:30 AM", text: "Kuttanad backwater sightseeing", kind: "sight" },
          { time: "10:00 AM", text: "Shikara backwater boat ride", kind: "fun" },
          { time: "12:30 PM", text: "Traditional Kerala lunch", kind: "meal" },
          { time: "02:00 PM", text: "Kuttanad village & paddy field views", kind: "sight" },
          { time: "03:30 PM", text: "Sunset point & backwater views", kind: "sight" },
          { time: "04:30 PM", text: "Evening tea & snacks", kind: "meal" },
          { time: "05:00 PM", text: "Return journey", kind: "travel" },
          { time: "08:00 PM", text: "Arrive back at Adoor", kind: "arrive" },
        ],
      },
    ],
    menu: [
      { meal: "Breakfast", items: ["Dosa", "Idli", "Poori"] },
      { meal: "Lunch", items: ["Traditional Kerala meals"] },
      { meal: "Evening", items: ["Tea & snacks"] },
    ],
    inclusions: [
      "Return travel from Adoor",
      "Breakfast, Kerala lunch, evening tea & snacks",
      "Shikara backwater boat ride",
      "All sightseeing as per the schedule",
      "Group photography stops",
    ],
  },
  {
    slug: "mysore-coorg",
    region: "south",
    days: 4,
    signature: true,
    name: "Mysore & Coorg Royal Trail",
    route: ["Mysuru", "Coorg"],
    kind: "multi",
    duration: "4 Days",
    durationShort: "4D",
    rhythm: "2 overnight journeys · night stay in Mysuru",
    states: "Karnataka",
    startsFrom: "Your institution",
    idealFor: "College tours & large groups",
    stay: "1 night in Mysuru",
    meals: "Breakfast, lunch & dinner (Day 1 dinner on your own)",
    cover: "/images/mysore-palace.webp",
    hero: "/images/hero-mysore.webp",
    summary:
      "The palace, the church and the hilltop temple of royal Mysuru, the musical fountains of Brindavan, then Coorg's Golden Temple, Harangi and the bamboo forest, ending with a live DJ night.",
    highlights: [
      "Mysuru Palace",
      "St. Philomena's Church",
      "Brindavan Gardens & Chamundi Hills",
      "Golden Temple, Bylakuppe",
      "Harangi Dam & Bamboo Forest",
      "Live DJ night",
    ],
    spots: [
      {
        name: "Mysuru Palace",
        image: "/images/mysore-palace.webp",
        place: "Mysuru",
        fact: "Seat of the Wodeyar kings, finished in 1912 and lit by nearly 100,000 bulbs on festival nights.",
      },
      {
        name: "St. Philomena's Church",
        image: "/images/philomena.webp",
        place: "Mysuru",
        fact: "A neo-Gothic cathedral whose twin spires rise about 175 feet over the city.",
      },
      {
        name: "Brindavan Gardens",
        image: "/images/brindavan.webp",
        place: "KRS Dam",
        fact: "Terraced gardens below the Krishnaraja Sagar dam, famous for the musical fountain show after dark.",
      },
      {
        name: "Chamundi Hills",
        image: "/images/chamundi.webp",
        place: "Mysuru",
        fact: "The hilltop Chamundeshwari Temple and a giant monolithic Nandi, with views over Mysuru.",
      },
      {
        name: "Golden Temple",
        image: "/images/golden-temple.webp",
        place: "Bylakuppe, Coorg",
        fact: "Namdroling Monastery, home to thousands of Tibetan monks and towering gilded Buddha statues.",
      },
      {
        name: "Harangi Dam",
        image: "/images/harangi.webp",
        place: "Kushalnagar, Coorg",
        fact: "A calm reservoir on the Harangi river, framed by the forested hills of Kodagu.",
      },
      {
        name: "Bamboo Forest",
        image: "/images/bamboo.webp",
        place: "Coorg",
        fact: "Shaded walking trails through tall, creaking groves of bamboo.",
      },
    ],
    itinerary: [
      {
        label: "Day 1",
        title: "Journey begins",
        stops: [
          { text: "Journey starts from your institution", kind: "travel" },
          { text: "Dinner (on your own)", kind: "meal" },
          { text: "Overnight journey to Mysuru", kind: "travel" },
        ],
      },
      {
        label: "Day 2",
        title: "Mysuru",
        place: "Palaces, gardens & hills",
        image: "/images/mysore-palace.webp",
        stops: [
          { text: "Freshen up & breakfast", kind: "meal" },
          { text: "Mysuru Palace", kind: "sight" },
          { text: "St. Philomena's Church", kind: "sight" },
          { text: "Lunch", kind: "meal" },
          { text: "Brindavan Gardens", kind: "sight" },
          { text: "Chamundi Hills", kind: "sight" },
          { text: "Dinner", kind: "meal" },
          { text: "Night stay in Mysuru", kind: "stay" },
        ],
      },
      {
        label: "Day 3",
        title: "Coorg",
        place: "Monastery, dam & forest",
        image: "/images/golden-temple.webp",
        stops: [
          { text: "Breakfast", kind: "meal" },
          { text: "Golden Temple, Bylakuppe", kind: "sight" },
          { text: "Harangi Dam", kind: "sight" },
          { text: "Lunch", kind: "meal" },
          { text: "Bamboo Forest", kind: "sight" },
          { text: "Shopping", kind: "fun" },
          { text: "Live DJ", kind: "fun" },
          { text: "Dinner", kind: "meal" },
          { text: "Overnight journey back", kind: "travel" },
        ],
      },
      {
        label: "Day 4",
        title: "Back to campus",
        stops: [{ text: "Reach college early morning", kind: "arrive" }],
      },
    ],
    menu: [
      {
        meal: "Breakfast",
        items: ["Appam with curry", "Idly or dosa with egg curry", "Puttu with kadala curry", "Poori with kadala curry"],
      },
      { meal: "Lunch", items: ["Chicken biriyani", "Fish curry with meals"] },
      {
        meal: "Dinner",
        items: [
          "Chapathi & porotta",
          "Ghee rice with chicken curry",
          "Fried rice with chicken curry",
          "Arabian food: alfaham / kebab",
        ],
      },
    ],
    inclusions: [
      "Entry tickets",
      "Toll & parking charges",
      "Food & accommodation",
      "Transfers & sightseeing by 49-seater air bus",
    ],
    facilities: ["Push-back seats", "Charging port at every seat", "Drinking-water cooler on the bus"],
  },
];

import { indiaPackages } from "./packages-india";

export const signaturePackages = packages;
export const allPackages: TourPackage[] = [...packages, ...indiaPackages];
export const getPackage = (slug: string) => allPackages.find((p) => p.slug === slug);
