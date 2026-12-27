# Tikora Wallpaper

A dedicated TIKORA tikora wallpaper library and delivery package.

## Scope
- Curated, searchable catalog with category filters and favorites.
- Preview, select, reset, and per-user preferences through the existing TIKORA account.
- Accessible controls, reduced-motion compatibility, and safe fallbacks.
- Platform-aware asset delivery; no new identity provider or separate sign-in.

## Current status
Repository foundation and catalog are initialized. Audio/image media marked `planned` are not yet produced or cleared for release. Do not represent placeholders as playable assets. Complete production, licensing, device testing, host integration, and release gates before production rollout.

## Structure
- `catalog/catalog.json`: stable catalog IDs and metadata.
- `assets/`: media organized by type.
- `scripts/validate-catalog.mjs`: catalog integrity checks.
- `docs/acceptance.md`: release acceptance requirements.

## Run validation
`npm run validate`
