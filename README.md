# Application developer portfolio

A complete single-page portfolio built with Next.js App Router, React, strict TypeScript, and Tailwind CSS. Includes a dark cyan theme, responsive navigation, a code-editor hero, an eight-item technology grid, three typed project cards, local SVG placeholder images, and a recruiter contact form.

## Run locally

Use Node.js **22.18+** (Node.js 24 is also supported).

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Dependencies have already been installed in this workspace; `npm ci` is for a fresh checkout.

For a production preview:

```bash
npm run build
npm start
```

## Source files

| File | Purpose |
| --- | --- |
| `src/app/page.tsx` | Complete main page, all four sections, and mapped project cards |
| `src/app/layout.tsx` | Root layout, bundled fonts, and page metadata |
| `src/app/globals.css` | Tailwind theme tokens, responsive layout, focus states, and reduced-motion styles |
| `postcss.config.mjs` | Tailwind PostCSS integration |
| `src/types/portfolio.ts` | `Project`, `Skill`, `ContactFormData`, `ContactErrors`, and `ContactStatus` types |
| `src/data/portfolio.ts` | Editable identity, skills, and mock project array |
| `src/components/contact-form.tsx` | Strictly typed controlled form with accessible validation |
| `src/components/navigation.tsx` | Desktop/mobile navigation and keyboard support |
| `src/components/developer-visual.tsx` | Decorative code-editor hero illustration |
| `src/lib/contact.ts` | Input validation and safely encoded email draft construction |
| `public/projects/` | Three original, editable SVG project placeholders |

Tailwind CSS 4 uses `@import "tailwindcss"` and CSS theme tokens in `globals.css`, with `@tailwindcss/postcss` in `postcss.config.mjs`. No `tailwind.config.ts` is needed for this setup. See the [official Next.js integration guide](https://tailwindcss.com/docs/installation/framework-guides/nextjs).

## Customize

1. Set your name, title, availability, and actual email in `src/data/portfolio.ts`.
2. Replace the sample branding in `navigation.tsx`, `developer-visual.tsx`, `page.tsx`, and `app/icon.svg` as needed.
3. Replace the `projects` array with your own titles, descriptions, images, technologies, demo URLs, and repository URLs. The supplied Commerce, Cal.com, and Excalidraw entries are **public open-source examples**, not claims that you built them. Their preview images are original illustrative placeholders, not product screenshots.
4. Update the technology list and section copy to match your experience.
5. Remove the demo-content/sample-email notices once the content is personalized. Update the metadata in `layout.tsx` and change `robots` to `{ index: true, follow: true }` when ready for indexing.

## Contact behavior

The form holds `name`, `email`, `company`, and `message` in `useState<ContactFormData>`. Name, email, and message are required; company is optional. Invalid values receive inline errors linked to their inputs, and the first invalid input receives focus.

Valid submission opens an encoded `mailto:` draft. The visitor **must send the message from their email application**; the interface does not claim delivery, and it preserves entered content. If an email app is unavailable, the status message includes a direct contact address. The supplied `aaron@example.com` is a placeholder and must be replaced.

No email backend, account, API key, or form-data storage is configured. To add direct delivery later, replace the mailto handoff with a server endpoint and your chosen email provider; keep provider secrets on the server.

## Verification

```bash
npm test
npm run typecheck
npm run build
```

The tests cover required-field whitespace, malformed addresses, optional company values, plus-addressed email, Unicode/reserved-character encoding, and email subjects with and without company details.

An optional browser check uses Playwright and an installed Microsoft Edge browser. Start the production preview in a separate terminal, then run:

```bash
npm run test:browser
```

To use an installed Chrome browser in PowerShell:

```powershell
$env:QA_BROWSER_CHANNEL = "chrome"
npm run test:browser
```

Set `QA_URL` to test a different local port. No browser download is required if Edge or Chrome is installed. Browser QA checks 320/390/768/1024/1440px widths, mobile-menu behavior, invalid-form focus, email-handoff feedback, retained form values, 200% page zoom and text resizing, runtime errors, and automated axe WCAG A/AA checks. Screenshots are written to the ignored `.qa/` folder.

Verified in this workspace: all 5 unit tests, strict type checking, production build, and the browser checks pass. Automated accessibility checks supplement keyboard and visual review; they do not establish a complete accessibility certification.
