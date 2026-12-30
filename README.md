# Aisha Hassan — Developer Portfolio

A multi-page, light-mode prismatic developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Mermaid v13**.

- **Live Portfolio:** https://aisha-portfolio-tau-two.vercel.app
- **GitHub:** https://github.com/aisha-14
- **Repository:** https://github.com/aisha-14/aisha-portfolio
- **LinkedIn:** https://www.linkedin.com/in/aisha-hassan-184044283
- **Email:** `iaishahassan14@gmail.com`

Auto-deployed on Vercel from the `main` branch of `aisha-14/aisha-portfolio` (zero extra environment variables required).

## Routes

| Route | Description |
| :--- | :--- |
| `/` | Editorial hero, 3D-tilting spatial telemetry deck, verified sparkline strip, 6-card Bento grid, and lens-ordered Selected Work |
| `/work` | Full project archive filterable by role lens (`?lens=`) |
| `/work/[slug]` | Pre-rendered case studies with problem, architecture diagram (Mermaid v13), highlights, and QA outcomes |
| `/experience` | Internships (`SEED Infotech`, `InternBee`, `Internshipwala Careers`), education, certifications, and skills matrix |
| `/about` | Engineering background, portrait, and focus areas |
| `/contact` | Copy-to-clipboard email/phone cards, social links, contact form, and resume PDF viewer/download |

## Dynamic Role-Adaptive Lenses (`?lens=`)

Append a `?lens=` parameter to tailor the accent palette, hero headline, highlighted skills, and project ordering when sharing your portfolio with specific hiring teams:

- `?lens=all` — Default cross-domain view (Violet · Cobalt · Rose)
- `?lens=fullstack` — Full-Stack Web focus (Cobalt · Cyan)
- `?lens=java` — Java / Backend & Core CS focus (Indigo · Amber)
- `?lens=data` — Data Science, SQL & ML Data QA focus (Emerald · Teal)
- `?lens=enterprise` — SAP ABAP, DDIC & Enterprise Systems focus (Orchid · Rose)

Use the **Copy link** button beside the lens switcher to grab the exact shareable URL for the active view.

## Editing Content

All copy, links, metrics, internships, certifications, skills, and project case studies are centralized in one file:

```text
src/data/portfolio.ts
```

### Replacing Drop-In Assets

- **Portrait:** Replace `public/images/portrait.jpg` (automatically cropped inside a circular frame with a matte-black `AH` monogram fallback if missing).
- **Resumes:** Replace `public/resume/Aisha_Hassan_Resume.pdf` (Data & Systems edition) and `public/resume/Aisha_Hassan_FullStack_Resume.pdf` (Full-Stack edition). Existence is checked server-side to avoid 404 console errors.
- **Contact form endpoint (optional):** Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in your environment variables to submit messages directly via Formspree. Without it, the form cleanly opens the visitor's default email client (`mailto:`).

## Local Development

```bash
npm install
npm run dev
```

Verify types and build for production:

```bash
npx tsc --noEmit
npm run build
npm run start
```
