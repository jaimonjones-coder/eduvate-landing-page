# Eduvate Product Collections Source V1.0A

## Purpose

This file defines the collection cards for the evergreen Eduvate landing page.

Collections keep the page relevant as new products launch. Individual product cards will rotate, but the collection categories should remain stable.

---

# Collection Card Data Model

Recommended future structure:

```ts
export type ProductCollection = {
  title: string;
  shortDescription: string;
  teacherUseCase: string;
  studentSkillFocus: string[];
  exampleProducts: string[];
  tptUrl: string;
};
```

---

# Collection 1 — Research Methods + Science Practices

```ts
{
  title: "Research Methods + Science Practices",
  shortDescription: "Classroom apps that help students identify research designs, evaluate variables, analyze data, and explain claims with evidence.",
  teacherUseCase: "Use these tools for Unit 0 practice, early-year skill building, stations, review days, and research-methods reteaching.",
  studentSkillFocus: [
    "Research design",
    "Operational definitions",
    "Variables",
    "Correlation vs. causation",
    "Generalizability",
    "Ethics",
    "Claims and evidence"
  ],
  exampleProducts: [
    "Research Methods Detective",
    "Unit 0 Science Practices Skill Sprint"
  ],
  tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-Research-Methods-Activity-Free-Case-File-App-16960561"
}
```

## Display Copy

**Research Methods + Science Practices**

Help students practice research design, variables, data, ethics, claims, evidence, and scientific reasoning through structured classroom app activities.

**Best for teachers who need:** Unit 0 practice, research-methods review, stations, and early-year AP Psychology skill building.

**CTA:** Explore Research Methods Tools

---

# Collection 2 — Writing Practice: AAQ / EBQ / FRQ

```ts
{
  title: "Writing Practice: AAQ / EBQ / FRQ",
  shortDescription: "Guided app tools that help students decode prompts, organize evidence, explain concepts, and build stronger AP Psychology written responses.",
  teacherUseCase: "Use these tools for writing workshops, prompt decoding practice, skill bridges, revision routines, and AP exam preparation.",
  studentSkillFocus: [
    "Prompt decoding",
    "Concept application",
    "Evidence selection",
    "Claim building",
    "Explanation",
    "Revision",
    "Self-checking"
  ],
  exampleProducts: [
    "AAQ Writing Trainer Lite",
    "FRQ Bucket Challenge"
  ],
  tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-AAQ-Writing-Practice-Free-Writing-Trainer-App-16961566"
}
```

## Display Copy

**Writing Practice: AAQ / EBQ / FRQ**

Support students as they decode prompts, organize evidence, explain concepts, and strengthen AP Psychology written responses.

**Best for teachers who need:** Guided writing practice, AP-style response routines, skill bridges, and revision support.

**CTA:** Explore Writing Practice Tools

---

# Collection 3 — Data Interpretation Challenges

```ts
{
  title: "Data Interpretation Challenges",
  shortDescription: "App-based practice that helps students read graphs, interpret patterns, avoid overclaiming, and connect data to psychological claims.",
  teacherUseCase: "Use these tools for short data warm-ups, review stations, AP science-practice practice, and claim-evidence discussions.",
  studentSkillFocus: [
    "Graph reading",
    "Pattern identification",
    "Data-supported claims",
    "Avoiding causal overclaims",
    "Evidence-based reasoning",
    "Research interpretation"
  ],
  exampleProducts: [
    "Data Interpretation Challenge Packs",
    "Science Practices Skill Sprint"
  ],
  tptUrl: "https://www.teacherspayteachers.com/store/eduvate-classroom-apps"
}
```

## Display Copy

**Data Interpretation Challenges**

Help students read graphs, identify patterns, avoid overclaiming, and connect data to careful psychological claims.

**Best for teachers who need:** Data warm-ups, stations, science-practice review, and claim-evidence practice.

**CTA:** Explore Data Interpretation Tools

---

# Collection 4 — Game-Based Review

```ts
{
  title: "Game-Based Review",
  shortDescription: "Structured review games that are more purposeful than speed-only activities and help students apply, explain, sort, and revisit course concepts.",
  teacherUseCase: "Use these tools for partner review, end-of-unit review, exam prep, class competitions, and low-prep engagement.",
  studentSkillFocus: [
    "Concept application",
    "Retrieval practice",
    "Explanation",
    "Sorting and categorizing",
    "Error correction",
    "Review reflection"
  ],
  exampleProducts: [
    "FRQ Bucket Challenge",
    "Review Battle Arenas"
  ],
  tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-FRQ-Review-Game-Concept-Application-Bucket-Challenge-16965193"
}
```

## Display Copy

**Game-Based Review**

Use structured review games that keep students engaged while still requiring meaningful AP Psychology thinking and explanation.

**Best for teachers who need:** Review days, partner challenges, class competitions, and exam prep routines.

**CTA:** Explore Review Games

---

# Collection 5 — Classroom Routines + Skill Sprints

```ts
{
  title: "Classroom Routines + Skill Sprints",
  shortDescription: "Fast-launch tools for bell ringers, warm-ups, stations, quick checks, and repeated skill practice across AP Psychology units.",
  teacherUseCase: "Use these tools when you need short, repeatable routines that build skill fluency without heavy setup.",
  studentSkillFocus: [
    "Quick retrieval",
    "Skill fluency",
    "Concept discrimination",
    "Reasoning practice",
    "Confidence building",
    "Review habits"
  ],
  exampleProducts: [
    "Unit 0 Science Practices Skill Sprint",
    "Future Unit Skill Sprint Products"
  ],
  tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-Science-Practices-Skill-Sprint-Unit-0-Research-Data-Practice-16961090"
}
```

## Display Copy

**Classroom Routines + Skill Sprints**

Build quick, repeatable classroom routines for bell ringers, warm-ups, stations, and targeted AP Psychology skill practice.

**Best for teachers who need:** Low-prep routines, short practice tasks, and skill refreshers.

**CTA:** Explore Skill Sprint Tools

---

# Collection Page Strategy

For V1.0A, collection CTAs may all point to:

```text
https://www.teacherspayteachers.com/store/eduvate-classroom-apps
```

Later, each collection can point to a specific TPT collection, product bundle, or filtered store page.

---

# Collection QC

A collection card is ready if it explains:

- what type of products belong in the collection
- what teacher problem the collection solves
- what student skills are practiced
- where the teacher should click next
- how the collection can grow as new products launch

---

# Future Collection Expansion

Possible future collection categories:

- AP Exam Review Tools
- Unit-Based App Packs
- Free Starter Apps
- Premium Classroom App Packs
- Research Nexus Simulations
- Escape Room Activities

Do not add these to V1.0A unless there are enough live products to support them.
