export type ProductCard = {
  title: string;
  status: "New" | "Featured" | "Coming Soon" | "Updated";
  priceType: "Free" | "Paid";
  category: string;
  shortDescription: string;
  bestFor: string[];
  includes: string[];
  techNote: string;
  useModes: string[];
  screenshot: string;
  altText: string;
  tptUrl: string;
  featured: boolean;
};

export const TPT_STORE_LINK = "https://www.teacherspayteachers.com/store/eduvate-classroom-apps";
export const FREE_APPS_LINK = "https://www.teacherspayteachers.com/store/eduvate-classroom-apps";
export const GOOGLE_FORM_UPDATE_LIST_LINK = "https://forms.gle/yZCrAmU6JjY2CxzQ9";
export const CONTACT_EMAIL = "eduvateclassroomapps@gmail.com";

export const products: ProductCard[] = [
  {
    title: "AP Psychology Research Methods Detective",
    status: "Featured",
    priceType: "Free",
    category: "Research Methods",
    shortDescription:
      "Students investigate research scenarios, make evidence-based decisions, and practice AP Psychology research-methods reasoning through a case-file style classroom app.",
    bestFor: [
      "Unit 0 review",
      "Research methods practice",
      "Stations",
      "Early-year skill building",
      "Class discussion and debrief"
    ],
    includes: [
      "No-login classroom app",
      "Teacher guide",
      "Student directions",
      "Printable backup when included",
      "Privacy or troubleshooting notes when included"
    ],
    techNote: "No student login or roster required for the standalone app.",
    useModes: ["Whole class", "Stations", "Partner practice", "Independent practice", "Printable backup"],
    screenshot: "/screenshots/research-methods-detective.png",
    altText:
      "Screenshot of the Research Methods Detective app showing the Case Closed Summary with claim, evidence, limitation, and model finding support.",
    tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-Research-Methods-Activity-Free-Case-File-App-16960561",
    featured: true
  },
  {
    title: "AP Psychology AAQ Writing Trainer Lite",
    status: "Featured",
    priceType: "Free",
    category: "Writing Practice",
    shortDescription:
      "Students practice AP Psychology writing skills by decoding prompts, building clearer responses, and checking their reasoning against structured guidance.",
    bestFor: [
      "AAQ introduction",
      "Research methods writing practice",
      "Prompt decoding",
      "Skill bridge practice",
      "Short writing routines"
    ],
    includes: [
      "No-login classroom app",
      "Guided writing workflow",
      "Teacher notes or guide",
      "Student directions",
      "Printable backup when included"
    ],
    techNote: "Designed for classroom use without student account setup in the standalone app.",
    useModes: ["Whole class modeling", "Independent practice", "Partner revision", "Writing workshop", "Printable backup"],
    screenshot: "/screenshots/aaq-writing-trainer-lite.png",
    altText:
      "Screenshot of the AAQ Writing Trainer Lite app showing the source card, studio briefing, step navigation, and writing coach rail.",
    tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-AAQ-Writing-Practice-Free-Writing-Trainer-App-16961566",
    featured: true
  },
  {
    title: "AP Psychology Unit 0 Science Practices Skill Sprint",
    status: "Featured",
    priceType: "Free",
    category: "Science Practices",
    shortDescription:
      "Students practice AP Psychology science-practice skills through fast, structured challenges focused on research design, claims, evidence, data, and reasoning.",
    bestFor: [
      "Unit 0 skill review",
      "Bell ringers",
      "Science practice refreshers",
      "AP-style reasoning practice",
      "Short classroom routines"
    ],
    includes: [
      "No-login classroom app",
      "Teacher guide",
      "Student directions",
      "Skill-focused practice tasks",
      "Printable backup when included"
    ],
    techNote: "Built for fast classroom launch without requiring student accounts in the standalone app.",
    useModes: ["Bell ringer", "Whole class", "Stations", "Independent practice", "AP exam review"],
    screenshot: "/screenshots/unit-0-science-practices-skill-sprint.png",
    altText:
      "Screenshot of the Unit 0 Science Practices Skill Sprint home screen with Sprint Mode, Full Class Mode, and AP science practice skill targets.",
    tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-Science-Practices-Skill-Sprint-Unit-0-Research-Data-Practice-16961090",
    featured: true
  },
  {
    title: "AP Psychology FRQ Bucket Challenge",
    status: "New",
    priceType: "Paid",
    category: "Game-Based Review",
    shortDescription:
      "Students sort, apply, explain, and review AP Psychology concepts through a structured classroom challenge designed for FRQ skill practice and review.",
    bestFor: ["FRQ review", "Partner practice", "Solo review", "AP exam skill refresh", "End-of-unit review"],
    includes: [
      "No-login classroom app",
      "Mode selector when included",
      "Partner Coach Mode when included",
      "Solo Score Sprint when included",
      "Teacher guide",
      "Student directions",
      "Challenge review support",
      "Printable backup when included"
    ],
    techNote: "Standalone app experience designed for classroom launch without a required platform login.",
    useModes: ["Partner challenge", "Solo review", "Whole class competition", "Stations", "Teacher-led debrief"],
    screenshot: "/screenshots/frq-bucket-challenge.png",
    altText:
      "Screenshot of the AP Psychology FRQ Bucket Challenge app showing deck selection, classroom mode selection, and Partner Coach workflow.",
    tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-FRQ-Review-Game-Concept-Application-Bucket-Challenge-16965193",
    featured: true
  }
];

export const featuredProduct = products.find((product) => product.status === "New") ?? products[0];
export const freeProducts = products.filter((product) => product.priceType === "Free");
