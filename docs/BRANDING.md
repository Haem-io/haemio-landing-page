# haem.io branding

This application follows the main haem.io WebGUI visual system. The selected
mark is the green open helix (option E), alongside the lowercase haem.io wordmark.

Shared tokens and self-hosted Inter fonts are defined in `src/app/brand.css`.
Use `#147B63` for primary actions, `#00897B` for the helix, slate text and pale
neutral surfaces. Keep clinical status colours and their labels intact.

The canonical guide and asset tools live in the haem.io-webgui repository:
`docs/brand/README.md`, `scripts/generate-favicon.mjs` and
`scripts/sync-brand.mjs`. With these repositories checked out as siblings, run
`node scripts/sync-brand.mjs --check` from haem.io-webgui to detect differences.
Do not edit one app's shared brand copy independently.

Use the local BrandLogo component for navigation and authentication surfaces.
Marketing pages may use larger typography and spacing; app forms and tables
should remain compact and legible. Check desktop and mobile layouts, keyboard
focus and readable status messages after styling changes.
