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

export const BUILDER_COHORT_LINE =
  "Builder cohorts (standalone or in program): €1,900 per person, minimum 10 (€19,000), maximum 25 (€47,500).";

export const BESPOKE_WORKSHOPS_LINE =
  "Bespoke executive workshops: €7,000 half day, €10,000 full day, plus travel.";

export const PROGRAM_TIERS = [
  {
    id: "program-core",
    name: "Core",
    price: "€60,000",
    timeline: "3 to 4 months",
    scope: "1 product org",
    cohorts: "1 builder cohort (up to 25 people)",
    rhythm: "Executive alignment, kickoff and month-end exec reviews",
    advisory: "CPO advisory, 2 hrs/month",
    output: "Target output: production-ready AI workflows or evaluated pilots",
  },
  {
    id: "program-enterprise",
    name: "Enterprise",
    price: "€120,000 to €160,000+",
    timeline: "5 to 6 months",
    scope: "Up to 3 business units",
    cohorts: "2 to 3 builder cohorts (up to 75 people)",
    rhythm: "Cross-BU governance, monthly exec sessions, board reporting",
    advisory: "Executive and CPO advisory, 4 hrs/month, plus async access",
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