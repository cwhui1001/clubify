# Clubify implementation plan

**Current boundary — Phase 1 documentation only.** Review the six documents before authorizing implementation. Later phases below are proposals. No route, package installation, application change, migration or deployment is part of this pass.

## Starting point

The workspace manifest declares Next.js 16.5.3, React 19.3.1, TypeScript 5 and Tailwind CSS 4.3.3. The app directory contains a root layout, page, global stylesheet and favicon. Supabase, React Hook Form, Zod and Playwright are absent from the manifest. Retain the existing App Router project. Review installed Next guides for each feature before writing code and follow project instructions. Recheck the project working tree before editing.

## Phase gates

| Phase | Work and dependencies | Exit evidence |
|---|---|---|
| 1 · Analysis | Reconcile [requirements](REQUIREMENTS.md), [frames](FIGMA_SCREEN_INVENTORY.md), [tokens](DESIGN_SYSTEM.md) and [data design](DATABASE_DESIGN.md). | User reviews design gaps, decisions and priorities. Stop here for this request. |
| 2 · Foundation | After approval, verify the scaffold and dependency compatibility. Add React Hook Form and Zod. Load confirmed fonts and original assets. Build tokens, role shells and shared controls with focus and error states. | Compare role picker, one portal shell per role, a card, table and modal against source nodes at 1440 px. Approve small-screen adaptation before broad rollout. |
| 3 · Mock frontend | Implement the complete inventory in role-based routes with typed fixture repositories. Drive filters, forms, loading, validation, confirmation and receipts with state. Include hidden or retained alternatives only as agreed. | A fixture catalogue maps every frame to a route and reproducible state or documented exclusion. Each portal can finish its flows without a database. |
| 4 · Data and authentication | Add Supabase clients, sign-in, session validation, role resolution, migrations, RLS, private storage and synthetic seeds. Resolve provisioning and recovery policy first. | Clean migration and repeatable seeds. Direct database and storage tests prove cross-club and cross-role denial. |
| 5 · Integration | Swap fixture adapters for persistent operations. Integrate review, publication, registration, export, feedback, profiles and notices. Add approved membership, attendance and extraction behavior. | Changes survive refresh and appear for the correct user in a second session. Failed writes preserve prior state. |
| 6 · QA | Run locally. Use isolated Playwright sessions per role, real test records and a disposable database. Check direct requests as well as visible controls. | Passing type check, lint, production build, interaction coverage, negative permission cases and race tests. Track unresolved failures by frame ID. |
| 7 · Visual refinement | Capture deterministic screenshots for every implemented state. Match dimensions, content, loaded fonts and image crops. Compare original and implementation side by side and by overlay. | Resolve visual differences or record approved deviations. Deliver README covering setup, environment names, migrations, seed accounts, local run, tests and limitations. |

## Proposed route families

| Area | Paths | State ownership |
|---|---|---|
| Entry | /portal, /login | Selected role, submitting and error states. Authorize after authentication. |
| Student | /student/events, /student/my-events, /student/announcements, /student/profile | Detail by record ID, query filters and tabs, tutorial progress, booking and feedback dialogs |
| Committee | /committee, /committee/proposals, /committee/events, /committee/participants, /committee/announcements, /committee/club | Club context, revision and event IDs, upload and review steps, export scope |
| Admin | /admin, /admin/approvals, /admin/events, /admin/clubs, /admin/announcements, /admin/profile | Institutional queries, detail IDs, review decisions, notice and edit confirmations |
| Pending designs | Student club directory and memberships, committee members, attendance, account recovery | Agree entry points and approved references before adding routes |

Use URL state for shareable filters, tabs and detail IDs. Keep unsubmitted inputs, passwords and transient confirmation state out of URLs. Restore list context after Back. Use shared validation contracts and role-specific projections. Keep privileged decisions on the server and enforce critical invariants in PostgreSQL. Treat the retained poster demo separately from the main publication flow.

## Test scenarios and release criteria

1. **Authentication.** Verify all three role cards, invalid credentials, wrong role, loading, sign-out, expired session, browser Back and direct restricted URLs. Session changes must clear private cached data.
2. **Proposal lifecycle.** Committee A saves and reopens a draft. Admin cannot see it until submission. Committee B cannot access it. Admin rejects with a reason, A revises, admin approves the new version. Repeat for a correction and for two reviewers acting concurrently.
3. **Publication.** Exercise invalid file, failed extraction, retry, manual review, confirmation and event preview. Ensure rejected, pending and approved-only records never enter student discovery. Confirm publish retries produce one event.
4. **Booking.** Search by title, try an empty result and every category. Confirm, cancel and rebook. Race two students for one seat and retry a double-click. Verify counts, My Events, committee roster, CSV filters and unauthorized downloads.
5. **Other records.** Exercise past-event feedback, required rating, optional comment, receipt and privacy. Verify announcement audience, read state, validation and confirmation. Exercise profile and club edit, discard, invalid input and reload. Add membership and attendance tests when policy is agreed.
6. **Interaction audit.** For each inventory row, record entry path, trigger, expected destination or local effect, keyboard alternative, permission and observed result. Check every link, form, button, modal dismissal, disabled state and browser history action. Explicitly review unsupported and missing prototype targets.
7. **Visual audit.** Use seeded copy, stable dates and identical viewports. Check typography, spacing, wrapping, sticky behavior, overflow, contrast, focus and reduced motion. Include long pages and narrow widths. No screenshot may serve as the implemented UI.

Maintain [PROGRESS.md](PROGRESS.md) at each gate. Record only completed checks as passing and log blocked decisions with their impact.
