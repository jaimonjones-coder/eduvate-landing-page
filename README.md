# Eduvate Classroom Apps Landing Page V1.0A

## Deployment-ready package

This is the final V1.0A static Next.js landing page package for **Eduvate Classroom Apps**. It includes:

- live TPT store and product links
- live Google Form update-list link
- Eduvate contact email
- selected individual product screenshots
- reusable product data
- reusable product collection data
- responsive Tailwind styling
- accessibility-minded headings, external-link labels, and screenshot alt text

## Purpose

This landing page is designed to act as:

- a brand home
- a product proof hub
- a TPT traffic driver
- an email update-list capture page

V1.0A intentionally does **not** include a backend, login system, blog, hosted product library, payment processing, newsletter automation, or custom-build services page.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Page structure

1. Header + Hero
2. Start with Free AP Psychology Apps
3. Featured / New from Eduvate
4. Why Eduvate Is Different
5. How Teachers Use the Apps
6. Product Collections
7. Join Updates + Contact

A compact trust strip appears directly under the hero rather than as a separate major section.

## Live links included

- Main TPT store: https://www.teacherspayteachers.com/store/eduvate-classroom-apps
- Google Form update-list link: https://forms.gle/yZCrAmU6JjY2CxzQ9
- Contact email: eduvateclassroomapps@gmail.com
- Research Methods Detective: https://www.teacherspayteachers.com/Product/AP-Psychology-Research-Methods-Activity-Free-Case-File-App-16960561
- AAQ Writing Trainer Lite: https://www.teacherspayteachers.com/Product/AP-Psychology-AAQ-Writing-Practice-Free-Writing-Trainer-App-16961566
- Unit 0 Science Practices Skill Sprint: https://www.teacherspayteachers.com/Product/AP-Psychology-Science-Practices-Skill-Sprint-Unit-0-Research-Data-Practice-16961090
- FRQ Bucket Challenge: https://www.teacherspayteachers.com/Product/AP-Psychology-FRQ-Review-Game-Concept-Application-Bucket-Challenge-16965193

The general **View Free Apps on TPT** button currently points to the main Eduvate TPT store because no single TPT free-products collection link was provided. The three free product cards each use their own direct TPT product URL.

## Selected screenshot assets included

Primary product-card screenshots:

- `public/screenshots/research-methods-detective.png`
- `public/screenshots/aaq-writing-trainer-lite.png`
- `public/screenshots/unit-0-science-practices-skill-sprint.png`
- `public/screenshots/frq-bucket-challenge.png`

Supporting screenshots for future product proof sections:

- `public/screenshots/research-methods-detective-printable-backup.png`
- `public/screenshots/unit-0-science-practices-data-claim.png`
- `public/screenshots/unit-0-science-practices-argument-builder.png`
- `public/screenshots/frq-bucket-challenge-cover.png`
- `public/screenshots/frq-bucket-challenge-app-home.png`
- `public/screenshots/frq-bucket-challenge-concept-scenario-task-buckets.png`
- `public/screenshots/frq-bucket-challenge-review.png`
- `public/screenshots/frq-bucket-challenge-privacy.png`
- `public/screenshots/aaq-writing-trainer-draft-builder.png`
- `public/screenshots/aaq-writing-trainer-final-draft.png`

## Local preview

Unzip this package, open a terminal in the `eduvate-landing-page` folder, then run:

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Production build

```bash
npm run build
npm run start
```

## Vercel deployment notes

1. Push the `eduvate-landing-page` folder to a GitHub repository.
2. Import the repository in Vercel.
3. Use the default Next.js settings.
4. Deploy.
5. Confirm the live TPT and Google Form links after deployment.

## Netlify deployment notes

1. Push the `eduvate-landing-page` folder to a GitHub repository.
2. Create a new Netlify site from Git.
3. Use the Next.js build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Use Netlify's Next.js support/plugin if prompted.
5. Confirm the live TPT and Google Form links after deployment.

## Updating products later

Update product cards in:

```text
lib/products.ts
```

Update product collections in:

```text
lib/collections.ts
```

Replace screenshot files in:

```text
public/screenshots/
```

Keep screenshot filenames stable if possible so product data does not need to change.

## Final pre-launch check

Before sharing publicly:

1. Run `npm install`.
2. Run `npm run dev`.
3. Check the homepage on laptop and mobile width.
4. Click every TPT link.
5. Click the Google Form update-list link.
6. Confirm screenshots are loading.
7. Confirm the no-login wording is accurate for the listed standalone apps.
8. Confirm the footer non-endorsement language is visible.
