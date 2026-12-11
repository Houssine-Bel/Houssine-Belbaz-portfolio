# Digital exhibition — 11 December 2026

## Recovery copy

Before replacing the rejected implementation, a source/assets backup was created at:

`C:/Users/Belba/Desktop/portfolio-backups/before-exhibition-2026-12-11-112557/`

It includes the previous `src`, `public`, scripts, dependency manifests, configuration and documentation. `RECOVERY.txt` records the original Git HEAD. `.git` and `node_modules` are excluded; reinstall dependencies from the saved lockfile when restoring. Existing `.env` files were left untouched in the workspace. No commit, push or deployment was performed by this rebuild.

## Direction

An exhibition, with the actual work as its subject. Oversized Anton typography, Manrope body text, ink/white contrast and one vermilion signature accent replace the rejected cyber direction. Project surfaces borrow solid colors from the work itself. There are no glass panels, decorative gradients, star fields, custom cursor renderers or cyber portrait transitions.

The page sequence is:

1. A typographic fullscreen identity, with a live preview of real work.
2. A project directory and six individually directed project chapters: MadarStop, Think OS, ESO, ARZ CRM, SAFUHAR and AI Content Agent.
3. A human interlude with the original portrait, biography and an editorial expertise disclosure list.
4. Experience, education, redacted diplomas, certifications and language levels.
5. A vermilion closing, real contact links, the retained contact form and a quiet footer.

## Source architecture

All presentation code is new in `src/exhibition/`:

- `Header.tsx`: compact branding, navigation, language selector and native mobile menu.
- `Hero.tsx`: masked kinetic name and the scroll-controlled image portal.
- `SelectedWork.tsx`: reusable `ProjectChapter` scenes, independent pins, image compositions and full-view entry points.
- `MediaViewer.tsx`: same-page native dialog for real screenshots and redacted diplomas.
- `Profile.tsx`: biography, expertise and preserved résumé content.
- `Contact.tsx`: typographic closing, contact links, native form and footer.
- `ScrollEngine.tsx`: one desktop Lenis instance, GSAP ticker synchronization, in-page navigation and viewer scroll suspension.
- `motion.ts`: motion registration, breakpoints and easing.
- `copy.ts`: four-language presentation copy.
- `projects.ts`: typed project/media data.
- `exhibition.css`: the complete new design system and responsive presentation.

`App.tsx` retains localized SEO and language persistence and composes the new experience. `main.tsx` loads only the new fonts and stylesheet. Old component/style/motion files were removed after the recovery copy was verified. Original portrait, CVs, redacted diplomas and valuable project assets remain available.

`public/favicon.svg` and `public/og-image.png` were rebuilt for the new identity. The sharing image is a 1200 × 630 capture of the new Hero composition.

## Add or edit a project

Each `ExhibitionProject` contains:

```ts
{
  slug, title, kind,
  category, description, contribution, // localized text
  tools,
  media: { desktop: [], mobile: [], additional: [] },
  websiteUrl, // optional; no URL is invented when unknown
  theme: { surface, ink },
  composition,
  detailPosition,
}
```

A `ProjectShot` has `src`, intrinsic `width` and `height`, a localized `caption`, and optional `demo` / `long` flags. Add actual phone screenshots to `media.mobile`; the scene then supports a narrow mobile composition. Empty media produces a clearly marked placeholder rather than a fabricated screenshot. The directory and Hero project count derive from the data.

At present, the supplied new captures are desktop images. Additional images are actual second screens where available. A labeled crop is an **interface detail**, not a claimed mobile implementation.

## Color and typography controls

The `:root` block in `exhibition.css` owns:

- `--paper`, `--ink`, `--accent`, `--muted`, `--rule`.
- `--font-latin`, `--font-display`, `--font-body`.
- `--gutter`, `--ease`, `--duration`.

Arabic uses system Tahoma/Arial with its own type spacing and line-height. Latin project brand names retain Anton. Hero sizes are bounded by both width and viewport height. Each project's solid canvas and ink colors live in `projects.ts`.

## Scroll system

- Desktop enhancement requires at least 1100px width and 700px height, a fine pointer, hover support and no reduced-motion preference.
- The Hero pins for approximately `0.95 × viewport height`. Its name splits apart while the real image portal moves and grows toward the viewport center.
- Each project pins independently for `max(1.65 × viewport height, 1250px)`. The primary capture grows and straightens, the title scales into a label, and the composition opens into another real screen or a labeled detail crop.
- Standard entrances use `EASE` in `motion.ts` (`expo.out`). Scene transitions use `power2.inOut`; direct progress bars use a one-to-one mapping. Scrub response is controlled by `0.65` / `0.7` in the relevant timeline.
- On mobile/coarse/short viewports, images remain in natural document flow. There is no pinning, heavy scrub or Lenis. Secondary real images stay visible as a stacked composition.
- Reduced motion uses a complete static layout with no ScrollTriggers or entrance transforms.
- MatchMedia contexts, observers, event listeners and Lenis/ticker integration clean up on resize, language changes and unmount.

Motion changes transforms/opacity. Images carry intrinsic dimensions, use compressed WebP and lazy loading, except the opening project preview. There is no continuous decorative drawing loop.

## Preserved behavior

Project images and diplomas open in the same page with native dialog focus containment, Escape closing, keyboard image navigation and trigger focus restoration. CV links remain real PDF downloads. Native contact validation and the existing FormSubmit action remain intact. Social, e-mail and phone links retain their original destinations.

## Verification

See [design-qa.md](design-qa.md) for build, lint, browser checks and local evidence. The preview is local; deployment remains a separate user decision.
