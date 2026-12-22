# Clubify requirements and review decisions

**Phase 1 · 22 December 2026**  
Clubify connects Sunway University students, club committees and Student LIFE administrators. The critical handoff is a reviewed proposal becoming a published event that students can book and the organizing club can manage.

[Frame inventory](FIGMA_SCREEN_INVENTORY.md) · [Design system](DESIGN_SYSTEM.md) · [Database proposal](DATABASE_DESIGN.md) · [Delivery plan](IMPLEMENTATION_PLAN.md) · [Checklist](PROGRESS.md)

## How to read this document

- **Figma** means visible content, readable layer context or a recorded prototype action. A control can be visible without a working action.
- **Brief** means explicitly requested behavior, even where Figma is silent.
- **Proposal** means a recommendation awaiting review. Missing screens require design direction before implementation.

The MCP inspection covered all four pages, frame context and screenshot responses, and 2,095 interaction records. This is a structural analysis of the prototype. It does not establish that every path plays successfully or that sample records persist.

## Decisions that affect the scope

| Priority | Evidence and conflict | Proposed resolution for review |
|---|---|---|
| 1 · Admin access | On admin loading frame 736:696, the one-second timer opens committee dashboard 508:7016. Clicking Log In opens admin dashboard 624:14. | Route authenticated admins to 624:14. Never infer permission from a URL or a role card. Reject a role mismatch. |
| 2 · Missing interfaces | The brief asks students to browse, inspect and join clubs and committees to manage members. No dedicated student club directory, join flow or committee membership roster was found. Admin Clubs and event Participants serve different purposes. | Supply or approve new frames for these flows. Decide immediate membership versus committee approval, leaving and removal rights. Keep the brief items in scope pending direction. |
| 3 · Attendance | Students see Attended and Not attended. Committee history shows attendance counts. Participant controls show registration status only. | Confirm how attendance is recorded, who can correct it and when. Obtain a marking or import design. Never assume registration proves attendance. |
| 4 · Review outcomes | Admin review shows Request changes and a Changes Required record. Committee filters omit this state. Rejected proposals explicitly permit revision. The separate Request a correction screen directs staff to email Student LIFE about an existing decision. | Preserve distinct decisions and review history. Confirm how committees receive changes requested and whether any rejection is final. Keep correction guidance separate from requesting revisions. |
| 5 · Publication | Retained 04D takes a poster through proposal submission. Main flow supports manual proposals, optional autofill and a later publication poster. | Use the main flow for production. Keep the retained sequence as reference unless both entry paths are needed. Confirm extraction provider, privacy, failure fallback and which edits require renewed approval. |
| 6 · Content and media | Help contains tutorial artwork and FAQ rows. Profile includes language, text size and theme controls. No complete localized or dark portal set was found. | Confirm supported languages, preference persistence, video assets, FAQ answers and theme references. Decide if demo-only controls and sounds ship. |
| 7 · Accounts and disclosure | Forgot password and Remember me appear without complete recovery flows. Committee comments show names. Contact email may differ from account identity. | Confirm account provisioning, recovery, session length, contact vs login email, feedback attribution, retention and participant export access. |

## Confirmed design by role

### Shared entry

**Figma A1.** Role picker 754:1010 shows Student, Club Committee and University Admin. Switch portal returns to the picker. All three sign-in forms show email, password, visibility control, Remember me, Forgot password and Log In. Error screens show an email format error, an eight-character password minimum and a retry message.

| Role | Initial → error example → filled → loading | Expected destination |
|---|---|---|
| Student | 5:38450 → 5:38534 → 415:55 → 439:242 | 479:468 tutorial |
| Committee | 736:268 → 736:317 → 736:382 → 736:440 | 508:7016 dashboard |
| Admin | 736:524 → 736:573 → 736:638 → 736:696 | 624:14 by role intent, conflicting timer above |

**Brief A2.** Use Supabase Authentication, persistent sessions and role checks. **Proposal.** Treat the prototype input-to-error transitions as examples. Show errors from actual validation, clear private state on sign-out and prevent stale history from reopening protected records. Several sign-outs link back to student login 5:38450. Confirm the desired shared landing page.

### Student

| ID | Figma behavior | Reference path or state |
|---|---|---|
| S1 | Four tutorial steps with Back, progression and Skip Tutorial. Discover shows a greeting, spotlight, date selector, search, category chips, sort and event cards. | 479:468 → 483:881 → 504:43 → 504:108 → 220:1048 |
| S2 | Search covers events, clubs or interests. Show matching results, category refinement and empty state. Categories include Sports & Recreation, Career & Networking, Workshops, Competitions, Arts & Culture and Community & Volunteering. | 220:1421, 220:1488, 220:1863, 220:2238. A search label alone does not establish club membership. |
| S3 | Details show organizer, poster, time, venue and availability. Review identity and event before confirming. Show success and reflect the booking in My Events. Retain full, closed and registered states. | Finance 220:4151 → 220:4342 → 220:4564 → 220:4765. Pickleball 220:2992 → 220:3058 → 220:3125 → 220:3191. |
| S4 | My Events separates upcoming and past. Keep Registration dismisses cancellation. Confirm releases only the selected place. | 220:4993 → 220:5238 and 220:3643 → 220:3710. Workshop and photography alternatives are in the inventory. |
| S5 | Past events expose attendance. Feedback is available for attended events only. Require one rating from 1–5, allow an optional comment, show a receipt and update feedback status. | 220:8448 → 220:8651. Missing rating 220:8777. Four-star example 220:8903 → 220:9029 → 220:9155 → 220:9286. |
| S6 | Bell and Announcements lead to notice lists, detail and read states. My Profile displays account details and preferences. Edit name, contact email and programme. Student ID and institution are read-only. Validate, save or discard. | 220:11678, 220:11827, 220:11892, 224:14435, 220:12041. Profile 220:12686, 220:12795, 220:12914, 220:13033, 220:13152, 220:13261. |
| S7 | Help and Support offers five topics, three tutorial cards and FAQ rows. | 588:309 is misleadingly named Feedback rating 6. Its screenshot confirms help content, not a sixth rating. |

### Club Committee

| ID | Figma behavior | Reference path or state |
|---|---|---|
| C1 | Dashboard shows club identity, event totals, upcoming events, registrations, pending proposals, registration activity and recent activity. Browse all proposals or filter by Draft, Pending Approval, Approved and Rejected. | 508:7016, 508:7257 through 508:7942 |
| C2 | Enter title, optional theme, description, category, date, expected participants, start and end times, venue and registration deadline. Optional poster autofill. Require one proposal PDF up to 10 MB for submission. Save incomplete draft with attachment, resume and submit. | 508:8106 ↔ 508:8358. Submission 508:8490. |
| C3 | Read administrator comments, replace supporting material and resubmit for Pending Approval. Trading Simulation Lab asks to retain date and venue. | 508:8827 → 508:9076 → 508:8490 |
| C4 | Approved proposal leads to PNG or JPG poster upload up to 5 MB. Recover from failed extraction, correct the draft, confirm publication and preview or manage the event. | 508:9201 → 508:9434 → 508:9591 → 508:9900 → 508:10029 → 837:32. Error 508:9739. Preview 508:10318. |
| C5 | Manage upcoming events, view prefilled edits and preserve approved capacity. Past event history includes attendance rates, rating distribution, recent named comments and unavailable historical export. | 508:10483, 508:10667, 508:10837, 508:10967, 508:11184 |
| C6 | Select event, view registered, available and cancelled counts, search name or student ID, filter records, choose All, Registered or Cancelled CSV scope and retry export. | 508:11391 → 508:11600 → 508:11801. Example 120 capacity minus 89 active leaves 31 places. Four cancellations bring the historical list to 93. |
| C7 | Compose a title and message for a related event. Active registrants receive the notice, cancelled students are excluded. Drafts are undelivered. Review, publish and read details. | 508:12023, 508:12141, 508:12249, 508:12384 |
| C8 | View and edit club information, category, campus, contact and social links. Review representative details and save or discard. | 508:12504, 508:12618 |

### University Admin

| ID | Figma behavior | Reference path or state |
|---|---|---|
| U1 | Dashboard shows proposal counts, published events, recent submissions and a pending notice. Browse, search and filter approvals. | 624:14, 646:2, 624:113, 624:218, 624:302, 624:372, 624:848, 624:512, 624:617 |
| U2 | Review submission, reviewer, event facts and PDF. Confirm approval or enter an actionable rejection reason. Empty reason blocks progress. View past outcomes and correction guidance. | Review 624:926, PDF 624:1431. Approve 624:1487 → 624:1206. Reject 624:1567 → 624:1650 or 624:1734 → 624:1816 → 624:1281. Changes 624:1356. Correction 624:1897. |
| U3 | Monitor events by title, club and status. Inspect five sample events. Browse and search clubs, view club details, edit contact email and confirm changes. | 624:2079, 624:2251, 624:2600, 624:2667, 624:2741, 624:2803, 624:3149, 624:3202, 624:3029. Club filter frame 624:2177 is hidden. |
| U4 | Read announcements and publish campus-wide notices to all students with required title and content. Validate, review and confirm. Edit profile name and university email, show department and confirm sign-out. | 624:3262, 624:3479, 624:3535, 624:3593, 624:3649, 624:3319. Profile 624:3713 through 624:3998. |

## Cross-portal acceptance criteria from the brief

1. A saved draft persists privately within the authorized club. Submission makes the current revision visible to authorized administrators. A decision and feedback return to the same club and revision.
2. Approval permits publication. Only approved and published events enter student discovery. A full or closed event cannot accept a registration. Rejected, draft and unpublished records cannot be booked by direct request.
3. One student can hold one active place per event. Concurrent attempts cannot exceed capacity. Registration and cancellation update the student's list and committee totals after commit. Another student's booking is unchanged.
4. Sessions, permissions, files, notices and participant data are enforced across a single database. Reloading, changing URLs or switching portals cannot grant rights. Validate on the server as well as in the form.
5. Use Next.js App Router, TypeScript, Tailwind CSS, React Hook Form, Zod and Supabase Auth, PostgreSQL and Storage. Preserve original copy, images, type, hierarchy and controls. Build responsive interactive components. Never substitute a page screenshot for an interface.

## Evidence limits

The prototype simulates actions across separate pages using links, variables, delays and fixture data. The student spotlight shows 32 places left while the committee example has 31. Student identifiers also vary between frames. Preserve individual reference states for visual comparisons and derive live counts and identities from shared records. No production data, permissions or AI provider can be inferred from these examples. The 15 unsupported committee action entries, inactive login controls and eight hidden images require explicit coverage during later QA.
