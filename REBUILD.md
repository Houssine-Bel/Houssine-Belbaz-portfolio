# Dark blue version restored — 11 December 2026

The user explicitly selected the earlier dark blue portfolio with the original portrait and animated blue wave. That visual baseline comes from commit 6d2ade5e020b9d90ccf4f8be7bc643423c2b6386.

The subsequent red/black and light editorial redesigns are superseded. Their source is recoverable in:
C:/Users/Belba/Desktop/portfolio-backups/before-dark-blue-restore-2026-12-11-160643/

The checkpoint contains the rejected working src, scripts, manifests, branding assets and documentation. Git history and existing .env files were left unchanged.

## Retained current work

The restored presentation contains all six current projects: MadarStop, Think OS, ESO, ARZ CRM, SAFUHAR and AI Content Agent. SAFUHAR replaces the former dental project. Current factual translations, demonstration app captures, original portrait, CVs, redacted diplomas and the known SAFUHAR website link are retained.

Old private app screenshots were not restored to public assets. Project media is mapped by slug in src/data/projectMedia.ts rather than by card position. The visible project counter is six.

## Current implementation

The restored components live in src/components/. Main styling is in src/styles/. The original Inter / Space Grotesk fonts and blue palette are explicitly defined in index.css and shared with Tailwind. Original wave, cursor and glass behavior are restored; this operation adds no new art direction.

Vite explicitly prebundles Framer Motion after switching back to the original dependencies. This fixes the stale optimized dependency response encountered during restoration. The existing development server was reused.

See design-qa.md for the actual browser checks and screenshots. Work remains local and uncommitted.
