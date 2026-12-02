# Deaf Safaris coding guide

## Session continuity (every build or design task)

- Before working, read `docs/handoff.md` for the current stopping point and `docs/progress.md` for history. Verify both against the working tree; older notes may be stale.
- Update `docs/handoff.md` after each meaningful section or milestone, before switching tasks, and before ending a session. Save checkpoints during long tasks so a context limit or interruption does not lose the work state.
- Record the current objective, completed work, work in progress, exact stopping point, affected files, checks and their results, blockers or pending decisions, and the next concrete step. Distinguish verified facts from historical reports and untested work.
- Add a dated entry to `docs/progress.md` when a milestone is completed. Keep the handoff concise and current; preserve history in the progress log.
- Preserve existing staged, unstaged, and untracked work. Record commit/deployment status accurately; never imply local changes are published.
- These files are the shared handoff for Codex, Cursor, Antigravity, and other assistants. Do not rely on chat history alone or store secrets in the notes.

## Project approach

- Build and review one page section at a time.
- Keep components organized by role in `src/components/`:
  - `src/components/layout/` — global chrome (`Header.js`, `UtilityBar.js`, `Brand.js`, `Footer.js`, `PageBanner.js`, `FloatingWhatsApp.js`, `Chat.js`)
  - `src/components/home/` — active homepage sections (`Hero.js`, `HomeStory.js`, `ShowcaseBanner.js`, `TripCards.js`, `PartnerEcosystem.js`, `GalleryPreview.js`, `Guides.js`, `VisitorReviewsBand.js`)
  - `src/components/pages/` — dedicated hash-routed inner pages (`AboutPage.js`, `BookingRequest.js`, `DestinationListings.js`, `DestinationPages.js`, `PhotoGallery.js`, `Reviews.js`, `TravelInsights.js`, etc.)
  - `src/components/shared/` — reusable UI cards and helpers (`TourCard.js`, `ReviewCards.js`, `ReviewForm.js`, `PawTrail.js`, etc.)
  - `src/components/legacy/` — archived older components kept for test coverage
- Assemble components in `src/main.js`; do not hide page order in unrelated files.
- Keep content factual. Use an explicit draft or placeholder when information has not been approved.
- Do not add bookings, payments, backend logic, external trackers, or unapproved third-party dependencies without discussion.

## Design and accessibility

- Start with mobile layouts, then enhance for larger screens.
- Use semantic HTML landmarks and heading levels.
- All interactive elements must work by keyboard and retain visible focus styles.
- Maintain readable colour contrast and respect `prefers-reduced-motion`.
- Use descriptive alternative text for approved imagery. Videos require captions before publishing.

## Styling

- Define shared colours, typography, spacing, radii, shadows, and transitions in `src/styles/tokens.css`.
- Put global rules in `src/styles/global.css` and component-specific rules in `src/styles/components.css`.
- Reuse the shared `.button` styles. Explain when a token or shared style change could affect another section.

## Before a commit

1. Run `npm run check`.
2. Run `npm run build`.
3. Review every diff in VS Code Source Control.
4. Update `docs/progress.md` with completed work and the next step.
5. Commit only reviewed files for the current milestone.
