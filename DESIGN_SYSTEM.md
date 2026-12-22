# Clubify design reference

**Phase 1 findings.** Values below come from Figma design context, frame metadata and selected screenshot checks. Descriptive names are proposed documentation labels. No published token library or variable bindings are assumed. Use [the frame links](FIGMA_SCREEN_INVENTORY.md) to inspect exceptions before implementing a state.

## Desktop geometry

Every screen is 1440 px wide. Heights vary with content. Preserve the different role shells even when sharing components.

| Source | Measurements in px | Composition |
|---|---|---|
| Authentication 5:38450 | 1440 × 1040. Left panel 624 with 56 inset. Right column 816, horizontal padding 112, top 56, bottom 32. Form width 592, group gap 24. | Purple welcome panel with cube mark, campus chip, large two-line message, outlined campus and teal circle. White form panel with teal rule and role heading. |
| Student 220:1048 | Height 1997. Header 88, sidebar 232, main padding 32, content 1144. Nav items 200 × 48 with 8 gap. | Bell and account at right, four primary destinations, campus callout and utility links. Search and date row, category chips, spotlight and three-column event grid. Student frame heights span 1000–1997. |
| Committee 508:7016 | Header 88 with horizontal inset 32. Sidebar 240, horizontal inset 16. Main padding 32, section gap 24, content 1136. Navigation height 48. | Club identity above six navigation items. Four summary cards, upcoming table, activity chart and recent activity list. Frames span 1080–2280 high. |
| Admin 624:14 | 1440 × 920. Header 88, sidebar 240, selected item 208 × 44 at x16. Main starts at x272 and ends at x1408. | Brand with university subtitle, portal divider, institutional identity, six destinations and bottom Sign out. Four metrics, submissions table and demonstration footer. |

## Observed palette

| Use | Values | Examples |
|---|---|---|
| Primary | #6254D9, white #FFFFFF | Brand tiles, login panel, primary actions, active filters and admin totals |
| Foreground and surface | #20243A, #F8F9FC, #FFFFFF, #E5E7EB | Headings, page background, cards, field borders and dividers |
| Secondary text | #697086, #505875, #545C70 | Student and authentication copy, committee supporting labels, admin secondary copy respectively |
| Active navigation | #EEEAFE for student and committee, #EEEAFF for admin | Selected sidebar backgrounds. Admin also uses #4536AA for stronger purple text. |
| Accent | #12B8A6, #E2F7F3, #E1DCFF | Campus artwork, callout surface and pale login copy |
| Pending | #FEF3C7 with #854D0E | Admin pending status in 624:14 |
| Approved | #DCFCE7 with #166534 | Admin approval badge 624:302 |
| Rejected | #FEE2E2 with #991B1B | Admin rejection badge 624:372 |
| Other semantic colors | #DC2626, #BC1B1B, #157A39, #EAF7EE | Login errors, committee warnings, student success text and pale success fill. Keep the local pairing. |
| Event artwork | #126F66, #27234E, #B8492D, #3E4193, #815238, #1E604B | Pickleball, Finance Exchange, Volleyball, Resume, Photography and Clean-Up posters in 220:1048 |

## Typography, spacing and elevation

- **Inter** appears in Regular 400, Medium 500, Semi Bold 600 and Bold 700. Extra Bold 800 appears in student and committee content, including poster titles. Retain source case, punctuation, line breaks and per-element line heights.
- Login references use 56 px Bold at 1.05 for the welcome message, 36 px Bold for the form heading, 26 px Bold for the wordmark, 15 px Regular at 1.7 for introductory copy and 14 px Semi Bold for the action. The campus chip uses 12 px Medium.
- Dashboard greetings are 32 px Bold on student and committee, 35 px Bold on admin. Student poster 220:1200 uses 28 px Extra Bold. Avoid scaling all three portals to one heading size.
- Common gaps are 8, 12, 16, 24 and 32 px. Controls commonly use 8 px radii. Student posters use 12, cards 16 and pills 100. Admin panels also use 14 and 20. Retain the actual radius of each reference.
- Student card 220:1191 measures 365.33 × 514, with 12 px poster inset, 341.33 × 200 artwork and a 1 px border. The three columns have 24 px gaps. Spotlight poster 220:1147 measures 416 × 264. Student action 220:1175 is 48 high. Admin primary action 624:9269 is 44 high. Admin status labels are 28 high with 10 horizontal padding.
- Student card shadow uses x0, y4, blur16, spread0, #20243A08. Committee panels also use x0, y4, blur8, #20243A08. Student registration dialog 220:4534 is 536 × 514 with radius16 and shadow x0, y24, blur64, spread0, #17152F30. Admin backdrop 624:1560 uses #20243A at 52% opacity. Preserve flat admin table surfaces.

## Figma components and instances

MCP metadata exposes five local symbol nodes, all on Student. They are translate (615:457 and 615:470), expand_more (615:477), wb_sunny (648:51) and spellcheck (615:494). No explicit component set or variant matrix was exposed. Identical layer names do not establish a shared master.

| Page | Instance names and occurrence counts |
|---|---|
| Authentication · 12 | Action button ×6, Log In ×6 |
| Student · 87 | translate ×23, expand_more ×29, wb_sunny ×4, spellcheck ×4, Back to Discover Events ×5, Search “pickleball” ×8, Search “robotics” ×1 |
| Student continued | One each of Register, Back to event details, Keep browsing, Confirm registration, View My Events, Cancel registration, View event, Past events, Back to My Events, Keep registration, Confirm cancellation, Discover events and My Events |
| Committee and Admin | No instance nodes in returned page metadata. These pages use many repeated frames. |

## Proposed reusable components

| Family | Preserve these observed variations | Reference nodes |
|---|---|---|
| Brand, header and role navigation | Campus context, student bell, role avatar and identity, club badge, admin workspace, active destination and sign-out | 5:38450, 220:1049, 508:7017, 624:15 |
| Authentication and fields | Role cards, empty, populated, masked, error, required, disabled and loading presentations | 754:1010, 5:38534, 415:55, 439:242 |
| Actions and overlays | Primary, secondary, quiet, destructive confirmation, keep or discard, keyboard dismissal | 220:4342, 220:13261, 624:1487, 624:1816 |
| Discovery | Search, date, sort, category pills, spotlight, event card, availability and empty results | 220:1048, 220:2238, 220:7299, 220:7495 |
| Records and metrics | Status badges, tabs, filter states, counts, table cells, summary cards, bars and recent activity | 508:7016, 508:11600, 508:11184, 624:14 |
| Submission and publication | File picker, drag target, PDF preview, extraction state, editable draft, retry and step indicator | 508:8106, 508:9739, 508:9900, 624:1431 |
| Communications and preferences | Read states, audience summary, feedback scale, receipt, help topics and profile controls | 220:11678, 508:12141, 220:8651, 220:9155, 588:309, 220:12686 |

## Motion and asset handling

Most recorded transitions are instant. The retained committee demo uses a 200 ms ease-out dissolve for poster selection and a 1.5 second extraction delay. Authentication has one-second simulated redirects. Administrative dialogs include Escape key actions, for example 624:1487 back to 624:926. Production waits should follow operation completion. Respect reduced motion and keep focus in open dialogs, then restore it to the initiating control.

Use the original cube logo, campus illustration, outlined icons, poster typography and patterns, tutorial imagery and eligible media. Inspect source layers for rasterized content before exporting. The Help panel visibly contains tutorial cards and FAQs but its recorded actions do not establish video playback. Confirm video sources, success audio and exact behavior. Export needed assets during implementation with stable local or Storage paths. Keep live text, forms, charts and tables interactive. Do not embed full-frame images or rely on temporary MCP asset links.

## Responsive behavior pending approval

No mobile or tablet screen frames were identified. Proposed adaptation preserves the information order, converts the event grid from three columns to two and then one as space runs out, stacks form columns, and makes navigation collapsible. Keep table headings associated with their data and allow contained scrolling where needed. Constrain dialogs to the viewport with internal scroll. Verify large text, keyboard focus, readable contrast, non-color status labels and touch controls. Seek review for any departure from the desktop references or new theme.
