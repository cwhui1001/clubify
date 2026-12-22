# Clubify

A local Next.js frontend for the Sunway University event prototype. Choose Student, Club Committee or University Admin. No Supabase account, API keys or database are needed.

## Run locally

Use Node.js 22.18+ and npm. Install with `npm ci`, then run `npm run dev -- --hostname 127.0.0.1 --port 3017`. Open [Clubify](http://127.0.0.1:3017).

Sign in with any valid-looking demo email and eight or more password characters, or choose **Use demo account** below the form. Never enter a real password or private data. This build does not authenticate anyone. Remember me stores the email only.

**Ctrl K** or **⌘ K** opens a searchable index of all 182 design states by name, section or Figma ID. The page footer also has Screen index, Switch portal and Reset demo. A direct link can open any state, including internal references, hidden variants and errors. Add `?preview=1` before the hash to hide the demo footer and pause timed transitions for inspection.

| Entry | Local link |
|---|---|
| Student | [Discover Events](http://127.0.0.1:3017/#/student/events) |
| Club Committee | [Dashboard](http://127.0.0.1:3017/#/committee) |
| University Admin | [Dashboard](http://127.0.0.1:3017/#/admin) |
| Alternate committee paths | [Internal workflow index](http://127.0.0.1:3017/#/committee/508-7179) |

## Suggested test journey

1. Open the committee dashboard, select New proposal and use the sample proposal shortcut or fill the required fields. Choose a local demo PDF up to 10 MB. Save a draft, continue editing and submit.
2. Switch to University Admin in the same browser. Open Event Approvals and review the first proposal. Confirm approval, or test rejection with a reason and revision.
3. In the committee portal, open Event Proposals and choose Create event. Select a PNG or JPG up to 5 MB or use the sample poster. Review extracted example values and confirm publication.
4. Open Student and explore the featured event. Confirm registration, inspect My Events, and then cancel. Open past events to leave feedback for an attended event.
5. In committee Participants, select the event, filter the demo records and export a CSV. Reset the demo to return to the original fixtures.

## What the mock does

- The app renders interactive React elements from local screen definitions, with shared form controls, navigation, dialogs and styling. The hash preserves browser history. The desktop source width is 1440 px. Mobile layouts use an inferred menu and stacked content.
- The browser stores selected edits, preferences, bookings and a working proposal in local storage for the current origin. The working proposal reuses the Finance Exchange example across roles. Starting another demo is not a multi-record database. Direct frame previews and historical figures may show their original example state.
- Uploads validate names and sizes in the browser. No document or poster leaves the device. Poster autofill, PDF preview and AI recovery use examples. The CSV contains the displayed sample rows, not the full illustrative totals.
- The Help tutorial links open related demo screens. No video, mail, authentication service or translation provider is connected. Language selection stores a preference only.
- The student club directory and joining flow, committee membership administration, and attendance entry have no approved Figma screens. Attendance summaries are provided. See [requirements](REQUIREMENTS.md) for open design decisions.

## Verification

With the app running, use `npm test` for the Playwright journeys, `npm run test:mobile` for 390 px layout checks and `npm run test:visual` for desktop captures. These scripts use installed Google Chrome in headless mode. To test a different local port, set BASE_URL. Run `npm run lint`, `npx tsc --noEmit` and `npm run build` for static checks.

Captures and private reference data are outside version control under coverage. The visual test compares available Figma reference PNGs in coverage/ref (JSON maps of frame IDs to base64 image data) and records differences in coverage/visual.json. Without those files it captures screenshots and checks assets and link destinations only. The eight hidden frames have no usable reference images. Pixel differences are a review signal, not an accessibility or behavior test.

Run `node tests/report.mjs` after the visual suite to generate the [local side-by-side report](coverage/index.html). The report, captures and reference PNGs are intentionally ignored by Git. The last full visual comparison covered 174 visible frames. The average per-screen percentage of pixels above the comparison threshold was 1.28%, with the largest difference on Help and Support at 3.77%.

## Project map

- app/catalog.json and public/screens contain named Figma-derived mock layouts and navigation targets. public/art contains local design assets.
- app/Scene.tsx renders layers, reusable controls and forms. app/model.ts maps routes and fields. app/mock.ts contains mock state and filtering. app/page.tsx coordinates the interactions.
- [Inventory](FIGMA_SCREEN_INVENTORY.md) · [Design reference](DESIGN_SYSTEM.md) · [Plan](IMPLEMENTATION_PLAN.md) · [Progress](PROGRESS.md). [Database design](DATABASE_DESIGN.md) remains a proposal.
