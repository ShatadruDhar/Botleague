# Product Requirements Document
## BotLeague — Marketing & Registration Landing Page
**Version:** 1.0  
**Document Type:** Full-Page PRD  
**Source:** Figma Design — Assignment Task (Node: 52-2)

---

## 1. Overview

BotLeague is a national robotics competition platform targeted at students and young engineers across India. This document defines every section, component, content element, interaction, and layout requirement for the single-page marketing and registration website as depicted in the Figma design.

**Page Purpose:** Introduce BotLeague, display live/upcoming competition events, guide users through the journey of joining, explain platform value, showcase categories and competition disciplines, surface league advantages, collect sign-ups for different ecosystem roles, and display sponsors and footer navigation.

**Target Audience:** Students, young engineers, educators, robotics enthusiasts, potential judges, volunteers, and sponsors across India.

**Color Palette (Global):**
- Background (primary): `#0D0D0D` (near-black)
- Background (section alternate): `#111111` / `#1A1A1A`
- Accent / CTA: `#FF3B00` (vivid red-orange)
- Primary Text: `#FFFFFF`
- Secondary Text: `#AAAAAA` (muted gray)
- Highlight / Active: `#FFD700` (gold/yellow) — used in logo and select icons
- Card background: `#1C1C1C`
- Border / Divider: `#2A2A2A`

**Typography (Global):**
- Display / Hero: Bold, uppercase, sans-serif (approx. 48–64px)
- Section Headings: Bold, sans-serif (approx. 28–36px)
- Sub-headings / Card Titles: Semi-bold (approx. 16–20px)
- Body Copy: Regular (approx. 13–14px), color `#AAAAAA`
- Labels / Tags: Uppercase, letter-spaced (approx. 10–12px)
- CTA Buttons: Bold, uppercase, sans-serif

---

## 2. Page Sections — Sequential Order

---

### Section 1: Navigation Bar (Header)

**Layout:** Full-width, fixed or sticky top bar. Dark background matching page.

**Left — Logo:**
- Text logo: `BOTLEAGUE` with a lightning-bolt or stylized "B" icon prefix rendered in gold/yellow (`#FFD700`)
- Logo text appears in white with the icon accent in yellow

**Center — Navigation Links:**
- Five links rendered in white, regular weight, spaced evenly:
  1. `Events`
  2. `Programs`
  3. `Community`
  4. `Ranks`
- All links are plain text, no underline, hover state to be defined

**Right — Action Buttons:**
- `LOGIN` — outlined/ghost button, white border, white text, no fill, small size
- `REGISTER NOW` — filled button, background `#FF3B00`, white text, bold, uppercase, small-medium size
- Both buttons have consistent border-radius (approximately 4px)

**Banner Strip (Below Nav or Part of Nav):**
- A thin horizontal strip below the nav bar
- Background: dark with a colored left-side accent stripe (red-orange)
- Content: Small text — episode or news ticker. Example text visible: `#205 Episode 11: Bengaluru Regionals`
- Right side of strip: `WATCH LIVE` — a small pill/badge button in red-orange with white text

---

### Section 2: Hero Section

**Layout:** Full-width, tall section. Background is a dark scene with a dramatic robotic combat photograph/illustration overlaid. The robots appear to be battle bots in an arena-like setting. Image sits on the right half; text content is on the left half.

**Background:** Dark (`#0D0D0D`) with a high-contrast robot imagery blended or overlaid on the right side of the viewport. The imagery has a cinematic, action-oriented feel.

**Left Content Block:**

- **Pre-heading tag (optional small label):** Not visible — hero flows directly into headline
- **Primary Headline (H1):** 
  ```
  INDIA'S ULTIMATE
  ROBOTICS ARENA
  ```
  Font: Large, bold, uppercase, white. Two lines. Approximately 52–64px. Tracking is tight.

- **Sub-headline / Description:**
  ```
  Build. Compete. Rank. The National
  Ecosystem for Robotics Arena
  ```
  Font: Regular weight, white or light gray, approximately 14–16px. Two lines below the headline.

- **CTA Buttons (Two, side by side):**
  1. `CREATE ACCOUNT` — Primary CTA. Background: `#FF3B00`. Text: white, bold, uppercase. Padding: approx. 12px 24px. Border-radius: ~4px.
  2. `EXPLORE EVENTS` — Secondary CTA. Outlined style. Border: white or red. Text: white, bold, uppercase. Same sizing as primary button.

**Right Content:** Full robot combat imagery — photorealistic or rendered. No text overlay on the image side.

**Section Height:** Tall — approximately 500–600px viewport height.

---

### Section 3: Competitions & Events

**Section Background:** Dark gray / near-black (`#111111` or `#1A1A1A`), slight contrast from hero.

**Section Header:**
- Label: `COMPETITIONS & EVENTS` — white, bold, large (approx. 28–32px), left-aligned within container

**Three-Column Layout:**

#### Column 1 — LIVE NOW
- **Column Label:** `LIVE NOW` — red-orange (`#FF3B00`), uppercase, small bold label
- **Content:** A tournament bracket visualization (single or double elimination)
  - Bracket rendered in a graphical format showing match pairings
  - Each bracket node has small gray placeholder boxes (team names, scores)
  - Lines connecting bracket nodes are rendered in white/gray
  - The bracket spans multiple rounds (appears to be 4 teams or more)
  - Visual style: minimal, line-art bracket on dark background

#### Column 2 — UPCOMING
- **Column Label:** `UPCOMING` — white, uppercase, small bold label
- **Two Event Cards stacked vertically:**

  **Event Card 1:**
  - Title: `Event in Mumbai`
  - Date: `11/1/25` (formatted as day/month/year)
  - Location: `Bdo` (abbreviated location label with icon or small text)
  - Category: `ORC` (competition category label)
  - Category tag: `Category Lorem` — pill/tag style label, light background or border
  - CTA Button: `REGISTER` — full-width within card, background `#FF3B00`, white bold uppercase text, border-radius ~4px

  **Event Card 2:**
  - Title: `Event in Delhi`
  - Date: `11/1/26`
  - Location: `Bdo`
  - Category: `ORC`
  - Category tag: `Category Lorem`
  - CTA Button: `REGISTER` — same style as above

  **Event Card Styling:**
  - Background: `#1C1C1C` or slightly lighter dark card
  - Padding: ~16px
  - Border: subtle dark border or no border
  - Typography: event title in white (~14px bold), metadata in gray (~12px)

#### Column 3 — PAST RESULTS
- **Column Label:** `PAST RESULTS` — white, uppercase, small bold label
- **Three result list items stacked:**
  1. `Bengaluru Regionals` — white text, ~14px, followed by sub-text `Lorem ipsum` in gray
  2. `Bengaluru Regionals` — same pattern
  3. `Bengaluru Regionals` — same pattern
- Each list item has a small visual separator or spacing
- No CTA buttons — informational display only
- Sub-text under each event name in muted gray, ~12px

**Column Dividers:** Subtle vertical dividers or spacing (~32–40px gap) between the three columns.

---

### Section 4: User Journey — "Your Path to the League"

**Section Background:** Black (`#0D0D0D`)

**Section Header (Centered):**
- Small label above heading: `USER JOURNEY` — uppercase, muted/gray, letter-spaced, ~11px
- Main heading: `YOUR PATH TO THE LEAGUE` — white, bold, large (~32–36px), centered
- Sub-label below heading: `4 easy steps lorem ipsum dolor sit amet` — muted gray, small (~13px), centered

**Four-Step Progress Flow (Horizontal):**

Four steps displayed in a row with connecting lines or arrows between them.

**Step Indicators:** Each step has:
- A circular icon container (~60–72px diameter) in dark background with a colored icon inside
- Icon style: line-art / outline icon, in gold/yellow (`#FFD700`) or white
- A step number label below the icon: `STEP 1`, `STEP 2`, `STEP 3`, `STEP 4` — uppercase, muted gray, small
- A step title below the number — white, semi-bold

**Step Details:**

| Step | Icon Description | Step Label | Step Title |
|------|-----------------|------------|------------|
| 1 | Wrench / tools icon | `STEP 1` | `BUILD YOUR TEAM` |
| 2 | Trophy or podium icon | `STEP 2` | `COMPETE ACROSS INDIA` |
| 3 | Bar chart / ranking icon | `STEP 3` | `EARN NATIONAL RANKING & VALUE` |
| 4 | Group / people icon | `STEP 4` | `JOIN THE LEAGUE` |

**Connectors:** Dashed or solid horizontal lines connecting the step circles from left to right.

**Active/Highlighted Step:** Step 2 (`COMPETE ACROSS INDIA`) appears visually highlighted — the circle border may be brighter or the icon more prominent, suggesting a progress state.

---

### Section 5: What is BotLeague?

**Section Background:** Dark (`#111111`)

**Section Header (Left-aligned):**
- Heading: `WHAT IS BOTLEAGUE?` — white, bold, large (~32px)

**Four-Feature Grid (2×2):**

Each feature block contains:
- A numbered label: `1.`, `2.`, `3.`, `4.` — in red-orange (`#FF3B00`), bold
- A feature title — white, bold, ~18px
- A description paragraph — muted gray, regular, ~13px, 2–3 lines

**Feature Details:**

**1. STRUCTURED EVENTS**
> "From one-off events to a full round competitive season."

**2. DIGITAL IDENTITY**
> "Your professional robotics legacy tracked and verified."

**3. NATIONAL RANKING**
> "Benchmark your skills against the best engineers in India."

**4. CAREER PATHWAY**
> "Turning early victories into real world industry opportunities."

**Layout:** 2 columns × 2 rows. Each cell has generous padding (~24px). No card backgrounds — text sits directly on the section background. Feature blocks are separated by whitespace only (no visible borders or dividers).

**Right Side:** There appears to be a visual/illustration on the right side of this section — partially visible robotic or circuit imagery, possibly a decorative element. Positioned to the right of the 2×2 text grid.

---

### Section 6: Categories

**Section Background:** Black (`#0D0D0D`)

**Section Header (Left-aligned):**
- Heading: `CATEGORIES` — white, bold, large (~32px)

**Four Category Cards (Horizontal Row):**

Each card contains:
- An icon/illustration at the top — circular badge or icon in a themed color
- A category title — white, bold, ~16px
- A short description — muted gray, ~12–13px, 1–2 lines
- A `LEARN MORE →` text link — in red-orange (`#FF3B00`), small, with right arrow

**Card Details:**

| Card | Icon Color/Theme | Title | Description |
|------|-----------------|-------|-------------|
| 1 | Gold/yellow with "M" emblem | `MINI MAKERS` | "Where Creativity Meets Technology" |
| 2 | Yellow lightbulb / gear icon | `JUNIOR INNOVATORS` | "Engineering & Programming for Ages [x]" |
| 3 | Blue/teal person icon | `YOUNG ENGINEERS` | "Advanced Wireless & Autonomous Careers" |
| 4 | Purple/teal robot brain icon | `ROBO MINDS` | "Elite Professional Robots & Robotics" |

**Card Styling:**
- Background: `#1C1C1C` or `#181818`
- Border: subtle `1px` border in `#2A2A2A` or no border
- Border-radius: ~8px
- Padding: ~20–24px
- Equal width (4 columns, equal distribution)
- Icon size: ~48–56px

---

### Section 7: Competition Disciplines

**Section Background:** Dark (`#111111`)

**Section Header:**
- Small label above heading: `SPORTS` — uppercase, red-orange (`#FF3B00`), letter-spaced, ~11px
- Main heading: `COMPETITION DISCIPLINES` — white, bold, large (~32px), left-aligned

**Discipline Cards (Grid: 3 columns top row + 2 columns bottom row):**

Each card is an image card with:
- A full-bleed background photograph/illustration (action/cinematic style imagery related to the discipline)
- Dark gradient overlay from bottom
- Discipline name as text at the bottom of the card — white, bold, ~16px
- Cards are rectangular, approximately 16:9 or slightly taller ratio

**Disciplines (Top Row — 3 cards):**

1. **Robo Race** — Image: robot racing imagery (dark, action)
2. **Line Follower** — Image: line-following robot imagery
3. **RC Racing** — Image: RC car racing imagery

**Disciplines (Bottom Row — 2 cards):**

4. **Robo Hockey** — Image: robots playing hockey-like arena game
5. **Robo War** — Image: battle bots/combat robots in arena

**Card Styling:**
- Border-radius: ~8px
- Image is full-card background
- Text positioned at bottom-left with shadow or gradient behind for legibility
- Consistent card height across each row
- Gap between cards: ~12–16px

---

### Section 8: Why Register? — The League Advantage

**Section Background:** Black (`#0D0D0D`)

**Section Header (Left-aligned, stacked two lines):**
- Line 1: `WHY REGISTER ?` — white, bold, large (~32px)
- Line 2: `THE LEAGUE ADVANTAGE` — white, bold, large (~32px)

**Two-Column Layout:**

#### Left Column — Advantage List

Four advantage rows, each containing:
- An icon on the left (circular or small icon element) in red-orange or themed color
- Advantage title — white, bold, ~16px
- Description — muted gray, ~13px (shown for some items)

**Advantage Details:**

1. **NATIONAL RECOGNITION**
   - Icon: Trophy or recognition symbol, red-orange
   - No sub-description visible

2. **FAIR JUDGING**
   - Icon: Scales of justice / gavel symbol, red-orange
   - No sub-description visible

3. **CAREER OPS**
   - Icon: Briefcase icon, red-orange
   - Description: `"Bridge the gap between arena victories and top-tier tech placements"`

4. **HIGH - ENERGY ECO**
   - Icon: Lightning bolt / energy icon, red-orange
   - Description: `"Join a nationwide community of elite innovators and robotics athletes"`

Row spacing: ~24–32px between each item. Icon size: ~32–40px.

#### Right Column — Leaderboard Widget

A styled leaderboard card/widget displayed on the right side.

**Leaderboard Card:**
- Background: Dark card (`#1C1C1C`) with subtle border
- Header bar: Dark with label `LEADERBOARD` — white, bold, centered, ~14px
- **Large score display:** `508754` — large, bold, gold/yellow (`#FFD700`), ~36–40px, centered below header. Represents top score or user score.
- **Player icon/avatar:** A small robot or player avatar icon above the score number
- **Leaderboard rows (5–6 entries):** Each row contains:
  - Rank number or position indicator (colored bar on left — different colors per rank)
  - Player name: `Player Name` — white, ~12px
  - Score or value — right-aligned, muted
  - Small icon or badge per player
- Row colors cycle through colored left-border indicators (red, orange, yellow, green, blue, purple — for different ranks)
- Card border-radius: ~8–12px
- Card padding: ~16px

---

### Section 9: Join the Ecosystem

**Section Background:** Dark (`#111111`)

**Section Header (Centered):**
- Heading: `JOIN THE ECOSYSTEM` — white, bold, large (~32px), centered

**Three-Column Sign-Up Form Layout:**

Each column is a sign-up form card for a different role.

#### Form Card 1 — BECOME IN JUDGE
- Card title: `BECOME IN JUDGE` — white, bold, ~18px
- Fields (stacked vertically):
  1. `Name` — text input, placeholder "Name", dark background, light border
  2. `Location` — text input, placeholder "Location"
  3. `Email` — text input, placeholder "Email"
- CTA: `SIGN UP` — full-width button, background `#FF3B00`, white bold text, uppercase, border-radius ~4px

#### Form Card 2 — VOLUNTEER
- Card title: `VOLUNTEER` — white, bold, ~18px
- Fields (same as above):
  1. `Name`
  2. `Location`
  3. `Email`
- CTA: `SIGN UP` — same styling as above

#### Form Card 3 — COMMUNITY MEMBER
- Card title: `COMMUNITY MEMBER` — white, bold, ~18px
- Fields (same as above):
  1. `Name`
  2. `Location`
  3. `Email`
- CTA: `SIGN UP` — same styling as above

**Form Field Styling (all fields):**
- Background: `#1A1A1A` or `#222222`
- Border: `1px solid #333333`
- Border-radius: ~4px
- Text color: `#AAAAAA` (placeholder), white (typed text)
- Height: ~40px
- Full width within card
- Spacing between fields: ~12px

**Card Styling:**
- Background: `#1C1C1C`
- Padding: ~24px
- Border-radius: ~8px
- No drop shadow or subtle shadow
- Equal width across 3 columns
- Gap between cards: ~24px

---

### Section 10: Sponsors

**Section Background:** Black (`#0D0D0D`)

**Section Header (Left-aligned):**
- Heading: `SPONSORS` — white, bold, ~28px

**Sponsor Logos (Horizontal Row):**

A horizontal row of sponsor logos, evenly spaced. Each logo appears to be a circular badge or emblem style.

**Sponsors listed (left to right):**
1. **NIT DELHI** — circular emblem, institutional crest style
2. **[Unnamed sponsor]** — circular logo, appears to be a tech/robotics company
3. **INDIAN BIT** — circular emblem
4. **[Unnamed sponsor]** — circular emblem with gear/tech icon
5. **NIT SILCHAR** — circular emblem
6. **SUNSET ROBO COMPANY** — circular badge (two sponsors merged in display — "Sunset" + "Robo Company")
7. **IIT BOMBAY** — circular institutional emblem
8. **[Unnamed]** — circular emblem
9. **ROBO COMPANY** — circular badge

**Logo Styling:**
- Each logo is in a circular container, ~60–72px diameter
- Logos appear in grayscale or monochrome treatment against dark background
- Consistent horizontal spacing (~24–32px between each)
- No borders around the row — logos float on dark background

---

### Section 11: Footer

**Section Background:** Black (`#0D0D0D`)

**Two-Column Footer Layout:**

#### Left Column — QUICK LINKS
- Label: `QUICK LINKS` — white, bold, ~14px
- Content below: Placeholder text or link items in muted gray (links not legible at this resolution but implied to be navigation links)

#### Right Column — SOCIAL MEDIA
- Label: `SOCIAL MEDIA` — white, bold, ~14px
- Social media icons displayed in a horizontal row:
  1. **YouTube** — YouTube icon
  2. **Instagram** — Instagram icon
  3. **Facebook** — Facebook icon
  4. **Twitter / X** — Twitter/X icon
- Icons are white, approximately 20–24px, evenly spaced
- Icons are clickable links (no label text visible beneath icons)

**Footer Divider:** A subtle horizontal line or spacing separates the footer from the Sponsors section above.

---

## 3. Global Interaction Requirements

| Element | Interaction |
|--------|-------------|
| Nav links | Hover: underline or color change to red-orange |
| `REGISTER NOW` button (nav) | Click: navigate to registration section or page |
| `LOGIN` button (nav) | Click: navigate to login page/modal |
| `WATCH LIVE` (banner) | Click: open live stream in new tab or modal |
| `CREATE ACCOUNT` (hero) | Click: navigate to sign-up flow |
| `EXPLORE EVENTS` (hero) | Click: smooth scroll to Competitions & Events section |
| `REGISTER` (event cards) | Click: navigate to event-specific registration page |
| `LEARN MORE →` (category cards) | Click: navigate to category detail page |
| `SIGN UP` (ecosystem forms) | Click: submit form with validation; show success state |
| Sponsor logos | Click: navigate to sponsor's external website in new tab |
| Social media icons | Click: open respective social profile in new tab |
| Leaderboard widget | Informational — no interaction required unless linked to full leaderboard page |

---

## 4. Form Validation Requirements (Join the Ecosystem)

All three sign-up forms share the same validation rules:

- **Name:** Required. Minimum 2 characters. No special characters except hyphen and apostrophe.
- **Location:** Required. Free text.
- **Email:** Required. Must match standard email format (`user@domain.tld`).
- **On Submit:** 
  - If invalid: Show inline error below the offending field in red text.
  - If valid: Show a success message or confirmation banner. Optionally replace form with a thank-you state.
- **Button state:** `SIGN UP` button should show a loading/spinner state during submission and be disabled to prevent double submission.

---

## 5. Responsive Behavior Notes

While the Figma design shows a desktop layout (approximately 1280–1440px wide), the following adaptations are expected:

- **Navigation:** Collapses to a hamburger menu on mobile (<768px)
- **Hero:** Stacks to single column; image moves below text or becomes background
- **Competitions & Events:** 3 columns collapse to single-column stack
- **User Journey:** 4-step horizontal row collapses to 2×2 grid or vertical list on mobile
- **What is BotLeague:** 2×2 grid collapses to single column
- **Categories:** 4 cards collapse to 2×2 grid on tablet, 1 column on mobile
- **Competition Disciplines:** 3+2 grid collapses to 2 columns on tablet, 1 column on mobile
- **League Advantage:** 2-column layout stacks vertically on mobile; leaderboard card goes below
- **Join the Ecosystem:** 3 form columns collapse to single column on mobile
- **Sponsors:** Scrollable horizontal row or wrapping grid on mobile
- **Footer:** 2 columns stack to single column on mobile

---

## 6. Assets Required

| Asset | Type | Notes |
|-------|------|-------|
| BotLeague logo | SVG | Gold icon + white text |
| Hero background robots | Image (PNG/JPG) | High-res, dark themed, combat robots |
| Competition discipline images | 5× Images (JPG/PNG) | Action photography per discipline |
| Category icons | 4× SVG/PNG | Themed per category (Mini Makers, etc.) |
| Sponsor logos | 7–9× SVG/PNG | Circular emblem format |
| User Journey step icons | 4× SVG | Line-art style icons |
| Leaderboard avatar/icon | SVG/PNG | Robot or player avatar |
| Social media icons | 4× SVG | YouTube, Instagram, Facebook, Twitter/X |
| Advantage section icons | 4× SVG | Trophy, Scales, Briefcase, Lightning bolt |

---

## 7. Content Summary

| Section | Primary CTA | Secondary CTA |
|---------|-------------|---------------|
| Nav | REGISTER NOW | LOGIN |
| Hero | CREATE ACCOUNT | EXPLORE EVENTS |
| Events (each card) | REGISTER | — |
| Categories (each card) | LEARN MORE → | — |
| Ecosystem (each form) | SIGN UP | — |

---

*End of PRD — BotLeague Landing Page v1.0*