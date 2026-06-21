// All content for one property lives here. Adding a second farmhouse later
// just means adding a second object of this same shape — no JSX changes needed.

export type TileVariant = "forest" | "orange";

export interface FacilityPhoto {
  id: string;
  caption: string;
  variant: TileVariant; // controls the fallback gradient when no photo is available
  image?: string;
}

export interface Facility {
  id: string;
  label: string;
  keywords: string[]; // used by the search filter
  photos: FacilityPhoto[];
}

export interface PriceTier {
  id: string;
  label: string;
  price: number;
  capacity: number;
}

export interface PropertyData {
  name: string;
  brand: string;
  location: string;
  overview: string;
  idealFor: string[];
  pricing: {
    tiers: PriceTier[];
    extraGuestCharge: number;
    baseCapacity: number;
  };
  contact: {
    phone: string; // digits only, no spaces — used to build wa.me links
    whatsappMessage: string;
  };
}

export const property: PropertyData = {
  name: "Vrindavan",
  brand: "Weekend Farms Hyderabad",
  location: "Near Shamirpet, Hyderabad",
  overview:
    "Luxury 4BHK farmhouse near Shamirpet, Hyderabad. Fully air-conditioned bedrooms and AC hall, set inside 360° of natural surroundings — built for weekend stays and events of up to 300 guests.",
  idealFor: [
    "Weekend getaways",
    "Birthday parties",
    "Bachelor parties",
    "Family gatherings",
    "Corporate events",
  ],
  pricing: {
    tiers: [
      { id: "saturday", label: "Saturday", price: 20000, capacity: 16 },
      { id: "fri-sun", label: "Friday & Sunday", price: 19000, capacity: 16 },
      { id: "weekday", label: "Weekdays", price: 18000, capacity: 16 },
    ],
    extraGuestCharge: 750,
    baseCapacity: 16,
  },
  contact: {
    phone: "919908975641",
    whatsappMessage: "Hi, I'd like to check availability for Vrindavan farmhouse",
  },
};

export const facilities: Facility[] = [
  {
    id: "pool",
    label: "Swimming pool",
    keywords: ["pool", "swimming"],
    photos: [
      {
        id: "pool-1",
        caption: "Pool — sunset view",
        variant: "forest",
        image: "/images/pool.jpeg",
      },
      { id: "pool-2", caption: "Pool — evening", variant: "orange" },
    ],
  },
  {
    id: "lawn",
    label: "Lawn & garden",
    keywords: ["lawn", "garden", "300 guests", "events"],
    photos: [
      {
        id: "lawn-1",
        caption: "Covered outdoor veranda",
        variant: "orange",
        image: "/images/outdoor.jpeg",
      },
      { id: "lawn-2", caption: "Lawn — event setup", variant: "forest" },
    ],
  },
  {
    id: "bedrooms",
    label: "Bedrooms & hall",
    keywords: ["bedrooms", "ac", "rooms", "4bhk", "hall"],
    photos: [
      {
        id: "bed-1",
        caption: "Air-conditioned bedroom",
        variant: "forest",
        image: "/images/bedroom.jpeg",
      },
      {
        id: "bed-2",
        caption: "Air-conditioned hall",
        variant: "orange",
        image: "/images/hall.jpeg",
      },
    ],
  },
  {
    id: "kitchen",
    label: "Kitchen",
    keywords: ["kitchen", "refrigerator", "water purifier"],
    photos: [
      {
        id: "kit-1",
        caption: "Drinking water purifier",
        variant: "orange",
        image: "/images/filter.jpeg",
      },
      { id: "kit-2", caption: "Kitchen — counter", variant: "forest" },
    ],
  },
  {
    id: "campfire",
    label: "Campfire & night setup",
    keywords: ["campfire", "bbq", "barbecue", "projector", "night"],
    photos: [
      { id: "camp-1", caption: "Campfire", variant: "forest" },
      { id: "camp-2", caption: "Outdoor projector", variant: "orange" },
    ],
  },
  {
    id: "kids",
    label: "Kids' play zone",
    keywords: ["kids", "play zone"],
    photos: [
      {
        id: "kids-1",
        caption: "Slides, tunnel & swings",
        variant: "orange",
        image: "/images/kidsplay.jpeg",
      },
      { id: "kids-2", caption: "Outdoor seating", variant: "forest" },
    ],
  },
];
