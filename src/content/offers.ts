// Offers referenced on secondary pages (speaking, legacy cards). Enterprise pricing lives in enterprise.ts.

export type OfferGroup = "you" | "team" | "leaders" | "speaking";

export interface Offer {
  id: string;
  group: OfferGroup;
  stages: [number, number];
  title: string;
  body: string;
  format: string;
  price: string;
  priceNote?: string;
  tag?: string;
  featured?: boolean;
  action: { label: string; to?: string };
}

export const COURSE_PRICE = "€700";
export const COURSE_PRICE_NOTE =
  "Cohort admission. €700 when you register more than 14 days before the start. €795 closer to the start.";
export const COURSE_PRICE_LINE = COURSE_PRICE_NOTE;

export const OFFERS: Offer[] = [
  {
    id: "course",
    group: "you",
    stages: [1, 3],
    title: "Prompt to Product",
    body: "Ship a real AI product in 14 days. AI product management basics, vibe coding to a working, deployed product, and light evals with a simple rubric. Entry level, for people new to AI.",
    format: "2-week live cohort · 4 sessions of 2 hours, 8 live hours · max 20 people · no code needed",
    price: COURSE_PRICE,
    priceNote: COURSE_PRICE_NOTE,
    featured: true,
    action: { label: "See the two weeks", to: "/individuals" },
  },
  {
    id: "keynotes",
    group: "speaking",
    stages: [1, 5],
    title: "Keynotes",
    body: "A talk that makes a room want to build, followed by a live demo.",
    format: "20 to 45 minutes · English or German",
    price: "From €5,000",
    priceNote: "plus travel",
    action: { label: "Ask about a keynote" },
  },
];

export const offer = (id: string) => OFFERS.find((o) => o.id === id)!;