# Deaf Safaris

## Continuing work with another AI

Start with [the current handoff](docs/handoff.md), then read [the project rules](AGENTS.md) and [the progress history](docs/progress.md). The handoff records where work stopped, what was checked, and the next step. Update it during build/design work and before ending a session.

Suggested prompt for Cursor, Antigravity, or another assistant: "Read AGENTS.md, docs/handoff.md, and the latest entries in docs/progress.md. Verify the working tree, preserve existing changes, and continue from the recorded next step. Keep the handoff updated as you work."

Deaf Safaris is a responsive safari website preview built with Vite and plain JavaScript. The homepage includes a photographic Hero, safari inspiration, a brand introduction, planning guidance, FAQs, and a local enquiry-brief builder. Business details awaiting approval are explicitly identified. The brief builder does not send messages or create bookings.

## Website organisation (Scannable Developer Map)

```text
deaf-safaris-Version-01.1/
├── index.html                        # HTML entry point & Google Fonts
├── wrangler.jsonc                    # Cloudflare Workers live deployment config (serves ./dist)
├── vite.config.js                    # Vite bundler config
├── package.json                      # npm scripts (dev, build, test, lint, format)
├── src/
│   ├── main.js                       # Page order, hash router & component initialization
│   ├── components/
│   │   ├── layout/                   # Always-visible site chrome
│   │   │   ├── Header.js             # Top navigation bar & mobile drawer
│   │   │   ├── UtilityBar.js         # Top contact bar (phone, email, language)
│   │   │   ├── Brand.js              # Deaf Safaris logo component
│   │   │   ├── Footer.js             # Site footer
│   │   │   ├── PageBanner.js         # Inner-page hero banner
│   │   │   ├── FloatingWhatsApp.js   # Floating bottom-right WhatsApp CTA
│   │   │   └── Chat.js               # Live support chat widget
│   │   ├── home/                     # Active homepage sections (top to bottom)
│   │   │   ├── Hero.js               # Top Hero banner + SafariPlanner glass section
│   │   │   ├── HomeStory.js          # #our-story (4 Deaf Safaris pillars + Know More)
│   │   │   ├── ShowcaseBanner.js     # Interactive Tanzania destination showcase
│   │   │   ├── TripCards.js          # Handpicked Journeys 3-card preview
│   │   │   ├── PartnerEcosystem.js   # Conservation & travel partner logos (draft)
│   │   │   ├── GalleryPreview.js     # Compact 4-photo gallery preview
│   │   │   ├── Guides.js             # Meet our team (Mike, Ertines, Hyune)
│   │   │   └── VisitorReviewsBand.js # Earthy 3-card visitor reviews preview
│   │   ├── pages/                    # Dedicated inner pages (opened via #hash links)
│   │   │   ├── AboutPage.js          # #about (story, values, team)
│   │   │   ├── BookingRequest.js     # #booking-request (3-step WhatsApp booking form)
│   │   │   ├── DestinationListings.js# #traveller-destinations (All Tours & Destinations)
│   │   │   ├── DestinationPages.js   # #place-* (11 individual destination guides)
│   │   │   ├── PhotoGallery.js       # #photo-gallery (full gallery + lightbox)
│   │   │   ├── Reviews.js            # #reviews (review composer + review library)
│   │   │   ├── TravelInsights.js     # #travel-insights (articles & stories)
│   │   │   ├── SafariResults.js      # #safaris (planner search results)
│   │   │   ├── Planning.js           # #planning (journey planning guide)
│   │   │   ├── Enquiry.js            # #enquiries (plain-text brief builder)
│   │   │   ├── MissionVisionPage.js  # #mission-vision
│   │   │   └── CertificatesPage.js   # #certificates
│   │   ├── shared/                   # Reusable cards & sub-components
│   │   └── legacy/                   # Archived older sections (not live, covered by tests)
│   ├── data/                         # Editable copy, destinations, photos, reviews, articles
│   ├── styles/
│   │   ├── tokens.css                # Design tokens (colours, fonts, spacing, radii)
│   │   ├── global.css                # Base reset, @font-face, shared buttons
│   │   └── components.css            # Section & component styles
│   ├── utils/                        # Interactive helpers (i18n, search, animations, analytics)
│   └── assets/
│       ├── fonts/                    # BrittanySignatureScript.ttf & InterVariable.woff2
│       ├── flags/                    # Language selector SVG flags
│       └── images/                   # Website photography & brand-icons/
├── scripts/                          # Developer scripts (test-phone.ps1, responsive-audit.js)
├── tests/                            # 45 automated unit & structural tests
├── docs/                             # Handoff notes, progress log, photo credits
└── client-materials/                 # Raw client proposals (.docx/.pdf) & original logo
```

### Quick "Where do I edit...?" guide

- **Top navigation / phone / email:** `src/components/layout/Header.js` & `UtilityBar.js`
- **Homepage hero & planner:** `src/components/home/Hero.js`
- **Homepage Deaf Safaris story & pillars:** `src/components/home/HomeStory.js`
- **Meet our team (guides):** `src/components/home/Guides.js`
- **3-step WhatsApp booking form:** `src/components/pages/BookingRequest.js`
- **All tours & destination details:** `src/data/destinations.js`, `src/data/destinationExperiences.js`, `src/components/pages/DestinationPages.js`
- **Section order & page routes:** `src/main.js`
- **Colours, fonts, spacing & layout CSS:** `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/components.css`

Run `npm run test` alongside `npm run check` and `npm run build` when changing the enquiry builder or page navigation. The brief form validates inputs in the browser, lets the visitor edit their answers, and downloads a `.txt` file on request. It has no backend or persistent storage.

Before publishing, approve the brand story, itineraries, contact details, and accessibility/service statements. Review desktop/mobile layouts, keyboard navigation, FAQ disclosures, and the complete brief/download flow. See [photo credits](docs/photo-credits.md) for the stock imagery; it does not depict confirmed company tours.

The [modern design refresh](docs/design-refresh.md) documents the transparent logo, Inter font, Jambo-inspired navigation, and hero animation controls. Hero scenes and captions are defined in `src/components/Hero.js`; photo files and descriptions are centralised in `src/data/photos.js`.

The Hero planning bar transfers preferences to the brief form. The Reviews section lets visitors select a rating, write a review, preview it, and download a text copy. Reviews stay in the current tab and are not submitted or published; live reviews require an approved service and moderation workflow. The shared layout uses 64px desktop side gutters, 16px mobile gutters, and 80px section spacing. Content is centred with a maximum width of 1280px; the header, Hero, sections, results, and Footer share this alignment.

## Requirements

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (Node 26 also works in this project)
- npm (installed with Node.js)
- Git, if you want to save milestones to GitHub

## Install and run locally

Open the integrated terminal in VS Code (`Terminal` > `New Terminal`) from the project folder, then run:

```bash
npm install
```

Downloads the development tools listed in `package.json` into `node_modules`. That folder is ignored by Git.

```bash
npm run dev
```

Starts Vite's local development server at `http://127.0.0.1:5173/`, matching the editor tasks and debugger. Use this numeric loopback address consistently instead of `localhost` to avoid IPv4/IPv6 hostname differences. Leave this terminal running while you work; Vite refreshes the browser after saved changes. If port 5173 is occupied, startup fails clearly instead of silently choosing another port; reuse the existing server only after checking it shows this project.

Press `Ctrl+C` in that terminal to stop the local server.

## Check and build

```bash
npm run check
```

Runs JavaScript linting and verifies formatting without changing files.

```bash
npm run format
```

Formats project files using Prettier.

```bash
npm run build
```

Creates an optimized production build in `dist/`. The output is ignored by Git.

```bash
npm run preview
```

Serves the built `dist/` folder at `http://127.0.0.1:4173/` so you can inspect the production build. Run `npm run build` first. This port is fixed too.

### Recovering a failed local preview

If the embedded preview shows `ERR_NETWORK_CHANGED (-21)`, reopen `http://127.0.0.1:5173/#main-content` after the connection settles. This is a browser network error that can occur before website JavaScript loads; the website cannot intercept that error screen or guarantee it never recurs. The `#main-content` fragment is the normal accessible skip-link target.

1. Check that the development terminal still shows Vite running. If it stopped, run `npm run dev` and wait for the `Local` address before opening the preview.
2. Reload the preview using the numeric address above. If the embedded browser remains stuck, close that preview tab and reopen it, or open the same address in Edge/Chrome.
3. If it also fails in a normal browser while Vite is running, check for ongoing Wi-Fi, VPN or network-adapter changes. Do not repeatedly start more servers or change ports to hide the failure.

For assistants: verify the server responds with this project's HTML before sharing a preview URL, and record the live address in `docs/handoff.md`. Recheck availability each session; a previously running server is not guaranteed to survive closing its terminal or restarting the computer.

## Where to make changes

- Destination discovery below the Hero: `src/components/Destinations.js` and `src/data/destinations.js`. Content sources and interaction notes are in `docs/destination-content.md`.
- Safari search results and controls: `src/components/SafariResults.js`; URL preferences and filtering: `src/utils/safariSearch.js`.
- The Hero's **Search safaris** button opens `#safaris` with the selected preferences in the URL. Results show existing draft expeditions, with destination/category filters, sorting, and favourites held in memory until reload. Dates and sign-language choices remain preferences, not availability filters. **Edit search** restores the planner; **Create a brief** transfers the chosen journey and preferences while preserving visitor notes. No results means no matching draft itinerary; it does not indicate booking availability.
- Hero wording, rotating phrases, and scene captions: `src/components/Hero.js`
- Visitor review form and preview: `src/components/Reviews.js`
- Hero layout and visual styling: `src/styles/components.css`
- Shared colour, type, spacing, and button rules: `src/styles/tokens.css` and `src/styles/global.css`
- Page assembly order: `src/main.js`

Changing shared tokens or the shared `.button` class can affect future sections as well as the Hero.

## Finding and reviewing issues

- In VS Code, open **View** > **Problems** (or `Ctrl+Shift+M`) to see editor, ESLint, and syntax errors. Select an item to jump to it.
- In the browser, press `F12` and choose **Console** to see runtime JavaScript errors. Reload after correcting an error.
- Select the **Source Control** icon in VS Code's left sidebar to review each changed file and its red/green diff before staging or committing. Use the `+` only for files you have reviewed.

See `AGENTS.md` for project conventions and `docs/progress.md` for milestone status.

## Daily workspace workflow

1. **Start preview:** open this folder in VS Code. If `http://127.0.0.1:5173/` already shows this project, reuse it. Otherwise run **Tasks: Run Task** → **Deaf Safaris: Start development server** from the Command Palette (`Ctrl+Shift+P`). The task fixes port 5173 and fails if it is occupied rather than silently switching URLs. Stop a task with **Tasks: Terminate Task**.
2. **Edit one section:** open `src/components/Hero.js` and `src/styles/components.css` beside it. Save to format with the existing Prettier configuration; ESLint fixes run on explicit saves. Both extensions are recommended in `.vscode/extensions.json`. New sections belong in `src/components/`; use **Snippets: Insert Snippet** → **Deaf Safaris section** (prefix `ds-section`) in a JavaScript file, then import and place the section explicitly in `src/main.js`.
3. **Check:** run `npm run check` and `npm run build`. Named lint, formatting-check, combined-check, and production-build tasks are available. **Tasks: Run Build Task** (`Ctrl+Shift+B`) runs the production build. Use `npm run format` when you intentionally want to format the whole project.
4. **Review diff:** open **View: Show Source Control** (`Ctrl+Shift+G`) and select every changed file to inspect its diff. Update `docs/progress.md`. Stage only reviewed files for the current milestone; avoid staging everything while other work is unfinished.
5. **Commit:** enter a descriptive milestone message in Source Control and choose **Commit Staged**, or run `git commit -m "Describe the reviewed milestone"` after staging those files.
6. **Push:** use **Git: Push**, or `git push`, after reviewing the commit. If Git rejects a push, inspect incoming changes before deciding how to integrate them.

`node_modules/` and `dist/` are ignored by Git and hidden from Explorer and search. `package-lock.json` belongs in Git alongside `package.json`; commit lockfile updates when dependencies change. On a fresh checkout, use `npm ci` to install the locked versions.

## Debug and arrange the workspace

For an already running preview, select **Deaf Safaris: Debug existing preview (Edge)** in Run and Debug, then press `F5`. This opens a debug browser using the existing server. When no server is running, select **Deaf Safaris: Start server and debug (Edge)** instead. Set a breakpoint inside `Hero()` and refresh the debug browser to pause during rendering. Stopping browser debugging leaves the development server available for editing.

The debugger uses VS Code's [built-in Edge browser debugger](https://code.visualstudio.com/docs/nodejs/browser-debugging); no browser-debugging extension is needed. Vite serves the site; the installed Live Server extension is not needed for this project.

To arrange the workspace manually, run these exact Command Palette commands:

- **View: Show Explorer** opens Explorer. Workspace settings keep the primary sidebar on the left.
- Open `src/components/Hero.js` with `Ctrl+P`, then open `src/styles/components.css` with `Ctrl+P`. With the stylesheet active, run **View: Move Editor into Next Group** to place it beside the Hero. If it remains in one group, run **View: Split Editor Right** and select Hero in the left group.
- **Terminal: Create New Terminal** opens the integrated terminal. Existing user keyboard shortcuts are unchanged.
- **Simple Browser: Show**, then enter `http://127.0.0.1:5173/`, opens an editor preview. Alternatively open that URL in your normal browser.
- **View: Toggle Secondary Side Bar Visibility** shows the right sidebar. To place Codex there, right-click its view title and select **Move View** → **Secondary Side Bar** if that option is available in your extension version.

## File and commit history

Select a file in Explorer and expand **Timeline** at the bottom to see its Git commits and available local history. Select an entry to inspect that version or its changes. Git file history begins once the file has been committed; local history may also contain earlier saves.

Open **View: Show Source Control Graph** for the commit graph and select a commit to inspect its changed files. Terminal alternatives are `git log --oneline --graph --decorate --all` for repository history and `git log --follow -- src/components/Hero.js` for one file. Use `git show <commit>` to inspect a commit's patch. These are read-only history commands.
