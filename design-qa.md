# Exhibition rebuild verification — 11 December 2026

This report describes the new implementation in `src/exhibition/`. The previous cyber design and its QA report are superseded; their recovery copy is outside the repository as documented in `REBUILD.md`.

## Visual direction and review

The rendered experience was inspected in fresh headless Chrome sessions through Playwright, without accessing the user's browser profile or using Computer Use.

Reviewed views include the opening typographic Hero and enlarged image portal; the primary and spread states of MadarStop; Think OS's real task/CRM screens; ESO's interface detail; the biography and portrait; the résumé; and the large red contact closing. Mobile captures cover the Hero, project directory, real project images, About and Contact.

The application image edits were inspected for their demonstration values and generic names. A small CRM sublabel was corrected in a second edit. The website captures remain the user's actual supplied layouts.

## Initial checks

- Production build and TypeScript: passed.
- ESLint: passed.
- First browser pass: no runtime errors; six independent project pins plus the Hero pin.
- Mobile 390px: native scrolling, no pins and no horizontal page overflow.
- Responsive sweep: FR/EN/DE/AR at 320px and 390px, all chapters present and no horizontal page overflow.

## Refinements from rendered evidence

- Corrected the project-title end position so the shrinking title stays inside its mask.
- Reduced Arabic mobile Hero size and adjusted the portal position to separate the name from the image.
- Bounded large-screen Hero typography by viewport height as well as width.
- Hid the small portal icon as the image expands, keeping the screenshot unobstructed.
- Added a safe, explicitly marked media-empty state for future project entries.

## Evidence

The final journey run passed **41 / 41 checks**, with zero browser runtime errors. It covered actual Hero growth, all six transforming project scenes, same-page image viewing, real second-screen navigation, keyboard controls, Escape/focus/scroll restoration, both redacted diplomas, both PDF downloads, native form validity without submission, retained contact/social destinations, menu behavior, live language switching and desktop/mobile cleanup.

Desktop → mobile removes all seven pins; returning to desktop restores exactly seven, without duplicates. Reduced-motion FR/EN/DE/AR has no pins or ScrollTriggers. Arabic 320/390 names are separated from the image. Hero layouts were also checked at 1440 × 720, 1920 × 1080 and 2560 × 1080.

Final production build / TypeScript and lint passed after the refinements. `git diff --check` passed. The build contains the new demonstration captures and does not contain the retired ARZ/Think OS captures. JavaScript is 416.54 KB / 141.75 KB gzip; CSS is 36.90 KB / 11.08 KB gzip. The social preview was rebuilt from the new Hero at 1200 × 630.

A short warmed headless Chrome scroll sample moved 968px through a project scene: desktop median/p95 frame intervals were 16.7/16.8ms; mobile 16.6/16.9ms. No long tasks occurred in those samples. These are observations on this local environment, not a performance guarantee for other devices.

Local captures and reports are in:

`C:/Users/Belba/AppData/Local/Temp/portfolio-browser-tools/captures/exhibition-2026-12-11/`

They are temporary review evidence rather than application dependencies. No contact message, push or deployment was performed. Final functional checks are recorded in `journey.json` in that directory.
