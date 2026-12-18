# RX Square — Train. Build. Succeed.

Frontend-only website for **RX Square** built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Editing Content (JSON-Driven)

All page copy, navigation links, contact details, image paths, and SEO metadata live in `/src/content/`:

- `global.json` — Site metadata, navbar links, footer columns, contact info, social URLs, partner names
- `home.json` — Home hero, stats, why choose us, process steps, software showcase, testimonials, FAQ preview
- `about.json` — Story, mission/vision, 5-year timeline, team members, values, achievements
- `services.json` — Service overview and approach
- `training.json` — Insurance training courses (`/training` and `/training/[slug]`), batches, syllabus, FAQ
- `software.json` — Offerings, tech stack, delivery process, case studies, pricing models
- `exam-prep.json` — Mock test packs, interactive sample questions, pricing plans, FAQ
- `projects.json` — Portfolio filters and case cards
- `blog.json` — Articles for `/blog` and `/blog/[slug]`
- `careers.json` — Perks, filter options, job openings
- `contact.json`, `enquiry.json`, `faq.json`, `privacy.json`, `terms.json` — Page-specific copy & SEO

Images live in `/public/images/` and `/public/logo.webp`. Replace `/public/logo.webp` (or update `site.logo` in `src/content/global.json`) to swap the brand mark.

## Changing Theme Colors

The 3-color palette is centralized in `/src/config/theme.ts`:

- `primary`: `#F9B21A` (Brand Gold)
- `secondary`: `#0B1220` (Deep Navy)
- `accent`: `#14B8A6` (Teal Accent)

These values feed CSS variables in `/app/globals.css` (`--brand-primary`, `--brand-secondary`, `--brand-accent`, `--primary`, `--secondary`, `--accent`). Users can also preview live color changes from the floating **Theme** button, which persists to `localStorage`.

## Connecting a Form Backend

All forms (Contact, Multi-step Enquiry, Careers Application, Newsletter, and Book Free Demo modal) are validated with `react-hook-form` + `zod` and route through a single handler in `/src/lib/forms.ts`:

```ts
export async function submitForm(
  endpoint: FormEndpoint,
  data: Record<string, unknown>,
): Promise<SubmitResult>
```

Replace the body of `submitForm` with a `fetch` call to Formspree, EmailJS, Resend, or your API endpoint to wire all forms at once.

## Scripts

- `npm run dev` — Start development server on port 3000
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type check
