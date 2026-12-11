# Houssine Belbaz — Digital exhibition

A personal portfolio built around real websites, business applications and automation work. React 18, TypeScript, Vite, Tailwind CSS, GSAP/ScrollTrigger and Lenis. French, English, German and Arabic/RTL.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173/`.

```bash
npm run lint
npm run build
npm run preview
```

The build includes TypeScript validation and writes `dist/`. Vite serves from `/`. Nothing is deployed by these commands.

## Content

- `src/exhibition/projects.ts`: the six project chapters, real screenshots, themes, descriptions and optional website URLs.
- `src/exhibition/copy.ts`: new interface copy in four languages.
- `src/locales/`: preserved biographical information, experience, skills, education, certifications, language levels and contact form labels.
- `public/images/work/`: new website captures and application captures with demonstration data.
- `public/images/diplomas/`: existing redacted diploma images.
- `public/cv/`: existing French and English PDFs.

The contact form keeps its existing FormSubmit action. Local verification does not send a message.

See [REBUILD.md](REBUILD.md) for architecture, motion controls, responsive behavior and recovery instructions. See [ASSET-NOTES.md](ASSET-NOTES.md) for screenshot provenance and demonstration data, and [design-qa.md](design-qa.md) for verification.
