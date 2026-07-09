# Final Deployment Readiness Log V1.0A

## Product

Eduvate Classroom Apps Landing Page V1.0A

## Package status

Ready for local preview and deployment through a Next.js-compatible host such as Vercel or Netlify.

## Completed updates

- Merged live TPT links from the live-link package.
- Merged selected individual screenshot assets from the screenshot-update package.
- Preserved the seven-section evergreen landing page structure.
- Preserved reusable product and collection data files.
- Updated product-card screenshots to use selected individual files.
- Updated product-card image styling to `object-contain` so screenshots are not cropped aggressively.
- Added live Google Form update-list link.
- Added Eduvate contact email.
- Confirmed no active placeholder-token values remain in source files.
- Confirmed primary screenshot paths referenced in `lib/products.ts` exist in `public/screenshots/`.

## Live links included

| Destination | URL |
|---|---|
| Main TPT store | https://www.teacherspayteachers.com/store/eduvate-classroom-apps |
| Google Form update list | https://forms.gle/yZCrAmU6JjY2CxzQ9 |
| Research Methods Detective | https://www.teacherspayteachers.com/Product/AP-Psychology-Research-Methods-Activity-Free-Case-File-App-16960561 |
| AAQ Writing Trainer Lite | https://www.teacherspayteachers.com/Product/AP-Psychology-AAQ-Writing-Practice-Free-Writing-Trainer-App-16961566 |
| Unit 0 Science Practices Skill Sprint | https://www.teacherspayteachers.com/Product/AP-Psychology-Science-Practices-Skill-Sprint-Unit-0-Research-Data-Practice-16961090 |
| FRQ Bucket Challenge | https://www.teacherspayteachers.com/Product/AP-Psychology-FRQ-Review-Game-Concept-Application-Bucket-Challenge-16965193 |

## Selected primary product-card screenshots

| Product | Screenshot |
|---|---|
| Research Methods Detective | `public/screenshots/research-methods-detective.png` |
| AAQ Writing Trainer Lite | `public/screenshots/aaq-writing-trainer-lite.png` |
| Unit 0 Science Practices Skill Sprint | `public/screenshots/unit-0-science-practices-skill-sprint.png` |
| FRQ Bucket Challenge | `public/screenshots/frq-bucket-challenge.png` |

## Deployment notes

This is a Next.js source project. It does not include an `index.html` file because the homepage is generated from:

```text
app/page.tsx
```

Deploy through Vercel or Netlify by connecting the project to GitHub, or preview locally with:

```bash
npm install
npm run dev
```

## Remaining manual checks

- Run the local dev server.
- Visually inspect the page.
- Click all external links.
- Confirm the Google Form is public.
- Confirm TPT links open correctly.
- Confirm screenshots look good at desktop and mobile widths.
- Confirm all product wording remains accurate and avoids official AP endorsement language.

## Build note

A package lock file is included for deployment consistency. Dependencies are not included in this ZIP; Vercel, Netlify, or local `npm install` will install them.
