# Eduvate Product Card Source V1.0A

## Purpose

This file defines the initial reusable product card content for the Eduvate landing page.

The product cards should make the page easy to update as new products launch. The page identity stays evergreen, while the product cards and featured/new release section rotate.

---

# Product Card Data Model

Use this structure in the future build.

```ts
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
```

---

# Product Card Rules

## Card Copy Should

- explain what students do
- explain what teachers receive
- name the classroom use case
- make the product feel app-based, not worksheet-only
- include a clear TPT button
- include screenshot alt text for accessibility
- keep no-login wording accurate

## Card Copy Should Not

- overclaim student outcomes
- imply official AP endorsement
- promise automatic scoring unless a product actually includes it
- claim every product collects no data
- include teacher-only answer key details in student-facing marketing screenshots

---

# Product 1 — Research Methods Detective

```ts
{
  title: "AP Psychology Research Methods Detective",
  status: "Featured",
  priceType: "Free",
  category: "Research Methods",
  shortDescription: "Students investigate research scenarios, make evidence-based decisions, and practice AP Psychology research-methods reasoning through a case-file style classroom app.",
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
    "Printable backup when included in the product pack",
    "Privacy or troubleshooting notes when included"
  ],
  techNote: "No student login or roster required for the standalone app.",
  useModes: [
    "Whole class",
    "Stations",
    "Partner practice",
    "Independent practice",
    "Printable backup"
  ],
  screenshot: "/screenshots/research-methods-detective.png",
  altText: "Screenshot of the Research Methods Detective classroom app showing a case-file style research scenario activity.",
  tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-Research-Methods-Activity-Free-Case-File-App-16960561",
  featured: true
}
```

## Short Display Copy

**AP Psychology Research Methods Detective**

Students investigate research scenarios, make evidence-based decisions, and practice research-methods reasoning through a case-file style classroom app.

**Best for:** Unit 0 review, stations, research methods practice  
**Includes:** No-login app, teacher guide, student directions, printable backup, privacy/troubleshooting notes  
**CTA:** View on TPT

---

# Product 2 — AAQ Writing Trainer Lite

```ts
{
  title: "AP Psychology AAQ Writing Trainer Lite",
  status: "Featured",
  priceType: "Free",
  category: "Writing Practice",
  shortDescription: "Students practice AP Psychology writing skills by decoding prompts, building clearer responses, and checking their reasoning against structured guidance.",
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
    "Printable backup when included in the product pack"
  ],
  techNote: "Designed for classroom use without student account setup in the standalone app.",
  useModes: [
    "Whole class modeling",
    "Independent practice",
    "Partner revision",
    "Writing workshop",
    "Printable backup"
  ],
  screenshot: "/screenshots/aaq-writing-trainer-lite.png",
  altText: "Screenshot of the AAQ Writing Trainer Lite app showing a guided AP Psychology writing practice workflow.",
  tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-AAQ-Writing-Practice-Free-Writing-Trainer-App-16961566",
  featured: true
}
```

## Short Display Copy

**AP Psychology AAQ Writing Trainer Lite**

Students practice AP Psychology writing by decoding prompts, building clearer responses, and checking their reasoning through a structured writing workflow.

**Best for:** AAQ introduction, writing practice, prompt decoding  
**Includes:** No-login app, guided writing workflow, teacher notes, student directions, printable support  
**CTA:** View on TPT

---

# Product 3 — Unit 0 Science Practices Skill Sprint

```ts
{
  title: "AP Psychology Unit 0 Science Practices Skill Sprint",
  status: "Featured",
  priceType: "Free",
  category: "Science Practices",
  shortDescription: "Students practice AP Psychology science-practice skills through fast, structured challenges focused on research design, claims, evidence, data, and reasoning.",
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
    "Printable backup when included in the product pack"
  ],
  techNote: "Built for fast classroom launch without requiring student accounts in the standalone app.",
  useModes: [
    "Bell ringer",
    "Whole class",
    "Stations",
    "Independent practice",
    "AP exam review"
  ],
  screenshot: "/screenshots/unit-0-science-practices-skill-sprint.png",
  altText: "Screenshot of the Unit 0 Science Practices Skill Sprint app showing AP Psychology skill practice cards.",
  tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-Science-Practices-Skill-Sprint-Unit-0-Research-Data-Practice-16961090",
  featured: true
}
```

## Short Display Copy

**AP Psychology Unit 0 Science Practices Skill Sprint**

Students practice research design, data interpretation, claims, evidence, and reasoning through short AP Psychology science-practice challenges.

**Best for:** Bell ringers, Unit 0 review, skill refreshers  
**Includes:** No-login app, teacher guide, student directions, skill-focused practice, printable backup  
**CTA:** View on TPT

---

# Product 4 — FRQ Bucket Challenge

```ts
{
  title: "AP Psychology FRQ Bucket Challenge",
  status: "New",
  priceType: "Paid",
  category: "Game-Based Review",
  shortDescription: "Students sort, apply, explain, and review AP Psychology concepts through a structured classroom challenge designed for FRQ skill practice and review.",
  bestFor: [
    "FRQ review",
    "Partner practice",
    "Solo review",
    "AP exam skill refresh",
    "End-of-unit review"
  ],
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
  useModes: [
    "Partner challenge",
    "Solo review",
    "Whole class competition",
    "Stations",
    "Teacher-led debrief"
  ],
  screenshot: "/screenshots/frq-bucket-challenge.png",
  altText: "Screenshot of the AP Psychology FRQ Bucket Challenge app showing a game-style concept sorting and review activity.",
  tptUrl: "https://www.teacherspayteachers.com/Product/AP-Psychology-FRQ-Review-Game-Concept-Application-Bucket-Challenge-16965193",
  featured: true
}
```

## Short Display Copy

**AP Psychology FRQ Bucket Challenge**

Students sort, apply, explain, and review AP Psychology concepts through a structured classroom challenge built for FRQ skill practice.

**Best for:** FRQ review, partner practice, solo review, end-of-unit review  
**Includes:** No-login app, teacher guide, student directions, challenge review support, printable backup when included  
**CTA:** View on TPT

---

# Featured / New Product Logic

For V1.0A, the “New from Eduvate” section should feature:

```text
AP Psychology FRQ Bucket Challenge
```

When a new product launches, update:

- `status`
- `featured`
- `shortDescription`
- screenshot
- TPT link
- New from Eduvate spotlight content

Only one product should be the primary “New from Eduvate” spotlight at a time.

---

# Screenshot Naming Plan

Use clear, stable filenames:

```text
/screenshots/research-methods-detective.png
/screenshots/aaq-writing-trainer-lite.png
/screenshots/unit-0-science-practices-skill-sprint.png
/screenshots/frq-bucket-challenge.png
```

## Screenshot Guidelines

Each product should eventually have:

1. Product cover image
2. App home or launch screenshot
3. Student task screenshot
4. Teacher materials screenshot
5. Optional short GIF or video later

For V1.0A, one strong screenshot per card is enough if the design leaves room for expansion.

---

# TPT Link Placeholder Rules

Use placeholder links during build:

```text
https://www.teacherspayteachers.com/store/eduvate-classroom-apps
https://www.teacherspayteachers.com/Product/AP-Psychology-Research-Methods-Activity-Free-Case-File-App-16960561
https://www.teacherspayteachers.com/Product/AP-Psychology-AAQ-Writing-Practice-Free-Writing-Trainer-App-16961566
https://www.teacherspayteachers.com/Product/AP-Psychology-Science-Practices-Skill-Sprint-Unit-0-Research-Data-Practice-16961090
https://www.teacherspayteachers.com/Product/AP-Psychology-FRQ-Review-Game-Concept-Application-Bucket-Challenge-16965193
```

Before launch, replace all placeholders with live TPT links.

---

# Product Card QC

A product card is ready when it answers:

- What is the product?
- What do students do?
- What is it best for?
- What does the teacher receive?
- Is the no-login/tech language accurate?
- Is the TPT action clear?
- Does the screenshot have alt text?
- Can the card be updated later without redesigning the page?
