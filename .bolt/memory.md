# Project memory

## Product intent & audience

- SCREW: a Steam-inspired desktop gaming platform UI (web app), built on a pre-existing SCREW codebase with its own chrome and routing.
- Core surfaces: Store, Library, game detail, Downloads, plus a Shift + Tab in-game overlay that must remain intact and available during gameplay.
- Audience inferred: users wanting a faithful Steam-like experience; layouts are rebuilt pixel-faithfully from reference screenshots.

## Brand personality & voice

- Steam-like gaming aesthetic with SCREW's own blue identity (distinct from Steam's palette).

## Visual design & UX direction

- Reference artwork: `games.ts` holds exact crop coordinates from reference screenshots (library covers, store deals, downloads banner, friend avatars) pointing to CDN-hosted images; used as visual sources for rebuilding layouts.
- Features shipped: game search, library view switching, game detail with achievements, download management, game launching.
- Responsive layouts with clickable actions on every new page.

## Decisions, constraints & rationale

- The workspace resets between exchanges; the project must be re-extracted from the zip each session before work continues.
- Preserve the existing SCREW architecture, chrome, game data, and routing; replace only placeholder routes with real content.
- Launching a game from library flow must keep the overlay available (overlay architecture untouched).
- Production build verified passing after changes.
- Reference specs may arrive as text documents (e.g., `screw_type.txt` Steam-overlay spec); image files may not arrive, so follow text specs in that case.

## Open questions & assumptions

- Assumed the CDN-hosted screenshot references remain valid for future fidelity work.
- No `.bolt/prompt` global instructions provided yet; none assumed.
- Achievements, friends, and downloads may need deeper functionality beyond current UI states.