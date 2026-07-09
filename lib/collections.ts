export type ProductCollection = {
  title: string;
  shortDescription: string;
  teacherUseCase: string;
  studentSkillFocus: string[];
  exampleProducts: string[];
  tptUrl: string;
  cta: string;
};

export const productCollections: ProductCollection[] = [
  {
    title: "Research Methods + Science Practices",
    shortDescription:
      "Classroom apps that help students identify research designs, evaluate variables, analyze data, and explain claims with evidence.",
    teacherUseCase:
      "Use these tools for Unit 0 practice, early-year skill building, stations, review days, and research-methods reteaching.",
    studentSkillFocus: [
      "Research design",
      "Operational definitions",
      "Variables",
      "Correlation vs. causation",
      "Generalizability",
      "Ethics",
      "Claims and evidence"
    ],
    exampleProducts: ["Research Methods Detective", "Unit 0 Science Practices Skill Sprint"],
    tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-Research-Methods-Activity-Free-Case-File-App-16960561",
    cta: "Explore Research Methods Tools"
  },
  {
    title: "Writing Practice: AAQ / EBQ / FRQ",
    shortDescription:
      "Guided app tools that help students decode prompts, organize evidence, explain concepts, and build stronger AP Psychology written responses.",
    teacherUseCase:
      "Use these tools for writing workshops, prompt decoding practice, skill bridges, revision routines, and AP exam preparation.",
    studentSkillFocus: ["Prompt decoding", "Concept application", "Evidence selection", "Claim building", "Explanation", "Revision", "Self-checking"],
    exampleProducts: ["AAQ Writing Trainer Lite", "FRQ Bucket Challenge"],
    tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-AAQ-Writing-Practice-Free-Writing-Trainer-App-16961566",
    cta: "Explore Writing Practice Tools"
  },
  {
    title: "Data Interpretation Challenges",
    shortDescription:
      "App-based practice that helps students read graphs, interpret patterns, avoid overclaiming, and connect data to psychological claims.",
    teacherUseCase:
      "Use these tools for short data warm-ups, review stations, AP science-practice practice, and claim-evidence discussions.",
    studentSkillFocus: ["Graph reading", "Pattern identification", "Data-supported claims", "Avoiding causal overclaims", "Evidence-based reasoning", "Research interpretation"],
    exampleProducts: ["Data Interpretation Challenge Packs", "Science Practices Skill Sprint"],
    tptUrl: "https://www.teacherspayteachers.com/store/eduvate-classroom-apps",
    cta: "Explore Data Interpretation Tools"
  },
  {
    title: "Game-Based Review",
    shortDescription:
      "Structured review games that are more purposeful than speed-only activities and help students apply, explain, sort, and revisit course concepts.",
    teacherUseCase:
      "Use these tools for partner review, end-of-unit review, exam prep, class competitions, and low-prep engagement.",
    studentSkillFocus: ["Concept application", "Retrieval practice", "Explanation", "Sorting and categorizing", "Error correction", "Review reflection"],
    exampleProducts: ["FRQ Bucket Challenge", "Review Battle Arenas"],
    tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-FRQ-Review-Game-Concept-Application-Bucket-Challenge-16965193",
    cta: "Explore Review Games"
  },
  {
    title: "Classroom Routines + Skill Sprints",
    shortDescription:
      "Fast-launch tools for bell ringers, warm-ups, stations, quick checks, and repeated skill practice across AP Psychology units.",
    teacherUseCase:
      "Use these tools when you need short, repeatable routines that build skill fluency without heavy setup.",
    studentSkillFocus: ["Quick retrieval", "Skill fluency", "Concept discrimination", "Reasoning practice", "Confidence building", "Review habits"],
    exampleProducts: ["Unit 0 Science Practices Skill Sprint", "Future Unit Skill Sprint Products"],
    tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-Science-Practices-Skill-Sprint-Unit-0-Research-Data-Practice-16961090",
    cta: "Explore Skill Sprint Tools"
  }
];
