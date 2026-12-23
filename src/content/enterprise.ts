// Enterprise two-step offer copy for the home page. Packages, not hourly sessions.

export const PRICE_ANCHOR =
  "AI-Native Diagnostic: €9,000 (100% credited) · Transformation Programs from €60,000";

export const STEP1 = {
  id: "diagnostic",
  step: "Step 1",
  title: "AI-Native Diagnostic",
  lead:
    "Leadership commissions this to establish a clear baseline of where the product organization and teams stand today: how work flows, where AI shows up in delivery, and what to do in the next 90 days. It is a read on the org, not an assessment of executives as individuals.",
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

export const STEP2 = {
  id: "program",
  step: "Step 2",
  title: "AI-native transformation program",
  price: "From €60,000",
  timeline: "3 to 4+ months",
  intro:
    "One modular program after the diagnostic. Builder cohorts on real work, plus executive alignment, CPO advisory, and governance. Scope grows with how many cohorts you run, not a menu of product tiers.",
  buildingBlocks: [
    "Modular builder cohorts: €1,900 per person, minimum 10, maximum 25 per cohort",
    "Executive alignment, kickoff, and exec reviews through the program",
    "CPO advisory and product governance woven through delivery",
    "Cross-BU governance and board reporting when you run two or more cohorts",
  ],
  scale:
    "Most organizations start with one cohort; that full transformation lands at €60,000. Each added cohort scales investment in step with coverage and governance depth.",
  travel: "Onsite delivery and travel billed separately.",
  output: "Target output: production-ready AI workflows or evaluated pilots",
};

export const BESPOKE_WORKSHOPS_LINE =
  "Bespoke executive workshops: €7,000 half day, €10,000 full day, plus travel.";

export const EXECUTIVE_ADVISORY = {
  id: "advisory",
  title: "Executive advisory",
  lead: "Follow-on after Step 2, for CPOs and heads of product who need a sparring partner on bets, org design and what to stop doing.",
  price: "From €6,000/month",
  terms: "6-month minimum. Max 2 clients at a time.",
};

export const INDIVIDUALS_METHOD_FRAMING =
  "The 14-day hands-on lab where individual product leaders practice the same AI-native workflow I install inside enterprise product organizations.";