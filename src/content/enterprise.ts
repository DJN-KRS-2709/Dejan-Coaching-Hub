// Enterprise two-step offer copy for the home page. Packages, not hourly sessions.

export const PRICE_ANCHOR =
  "Executive Diagnostic: €9,000 (100% credited) · Transformation Programs from €60,000";

export const STEP1 = {
  id: "diagnostic",
  step: "Step 1",
  title: "Executive AI-native diagnostic",
  price: "€9,000 flat",
  credit: "100% credited toward Step 2 if signed within 60 days.",
  timeline: "2 to 3 weeks",
  includes: [
    "6 to 8 leader interviews",
    "Five-stage self-check across the organization",
    "Review of live workflows and AI initiatives",
    "Stage map for leadership",
    "Half-day leadership alignment session",
    "Board-ready readout and 90-day plan",
  ],
};

export const PROGRAM_TIERS = [
  {
    id: "program-core",
    name: "Core",
    price: "€60,000",
    timeline: "3 to 4 months",
    scope: "1 product org, up to 40 people",
    cohorts: "2 builder cohorts of 20",
    rhythm: "Kickoff and month-end exec reviews",
    advisory: "CPO advisory, 2 hrs/month",
    output: "Target output: production-ready AI workflows or evaluated pilots",
  },
  {
    id: "program-enterprise",
    name: "Enterprise",
    price: "€100,000 to €120,000",
    timeline: "5 to 6 months",
    scope: "Up to 3 business units, up to 100 people",
    cohorts: "4 to 5 builder cohorts of 20",
    rhythm: "Monthly exec sessions and board update",
    advisory: "CPO advisory, 4 hrs/month, plus async access",
    output: "Target output: production-ready AI workflows or evaluated pilots",
    featured: true,
  },
] as const;

export const EXECUTIVE_ADVISORY = {
  id: "advisory",
  title: "Executive advisory",
  lead: "Follow-on after Step 2, for CPOs and heads of product who need a sparring partner on bets, org design and what to stop doing.",
  price: "From €6,000/month",
  terms: "6-month minimum. Max 2 clients at a time.",
};

export const INDIVIDUALS_METHOD_FRAMING =
  "The 14-day hands-on lab where individual product leaders practice the same AI-native workflow I install inside enterprise product organizations.";