# Figma screen inventory

[Design](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6667) · [Interactive prototype](https://www.figma.com/proto/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6667&t=30pzIsqnKLymBgfS-1) · [Workflow analysis](REQUIREMENTS.md) · [Component inventory](DESIGN_SYSTEM.md)

Snapshot of 22 December 2026. A screen is a frame directly under a page or section, including nested sections. Repeated names, tutorials, dialogs and hidden states have their own IDs. Nested layout frames, loose media and labels are excluded. The source contains 10,766 frame layers in total across the four pages. These 182 screen frames do not imply 182 routes.

| Page | Frames | Visible | Hidden | Interaction records |
|---|---:|---:|---:|---:|
| [02 — Authentication](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=5-2) | 13 | 13 | 0 | 48 |
| [03 - Student Portal (NEW)](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=190-2) | 67 | 67 | 0 | 709 |
| [04 - Club Committee Portal](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6667) | 40 | 39 | 1 | 529 |
| [05 - University Admin Portal (Updated)](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-12) | 62 | 55 | 7 | 809 |
| **Total** | **182** | **174** | **8** | **2,095** |

## Reading the evidence

Design context and an embedded screenshot response were retrieved for all 182 nodes. All 174 visible frames returned substantive images. The eight marked Hidden returned tiny placeholder images only. Their structure and context are readable, but their appearance is unverified. No layers were unhidden. Screenshots were used as references and are not stored in this document. The frame named Feedback rating 6 (588:309) renders Help and Support. Preserve the title here for searchability.

The four MCP interaction detail responses reported no truncation. Each row counts interaction occurrences, including inactive, conditional, timed and variable-only records. Targets list distinct destination IDs and prototype URL node IDs, including branch destinations. They are not guaranteed clickable paths. The publication media action targets 654:1118, a sound layer rather than a screen. A dash indicates no explicit target.

No incoming target was found for visible 220:7299 and 648:230 or the seven hidden admin frames. This does not prove they are inaccessible in every playback configuration. Hidden archive 508:7179 and the retained 04D demo are reference material pending scope review. 754:1010 is the role picker despite its Logging title. The four Discover Events frames under Getting Started are tutorial steps.

## 02 · Authentication


### 02 — Authentication

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [5:38450](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=5-38450) | AUTH-01.1 / Login and Role Selection | 1440 × 1040 | Visible | 2 | 5:38534, 754:1010 |
| [5:38534](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=5-38534) | AUTH-02.1 / Login Error State | 1440 × 1040 | Visible | 3 | 415:55, 754:1010 |
| [415:55](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=415-55) | AUTH-01.1 / Login and Role Selection | 1440 × 1040 | Visible | 5 | 439:242, 754:1010 |
| [439:242](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=439-242) | AUTH-01.1 / Logging | 1440 × 1040 | Visible | 5 | 479:468 |
| [736:268](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=736-268) | AUTH-01.2 / Login and Role Selection | 1440 × 1040 | Visible | 2 | 736:317, 754:1010 |
| [736:317](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=736-317) | AUTH-02.2 / Login Error State | 1440 × 1040 | Visible | 3 | 736:382, 754:1010 |
| [736:382](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=736-382) | AUTH-01.2 / Login and Role Selection | 1440 × 1040 | Visible | 5 | 736:440, 754:1010 |
| [736:440](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=736-440) | AUTH-01.2 / Logging | 1440 × 1040 | Visible | 5 | 508:7016 |
| [736:524](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=736-524) | AUTH-01.3 / Login and Role Selection | 1440 × 1040 | Visible | 2 | 736:573, 754:1010 |
| [736:573](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=736-573) | AUTH-02.3 / Login Error State | 1440 × 1040 | Visible | 3 | 736:638, 754:1010 |
| [736:638](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=736-638) | AUTH-01.3 / Login and Role Selection | 1440 × 1040 | Visible | 5 | 736:696, 754:1010 |
| [736:696](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=736-696) | AUTH-01.3 / Logging | 1440 × 1040 | Visible | 5 | 508:7016, 624:14 |
| [754:1010](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=754-1010) | AUTH-01 / Logging | 1440 × 1040 | Visible | 3 | 5:38450, 736:268, 736:524 |

## 03 · Student


### 01 · Events / Search and filter

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:1048](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-1048) | STU-01 / Discover Events | 1440 × 1997 | Visible | 19 | 220:11678, 220:7631, 220:12686, 5:38450, 220:1421, 220:2616, 220:5421, 220:5796, 220:6171, 220:6549, 220:6924, 220:4151, 220:2992, 220:7563, 220:7813, 220:8130, 220:7495 |
| [220:1421](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-1421) | STU / Search events | 1440 × 1000 | Visible | 9 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1488, 220:2238 |
| [220:1488](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-1488) | STU / Search results | 1440 × 1040 | Visible | 17 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:1863, 220:4151, 220:7563, 220:7813, 220:8130, 220:7495, 220:2992 |
| [220:1863](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-1863) | STU / Search results · Sports & Recreation | 1440 × 1040 | Visible | 15 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:1488, 220:4151, 220:7563, 220:7813, 220:8130, 220:7495, 220:2992 |
| [220:2238](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-2238) | STU / No search matches | 1440 × 1040 | Visible | 14 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:2992, 220:4151, 220:7563, 220:7813, 220:8130, 220:7495 |
| [220:2616](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-2616) | STU / Sports & Recreation events | 1440 × 1040 | Visible | 20 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:5421, 220:5796, 220:6171, 220:6549, 220:6924, 220:4151, 220:7813, 220:8130, 220:7495, 220:2992, 220:7563 |

### 01 · Events / Pickleball registration

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:2992](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-2992) | STU / Pickleball event details | 1440 × 1000 | Visible | 8 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:3058 |
| [220:3058](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-3058) | STU / Confirm pickleball registration | 1440 × 1000 | Visible | 13 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:2992, 220:3125, 220:4151 |
| [220:3125](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-3125) | STU / Pickleball registration successful | 1440 × 1000 | Visible | 8 | 220:11678, 220:3269, 220:3191, 220:12686, 5:38450 |
| [220:3191](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-3191) | STU / My Events with pickleball registration | 1440 × 1000 | Visible | 12 | 220:11678, 220:3269, 220:7631, 220:12686, 5:38450, 220:3643, 220:3125, 220:8448, 220:7813, 220:8130 |
| [220:3269](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-3269) | STU / Discover after pickleball registration | 1440 × 1997 | Visible | 19 | 220:11678, 220:3191, 220:12686, 5:38450, 220:1421, 220:2616, 220:5421, 220:5796, 220:6171, 220:6549, 220:6924, 220:4151, 220:3125, 220:7563, 220:7813, 220:8130, 220:7495 |

### 01 · Events / Pickleball cancellation

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:3643](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-3643) | STU / Confirm pickleball cancellation | 1440 × 1000 | Visible | 9 | 220:11678, 220:3269, 220:3191, 220:12686, 5:38450, 220:3710 |
| [220:3710](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-3710) | STU / Pickleball registration cancelled | 1440 × 1000 | Visible | 9 | 220:11678, 220:3777, 220:7631, 220:12686, 5:38450, 220:1048 |
| [220:3777](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-3777) | STU / Discover after pickleball cancellation | 1440 × 1997 | Visible | 19 | 220:11678, 220:7631, 220:12686, 5:38450, 220:1421, 220:2616, 220:5421, 220:5796, 220:6171, 220:6549, 220:6924, 220:4151, 220:2992, 220:7563, 220:7813, 220:8130, 220:7495 |

### 01 · Events / Finance Exchange registration and cancellation

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:4151](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-4151) | STU-02 / Event Details | 1440 × 1451 | Visible | 8 | 220:11678, 220:1048, 220:4765, 220:12686, 5:38450, 220:4342 |
| [220:4342](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-4342) | STU-03 / Registration Confirmation | 1440 × 1451 | Visible | 9 | 220:11678, 220:1048, 220:4765, 220:12686, 5:38450, 220:4151, 220:4564 |
| [220:4564](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-4564) | STU-04 / Registration Successful | 1440 × 1567 | Visible | 9 | 220:11678, 220:1048, 220:4765, 220:12686, 5:38450 |
| [220:4765](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-4765) | STU-06 / My Events — Upcoming | 1440 × 1465 | Visible | 13 | 220:11678, 220:1048, 220:12686, 5:38450, 220:8448, 220:4564, 220:4993, 220:7813, 220:7881, 220:8130, 220:8198 |
| [220:4993](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-4993) | STU-07 / Cancellation Confirmation | 1440 × 1465 | Visible | 9 | 220:11678, 220:1048, 220:4765, 220:12686, 5:38450, 220:5238 |
| [220:5238](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-5238) | STU-08 / Registration Cancelled | 1440 × 1302 | Visible | 12 | 220:11678, 220:1048, 220:4765, 220:12686, 5:38450, 220:8448, 220:7813, 220:7881, 220:8130, 220:8198 |

### 01 · Events / Other filters and booking states

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:5421](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-5421) | STU / Career & Networking events | 1440 × 1040 | Visible | 20 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:2616, 220:5796, 220:6171, 220:6549, 220:6924, 220:2992, 220:7563, 220:7813, 220:8130, 220:7495, 220:4151 |
| [220:5796](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-5796) | STU / Workshops events | 1440 × 1040 | Visible | 20 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:2616, 220:5421, 220:6171, 220:6549, 220:6924, 220:2992, 220:4151, 220:7563, 220:8130, 220:7495, 220:7813 |
| [220:6171](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-6171) | STU / Competitions events | 1440 × 1040 | Visible | 20 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:2616, 220:5421, 220:5796, 220:6549, 220:6924, 220:2992, 220:4151, 220:7563, 220:7813, 220:8130, 220:7495 |
| [220:6549](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-6549) | STU / Arts & Culture events | 1440 × 1040 | Visible | 20 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:2616, 220:5421, 220:5796, 220:6171, 220:6924, 220:2992, 220:4151, 220:7563, 220:7813, 220:7495, 220:8130 |
| [220:6924](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-6924) | STU / Community & Volunteering events | 1440 × 1040 | Visible | 20 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:1421, 220:2616, 220:5421, 220:5796, 220:6171, 220:6549, 220:2992, 220:4151, 220:7563, 220:7813, 220:8130, 220:7495 |
| [220:7299](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-7299) | STU-05 / Registration Full | 1440 × 1554 | Visible | 7 | 220:11678, 220:1048, 220:4765, 220:12686, 5:38450 |
| [220:7495](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-7495) | STU / Registration closed | 1440 × 1000 | Visible | 8 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450 |
| [220:7563](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-7563) | STU / Volleyball Friendly Match | 1440 × 1000 | Visible | 8 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450 |
| [220:7631](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-7631) | STU / Upcoming before registration | 1440 × 1302 | Visible | 11 | 220:11678, 220:1048, 220:12686, 5:38450, 220:8448, 220:7813, 220:7881, 220:8130, 220:8198 |
| [220:7813](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-7813) | STU / Resume & Interview Workshop | 1440 × 1000 | Visible | 8 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450 |
| [220:7881](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-7881) | STU / Cancel Resume & Interview Workshop | 1440 × 1000 | Visible | 8 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:7948 |
| [220:7948](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-7948) | STU / Cancelled Resume & Interview Workshop | 1440 × 1302 | Visible | 8 | 220:11678, 220:1048, 220:12686, 5:38450, 220:8448, 220:7813 |
| [220:8130](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-8130) | STU / Campus Photography Walk | 1440 × 1000 | Visible | 8 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450 |
| [220:8198](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-8198) | STU / Cancel Campus Photography Walk | 1440 × 1000 | Visible | 8 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:8265 |
| [220:8265](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-8265) | STU / Cancelled Campus Photography Walk | 1440 × 1302 | Visible | 8 | 220:11678, 220:1048, 220:12686, 5:38450, 220:8448, 220:8130 |

### 02 · Feedback / Demo flow

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:8448](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-8448) | STU-09 / My Events — Past | 1440 × 1465 | Visible | 10 | 220:11678, 220:1048, 220:4765, 220:12686, 588:309, 5:38450, 220:8651 |
| [220:8651](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-8651) | STU-10 / Event Feedback | 1440 × 1191 | Visible | 15 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450, 220:8448, 220:9490, 220:10004, 220:10518, 220:8903, 220:11163, 220:8777 |
| [220:8777](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-8777) | STU / Rating required | 1440 × 1191 | Visible | 14 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450, 220:8448, 220:9490, 220:10004, 220:10518, 220:8903, 220:11163 |
| [220:8903](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-8903) | STU / Feedback rating 4 | 1440 × 1191 | Visible | 14 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450, 220:8448, 220:9490, 220:10004, 220:10518, 220:11163, 220:9029 |
| [220:9029](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-9029) | STU / Feedback with comment · 4 stars | 1440 × 1191 | Visible | 10 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:8448, 220:9747, 220:9155 |
| [220:9155](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-9155) | STU / Feedback receipt with comment · 4 stars | 1440 × 1262 | Visible | 9 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:9286 |
| [220:9286](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-9286) | STU / Past events after feedback | 1440 × 1465 | Visible | 9 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450 |

### 02 · Feedback / Other ratings and receipts

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:9490](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-9490) | STU / Feedback rating 1 | 1440 × 1191 | Visible | 14 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450, 220:8448, 220:10004, 220:10518, 220:8903, 220:11163, 220:9747 |
| [220:9747](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-9747) | STU / Feedback with comment · 1 stars | 1440 × 1191 | Visible | 10 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450, 220:8448, 220:9029 |
| [220:10004](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-10004) | STU / Feedback rating 2 | 1440 × 1191 | Visible | 13 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450, 220:8448, 220:9490, 220:10518, 220:8903, 220:11163 |
| [220:10518](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-10518) | STU / Feedback rating 3 | 1440 × 1191 | Visible | 13 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450, 220:8448, 220:9490, 220:10004, 220:8903, 220:11163 |
| [220:11163](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-11163) | STU / Feedback rating 5 | 1440 × 1191 | Visible | 13 | 220:11678, 220:1048, 220:7631, 220:12686, 588:309, 5:38450, 220:8448, 220:9490, 220:10004, 220:10518, 220:8903 |

### 03 - Student Portal (NEW)

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [588:309](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=588-309) | STU / Feedback rating 6 | 1440 × 1191 | Visible | 7 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:8448 |

### 03 · Announcements / List, detail and read states

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:11678](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-11678) | STU-12 / Announcements | 1440 × 1483 | Visible | 7 | 220:1048, 220:4765, 220:12686, 5:38450, 220:11827, 220:12041 |
| [220:11827](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-11827) | STU / Your next chapter starts with a club. | 1440 × 1000 | Visible | 7 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:11892 |
| [220:11892](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-11892) | STU / Announcement read · 1 | 1440 × 1483 | Visible | 7 | 220:1048, 220:7631, 220:12686, 5:38450, 220:11827, 220:12041 |
| [224:14435](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=224-14435) | STU / Announcement read · 2 | 1440 × 1483 | Visible | 7 | 220:1048, 220:7631, 220:12686, 5:38450, 220:11827, 220:12041 |
| [220:12041](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-12041) | STU / The Finance Exchange 2026 — registration is open | 1440 × 1000 | Visible | 8 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 224:14435, 220:4151 |

### 04 · Profile / Edit, validate and save

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [220:12686](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-12686) | STU-13 / My Profile | 1440 × 1080 | Visible | 7 | 220:11678, 220:1048, 220:4765, 5:38450, 220:12795, 648:73 |
| [648:230](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=648-230) | STU-13 / My Profile | 1440 × 1080 | Visible | 7 | 220:11678, 220:1048, 220:4765, 5:38450, 220:12795, 648:73 |
| [648:73](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=648-73) | STU-13 / My Profile | 1440 × 1080 | Visible | 8 | 220:1048, 220:4765, 220:11678, 5:38450, 220:12795, 648:385, 648:544, 220:12686 |
| [648:385](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=648-385) | STU-13 / My Profile | 1440 × 1080 | Visible | 6 | 220:1048, 220:4765, 220:11678, 5:38450, 220:12795, 648:73 |
| [648:544](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=648-544) | STU-13 / My Profile | 1440 × 1080 | Visible | 7 | 220:1048, 220:4765, 220:11678, 5:38450, 220:12795, 220:12686, 648:73 |
| [220:12795](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-12795) | STU-14 / Edit Profile | 1440 × 1140 | Visible | 10 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:12914, 220:13152 |
| [220:12914](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-12914) | STU / Profile email validation | 1440 × 1140 | Visible | 9 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:13261, 220:13033 |
| [220:13033](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-13033) | STU / Profile with updated email | 1440 × 1140 | Visible | 9 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:13261, 220:13152 |
| [220:13152](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-13152) | STU / Profile updated | 1440 × 1080 | Visible | 6 | 220:11678, 220:1048, 220:7631, 5:38450, 220:12795 |
| [220:13261](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=220-13261) | STU / Discard profile changes? | 1440 × 1000 | Visible | 9 | 220:11678, 220:1048, 220:7631, 220:12686, 5:38450, 220:12795, 220:13033 |

### 00 · Getting Started / Interactive Tutorial

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [479:468](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=479-468) | STU-01 / Discover Events | 1440 × 1997 | Visible | 2 | 220:1048, 483:881 |
| [483:881](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=483-881) | STU-01 / Discover Events | 1440 × 1997 | Visible | 3 | 220:1048, 479:468, 504:43 |
| [504:43](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=504-43) | STU-01 / Discover Events | 1440 × 1500 | Visible | 3 | 220:1048, 483:881, 504:108 |
| [504:108](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=504-108) | STU-01 / Discover Events | 1440 × 1500 | Visible | 3 | 220:1048, 504:43 |

## 04 · Club Committee


### 00 · Proposal / Guided submission (retained) — Previous linear poster-to-proposal demo

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:6670](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6670) | 04D / 01 / Upload poster | 1440 × 1080 | Visible | 1 | 508:6717 |
| [508:6717](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6717) | 04D / 02 / Poster selected | 1440 × 1080 | Visible | 2 | 508:6670, 508:6779 |
| [508:6779](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6779) | 04D / 03 / AI extraction in progress | 1440 × 1080 | Visible | 1 | 508:6839 |
| [508:6839](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6839) | 04D / 04 / Review AI-filled information | 1440 × 1080 | Visible | 3 | 508:6717, 508:6905 |
| [508:6905](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6905) | 04D / 05 / Confirm proposal | 1440 × 1080 | Visible | 2 | 508:6839, 508:6976 |
| [508:6976](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-6976) | 04D / 06 / Proposal submitted | 1440 × 1080 | Visible | 1 | 508:6670 |

### 01 · Workspace / Dashboard

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:7016](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-7016) | CLUB-01 / Dashboard | 1440 × 1186 | Visible | 10 | 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:8106, 508:7179, 508:10667 |
| [508:7179](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-7179) | Archive / Internal workflow index | 1440 × 1564 | Hidden | 13 | 508:7016, 508:8106, 508:8827, 508:9201, 508:9434, 508:9739, 508:12618, 508:12384, 508:12249, 508:11391 |

### 02 · Proposals / Browse and status filters

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:7257](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-7257) | CLUB-02 / Event Proposals | 1440 × 1080 | Visible | 20 | 508:7016, 508:10483, 508:11391, 508:12023, 508:12504, 5:38450, 439:242, 508:8106, 508:7453, 508:7616, 508:7779, 508:7942, 508:9201, 508:8490, 508:8827 |
| [508:7453](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-7453) | CLUB-02.1 / Event Proposals (Draft Filtered) | 1440 × 1080 | Visible | 17 | 508:7016, 508:10483, 508:11391, 508:12023, 508:12504, 5:38450, 439:242, 508:8106, 508:7257, 508:7616, 508:7779, 508:7942, 508:9201, 508:8490 |
| [508:7616](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-7616) | CLUB-02.2 / Event Proposals (Pending Approval Filtered) | 1440 × 1080 | Visible | 17 | 508:7016, 508:10483, 508:11391, 508:12023, 508:12504, 5:38450, 439:242, 508:8106, 508:7257, 508:7453, 508:7779, 508:7942, 508:9201, 508:8490 |
| [508:7779](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-7779) | CLUB-02.3 / Event Proposals (Approved Filtered) | 1440 × 1080 | Visible | 18 | 508:7016, 508:10483, 508:11391, 508:12023, 508:12504, 5:38450, 439:242, 508:8106, 508:7257, 508:7453, 508:7616, 508:7942, 508:9201, 508:8490 |
| [508:7942](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-7942) | CLUB-02.4 / Event Proposals (Rejected Filtered) | 1440 × 1080 | Visible | 18 | 508:7016, 508:10483, 508:11391, 508:12023, 508:12504, 5:38450, 439:242, 508:8106, 508:7257, 508:7453, 508:7616, 508:7779, 508:9201, 508:8490, 508:8827 |

### 03 · Proposals / Create, save and submit

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:8106](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-8106) | CLUB-03 / Submit Event Proposal · AI-assisted | 1440 × 1881 | Visible | 97 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:8358, 508:8490 |
| [508:8358](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-8358) | CLUB-03 / Finance Draft Saved | 1440 × 1805 | Visible | 14 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:8106 |
| [508:8490](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-8490) | CLUB-04 / Proposal Submitted | 1440 × 1556 | Visible | 16 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450 |

### 04 · Proposals / Rejection, revision and approval

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:8827](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-8827) | CLUB-06 / Trading Simulation Lab Rejected | 1440 × 1598 | Visible | 13 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:9076 |
| [508:9076](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-9076) | CLUB-03 / Revise Trading Proposal | 1440 × 1669 | Visible | 19 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:8490 |
| [508:9201](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-9201) | CLUB-05 / Proposal Approved | 1440 × 1548 | Visible | 14 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:9434, 508:10318, 508:10667 |

### 05 · Poster / Upload and error recovery

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:9434](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-9434) | CLUB-07 / AI Poster Upload | 1440 × 1080 | Visible | 18 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:9201, 508:9739, 508:9591, 508:9900 |
| [508:9591](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-9591) | CLUB-07 / Ready | 1440 × 1206 | Visible | 13 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:9201, 508:9434, 508:9900 |
| [508:9739](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-9739) | CLUB-07 / Extraction Failed | 1440 × 1087 | Visible | 15 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:9201, 508:9434, 508:9900, 508:9591 |

### 06 · Publication / Review, confirm and preview

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:9900](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-9900) | CLUB-08 / AI Extraction Results | 1440 × 1336 | Visible | 11 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:9591, 508:9434, 508:10029 |
| [508:10029](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-10029) | CLUB-09 / Publish Event Confirmation | 1440 × 1336 | Visible | 3 | 5:38450, 508:9900, 837:32 |
| [837:32](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=837-32) | CLUB-10 / Event Published | 1440 × 1480 | Visible | 11 | 654:1118, 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:10318, 508:10667 |
| [508:10318](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-10318) | CLUB-19 / Event Preview — The Finance Exchange 2026 | 1440 × 1480 | Visible | 11 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:10667 |

### 07 · Events / Upcoming, management and editing

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:10483](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-10483) | CLUB-11 / My Events — Upcoming | 1440 × 1080 | Visible | 9 | 508:7016, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:8106, 508:10967, 508:10667 |
| [508:10667](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-10667) | CLUB-13 / The Finance Exchange 2026 | 1440 × 1623 | Visible | 12 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:11600, 508:12141, 508:10837 |
| [508:10837](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-10837) | CLUB-20 / Event Edit Prefilled | 1440 × 2280 | Visible | 10 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:10667 |

### 08 · Events / Past records and feedback

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:10967](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-10967) | CLUB-12 / My Events — Past | 1440 × 1080 | Visible | 10 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:8106, 508:11184 |
| [508:11184](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-11184) | CLUB-15 / Finance Foundations Workshop | 1440 × 1441 | Visible | 8 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:10967 |

### 09 · Participants / Select event, manage and export

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:11391](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-11391) | CLUB-14 / Select Event - Sidebar Entry | 1440 × 1080 | Visible | 7 | 508:7016, 508:10483, 508:7257, 508:12023, 508:12504, 5:38450, 508:11600 |
| [508:11600](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-11600) | CLUB-14 / Participant Management | 1440 × 1608 | Visible | 12 | 508:7016, 508:10483, 508:7257, 508:12023, 508:12504, 5:38450, 508:11801, 508:11391, 508:10667 |
| [508:11801](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-11801) | CLUB-14 / Export Scope - All | 1440 × 1080 | Visible | 16 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:11600 |

### 10 · Announcements / Create, publish and view

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:12023](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-12023) | CLUB-16 / Announcements | 1440 × 1270 | Visible | 15 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12504, 5:38450, 508:12141, 508:12384 |
| [508:12141](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-12141) | CLUB-17 / Create Announcement | 1440 × 1191 | Visible | 15 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450, 508:12249 |
| [508:12249](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-12249) | CLUB-17 / Publish Confirmation | 1440 × 1192 | Visible | 3 | 5:38450, 508:12141, 508:12023 |
| [508:12384](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-12384) | CLUB-22 / Notice Details | 1440 × 1080 | Visible | 11 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450 |

### 11 · Club profile / View and edit

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [508:12504](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-12504) | CLUB-18 / Club Profile | 1440 × 1255 | Visible | 7 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 5:38450, 508:12618 |
| [508:12618](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=508-12618) | CLUB-21 / Profile Edit Prefilled | 1440 × 1152 | Visible | 16 | 508:7016, 508:10483, 508:7257, 508:11391, 508:12023, 508:12504, 5:38450 |

## 05 · University Admin


### Admin Dashboard

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [624:14](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-14) | 01 · Admin dashboard | 1440 × 920 | Visible | 15 | 624:3713, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:218, 624:302, 624:372, 624:926 |
| [624:100](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-100) | 00 · University Admin sign-in | 1440 × 920 | Hidden | 1 | 646:2 |
| [646:2](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=646-2) | 01a · Admin dashboard / pending proposal notice | 1440 × 920 | Visible | 17 | 624:3713, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:218, 624:302, 624:372, 624:926, 624:14 |

### Event Approvals-Filter/Search/Changes Update

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [624:113](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-113) | 02 · Approvals / approvals | 1440 × 920 | Visible | 20 | 624:3713, 624:14, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:512, 624:617, 624:218, 624:302, 624:372, 624:848, 624:926, 624:999, 624:1068, 624:1137 |
| [624:218](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-218) | 02 · Approvals / pending | 1440 × 920 | Visible | 19 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:512, 624:617, 624:302, 624:372, 624:848, 624:926 |
| [624:302](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-302) | 02 · Approvals / approved | 1440 × 920 | Visible | 17 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:512, 624:617, 624:218, 624:372, 624:848, 624:999 |
| [624:372](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-372) | 02 · Approvals / rejected | 1440 × 920 | Visible | 17 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:512, 624:617, 624:218, 624:302, 624:848, 624:1068 |
| [624:442](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-442) | 02 · Approvals / changes | 1440 × 920 | Hidden | 16 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 624:512, 624:617, 624:218, 624:302, 624:372, 624:1137 |
| [624:512](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-512) | 02 · Approvals / searchInput | 1440 × 920 | Visible | 22 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:617, 624:218, 624:302, 624:372, 624:848, 624:926, 624:999, 624:1068, 624:1137 |
| [624:617](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-617) | 02 · Approvals / search | 1440 × 920 | Visible | 17 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:512, 624:848, 624:926 |
| [624:694](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-694) | 02 · Approvals / approvedUpdate | 1440 × 920 | Visible | 19 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:512, 624:617, 624:218, 624:302, 624:372, 624:848, 624:1206, 624:999 |
| [624:771](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-771) | 02 · Approvals / rejectedUpdate | 1440 × 920 | Visible | 19 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:512, 624:617, 624:218, 624:302, 624:372, 624:848, 624:1281, 624:1068 |
| [624:848](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-848) | 02 · Approvals / changesUpdate | 1440 × 920 | Visible | 19 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:512, 624:617, 624:218, 624:302, 624:372, 624:1356, 624:1137 |

### Event Approvals-View/Review/Approved/Rejected/Changes

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [624:926](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-926) | 03 · Proposal / review | 1440 × 920 | Visible | 14 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:218, 624:1431, 624:1487, 624:1567 |
| [624:999](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-999) | 03 · Proposal / view | 1440 × 920 | Visible | 11 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:302, 624:1897 |
| [624:1068](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1068) | 03 · Proposal / viewPastReject | 1440 × 920 | Visible | 11 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:372, 624:1897 |
| [624:1137](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1137) | 03 · Proposal / viewPastChanges | 1440 × 920 | Visible | 11 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:1897 |
| [624:1206](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1206) | 03 · Proposal / approved' | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:694, 624:1431, 624:1897 |
| [624:1281](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1281) | 03 · Proposal / rejected | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:771, 624:1431, 624:1897 |
| [624:1356](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1356) | 03 · Proposal / changes | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:848, 624:1431, 624:1897 |
| [624:1431](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1431) | 03 · Proposal / PDF preview | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:926 |
| [624:1487](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1487) | 03 · Proposal / approveConfirm | 1440 × 920 | Visible | 16 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:218, 624:1431, 624:1567, 624:926, 624:1206 |
| [624:1567](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1567) | 03 · Proposal / rejectReason | 1440 × 920 | Visible | 18 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:218, 624:1431, 624:1487, 624:926, 624:1734, 624:1650 |
| [624:1650](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1650) | 03 · Proposal / rejectError | 1440 × 920 | Visible | 18 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:218, 624:1431, 624:1487, 624:1567, 624:926, 624:1734 |
| [624:1734](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1734) | 03 · Proposal / rejectFilled | 1440 × 920 | Visible | 17 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:218, 624:1431, 624:1487, 624:1567, 624:926, 624:1816 |
| [624:1816](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1816) | 03 · Proposal / rejectConfirm | 1440 × 920 | Visible | 17 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:218, 624:1431, 624:1487, 624:1567, 624:1734, 624:1281 |
| [624:1897](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1897) | Request a correction | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450 |
| [624:1944](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-1944) | 03 · Proposal / marketLocked | 1440 × 920 | Hidden | 9 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 624:218 |
| [624:2011](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2011) | 03 · Proposal / fitness | 1440 × 920 | Hidden | 9 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 624:218 |

### Events-View/Filter/Search

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [624:2079](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2079) | 04 · Events / All | 1440 × 920 | Visible | 15 | 624:3713, 624:14, 624:113, 624:2667, 624:3262, 624:3998, 5:38450, 624:2600, 624:2251, 624:2325, 624:2380, 624:2435, 624:2490, 624:2545 |
| [624:2177](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2177) | 04 · Events / Club | 1440 × 920 | Hidden | 13 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 624:2600, 624:2251, 624:2325, 624:2380 |
| [624:2251](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2251) | 04 · Events / Status | 1440 × 920 | Visible | 13 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2325, 624:2380 |
| [624:2325](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2325) | 04 · Events / The Finance Exchange 2026 | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450 |
| [624:2380](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2380) | 04 · Events / Market Outlook Roundtable | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450 |
| [624:2435](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2435) | 04 · Events / Campus Fitness Weekend | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450 |
| [624:2490](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2490) | 04 · Events / Campus Photo Walk | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450 |
| [624:2545](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2545) | 04 · Events / Night Run | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450 |
| [624:2600](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2600) | 04 · Events / Title search | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2251 |

### Club Management-View/Search/Edit

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [624:2667](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2667) | 05 · Clubs / allClubs | 1440 × 920 | Visible | 13 | 624:3713, 624:14, 624:113, 624:2079, 624:3262, 624:3998, 5:38450, 624:2741, 624:2803, 624:2917, 624:2973 |
| [624:2741](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2741) | 05 · Clubs / clubSearch | 1440 × 920 | Visible | 11 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2803 |
| [624:2803](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2803) | 05 · Clubs / clubDetail | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2380, 624:3149 |
| [624:2860](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2860) | 05 · Clubs / clubDetailFiltered | 1440 × 920 | Hidden | 11 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 624:2741, 624:2380 |
| [624:2917](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2917) | 05 · Clubs / sportsClub | 1440 × 920 | Visible | 11 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2435 |
| [624:2973](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-2973) | 05 · Clubs / photoClub | 1440 × 920 | Visible | 11 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2490 |
| [624:3029](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3029) | 05 · Clubs / clubSaved | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2380, 624:3149 |
| [624:3089](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3089) | 05 · Clubs / clubSavedFiltered | 1440 × 920 | Hidden | 11 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 624:2741, 624:2380 |
| [624:3149](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3149) | 05 · Clubs / clubEdit | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2803, 624:3202 |
| [624:3202](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3202) | 05 · Clubs / clubConfirm | 1440 × 920 | Visible | 14 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:2803, 624:3149, 624:3029 |

### Announcements-Create/View

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [624:3262](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3262) | 06 · Announcements / announcements | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3998, 5:38450, 624:3479, 624:3432 |
| [624:3319](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3319) | 06 · Announcements / announcementDone | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3479, 624:3385, 624:3432 |
| [624:3385](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3385) | Campus facilities update | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3319 |
| [624:3432](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3432) | viewAnnouncement1 | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450 |
| [624:3479](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3479) | 06 · Announcements / blank | 1440 × 920 | Visible | 14 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3593, 624:3535 |
| [624:3535](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3535) | 06 · Announcements / error | 1440 × 920 | Visible | 13 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3593 |
| [624:3593](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3593) | 06 · Announcements / filled | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3649 |
| [624:3649](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3649) | 06 · Announcements / confirm | 1440 × 920 | Visible | 16 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3593, 624:3319 |

### Profile-Edit/LogOut

| Node | Figma frame | Size (px) | Visibility | Interactions | Targets |
|---|---|---|---|---:|---|
| [624:3713](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3713) | 07 · Profile / view | 1440 × 920 | Visible | 8 | 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3768 |
| [624:3768](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3768) | 07 · Profile / edit | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3825, 624:3940 |
| [624:3825](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3825) | 07 · Profile / blank | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3768, 624:3882 |
| [624:3882](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3882) | 07 · Profile / error | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3768, 624:3825 |
| [624:3940](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3940) | 07 · Profile / saved | 1440 × 920 | Visible | 10 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 624:3998, 5:38450, 624:3768 |
| [624:3998](https://www.figma.com/design/JG2XPLrLALIByDkiJNLaMA/Clubify_HCI_Protoype?node-id=624-3998) | 07 · Profile / Sign out | 1440 × 920 | Visible | 12 | 624:3713, 624:14, 624:113, 624:2079, 624:2667, 624:3262, 5:38450 |
