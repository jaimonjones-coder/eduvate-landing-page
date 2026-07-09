# Next Prompt for Eduvate Landing Page Build V1.0A

Use this prompt in the Coding/Web Build folder after reviewing the content source files.

---

You are working inside the Coding/Web Build folder.

Product:
Eduvate Classroom Apps Landing Page V1.0A

Stage:
Static Landing Page Build

Goal:
Build a polished evergreen landing page for Eduvate Classroom Apps that acts as a brand home, product proof hub, TPT traffic driver, and email update-list capture page.

Use the approved content source files:
- Eduvate_Landing_Page_Content_Source_V1_0A.md
- Eduvate_Product_Card_Source_V1_0A.md
- Eduvate_Product_Collections_Source_V1_0A.md
- Eduvate_Email_Signup_Copy_V1_0A.md
- Eduvate_Visual_Direction_Guide_V1_0A.md
- Eduvate_Landing_Page_QC_Checklist_V1_0A.md

Technical direction:
Use Next.js, React, and Tailwind CSS.
Build a static landing page.
Use reusable product data and collection data files.
Use placeholder external links for TPT and Google Form if live links are not provided.
Do not build backend services.
Do not build a login system.
Do not build a product hosting system.
Do not build a blog.
Do not build newsletter automation.
Do not build a custom-build agency page.

Core positioning:
Eduvate builds teacher-ready AP Psychology classroom apps.

Hero headline:
Teacher-built AP Psychology classroom apps without the platform headache.

Hero subheadline:
Eduvate creates no-login classroom tools that help AP Psychology students practice research methods, writing, data interpretation, science practices, and review through polished app-based activities teachers can actually use.

Landing page structure:
1. Header + Hero
2. Start with Free AP Psychology Apps
3. Featured / New from Eduvate
4. Why Eduvate Is Different
5. How Teachers Use the Apps
6. Product Collections
7. Join Updates + Contact

Design direction:
Avoid generic teacher-resource styling.
The page should feel like a classroom app launch hub / Eduvate Classroom App Lab.
Use app preview panels, mission cards, skill badges, product screenshot frames, trust strips, and strong TPT CTAs.
The page should feel professional, modern, teacher-friendly, app-based, and AP Psychology specific.

Primary CTA:
Browse the TPT Store

Secondary CTAs:
Start with Free Apps
Join the Update List
View on TPT

Email signup:
Use a Google Form link or embed placeholder for V1.0A.
Signup copy:
Join the Eduvate update list for new AP Psychology classroom app releases, free product drops, and occasional teacher-built classroom tool updates.

Product card fields:
- title
- status
- priceType
- category
- shortDescription
- bestFor
- includes
- techNote
- useModes
- screenshot
- altText
- tptUrl
- featured

Initial product cards:
- Research Methods Detective
- AAQ Writing Trainer Lite
- Unit 0 Science Practices Skill Sprint
- FRQ Bucket Challenge

Product collections:
- Research Methods + Science Practices
- Writing Practice: AAQ / EBQ / FRQ
- Data Interpretation Challenges
- Game-Based Review
- Classroom Routines + Skill Sprints

Required output:
Create a complete Next.js landing page project with:
- file structure
- working code
- reusable product data file
- reusable collections data file
- responsive Tailwind styling
- accessible headings, links, buttons, and alt text
- placeholder screenshot paths
- placeholder TPT links
- placeholder Google Form update-list link
- setup instructions
- deployment notes for Vercel or Netlify
- post-build QC notes

Recommended file structure:
eduvate-landing-page/
  app/
    page.tsx
    layout.tsx
    globals.css
  components/
    Header.tsx
    Hero.tsx
    TrustStrip.tsx
    FreeApps.tsx
    FeaturedProduct.tsx
    ProductCard.tsx
    ProductCollections.tsx
    WhyEduvate.tsx
    ClassroomWorkflow.tsx
    EmailSignup.tsx
    Footer.tsx
  lib/
    products.ts
    collections.ts
  public/
    screenshots/
    logos/

Important:
Keep the page evergreen. The Eduvate identity should remain stable while the Featured/New product section and product cards can be updated as new products launch.
Make the free app path appear before the paid product section.
Make TPT the primary conversion path.
Keep the email update list simple.
Do not overclaim no-login or data privacy language.
Do not use official AP endorsement language.
Do not make Eduvate look like a custom software agency in V1.0A.
