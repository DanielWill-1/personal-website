---
name: Daniel Willson Velladurai, personal website
description: Two designs live here. The live site (H&E scan-line, styles.css) and a standalone lab-notebook page (archive/index-notebook.html, not linked from the live site).
colors:
  live-bg: "#f6f6f9"
  live-surface: "#ffffff"
  live-ink: "#1d1938"
  live-ink-2: "#494564"
  live-accent: "#b3205b"
  notebook-paper: "#e3ede0"
  notebook-sheet: "#f1f6ee"
  notebook-grid: "#cddfc9"
  notebook-grid-fifth: "#b9d2b5"
  notebook-ink: "#15241b"
  notebook-ink-2: "#34493b"
  notebook-ink-3: "#4a6050"
  notebook-spine: "#17261d"
  notebook-on-spine: "#d3e4cd"
  notebook-ballpoint-blue: "#2038b8"
  notebook-on-blue: "#ffffff"
  notebook-dark-paper: "#0f1a14"
  notebook-dark-sheet: "#15241b"
  notebook-dark-ink: "#e1eedb"
  notebook-dark-spine: "#070d0a"
  notebook-dark-blue: "#9db0ff"
typography:
  live-sans:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  live-serif:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
  notebook-display:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5.2vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  notebook-headline:
    fontFamily: "Archivo, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 3.6vw, 3rem)"
    fontWeight: 800
    lineHeight: "3rem"
    letterSpacing: "-0.02em"
  notebook-title:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: "2.25rem"
    letterSpacing: "-0.01em"
  notebook-body:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  notebook-label:
    fontFamily: "Spline Sans Mono, ui-monospace, Consolas, Courier New, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: "1.5rem"
    letterSpacing: "0.12em"
rounded:
  notebook-tab: "0.375rem"
spacing:
  notebook-grid-unit: "1.5rem"
  notebook-spine-width: "4.5rem"
  notebook-margin-left-wide: "7.5rem"
  notebook-margin-right-wide: "9rem"
components:
  notebook-button:
    backgroundColor: "{colors.notebook-ink}"
    textColor: "{colors.notebook-paper}"
    typography: "{typography.notebook-title}"
    height: "2.75rem"
    padding: "0 1.25rem"
  notebook-entry-sheet:
    backgroundColor: "{colors.notebook-sheet}"
    textColor: "{colors.notebook-ink}"
    padding: "2.25rem"
  notebook-edge-tab:
    backgroundColor: "{colors.notebook-spine}"
    textColor: "{colors.notebook-on-spine}"
    rounded: "{rounded.notebook-tab}"
    height: "3rem"
  notebook-edge-tab-current:
    backgroundColor: "{colors.notebook-ballpoint-blue}"
    textColor: "{colors.notebook-on-blue}"
  notebook-chip:
    textColor: "{colors.notebook-ink}"
    typography: "{typography.notebook-label}"
    padding: "0 0.5rem"
---

> **Two designs, one file.** Part 1 (everything from "Design notes" down to "Other files") describes the live site: `index.html`, `blogs.html`, `blog1.html`, `styles.css`. Part 2 (from "Design System: Lab Notebook" onward) describes `archive/index-notebook.html`, a separate standalone page that the live site does not link to. Frontmatter tokens prefixed `live-` belong to Part 1, `notebook-` to Part 2. Do not mix them: the notebook's green paper and blue ink must not leak into the live site, and the live site's pink accent must not appear in the notebook.

# Design notes

## The idea

The page borrows from eye-imaging software, where a scan line shows where a slice was
taken. The intro is plain and centred, so your name and research line come first.

- **The scan line** (a pink rule with a tick) runs out from each section heading and
  appears under navigation links on hover.
- **The outline** marks results. In the pipeline diagrams, inputs are dashed, steps are
  grey, and outputs get the pink outline.
- **Each featured paper has a diagram** of how it works, so a visitor can grasp it
  without reading the abstract.

## Palette

Taken from H&E, the standard tissue stain: haematoxylin (violet-blue) and eosin (pink).

| Role | Variable | Light | Dark |
|---|---|---|---|
| Background | `--bg` | `#f6f6f9` | `#121020` |
| Cards | `--surface` | `#ffffff` | `#1a172b` |
| Text | `--ink` | `#1d1938` | `#eeecf7` |
| Secondary text | `--ink-2` | `#494564` | `#c0bcd6` |
| Accent | `--accent` | `#b3205b` | `#ff7dab` |

Status colours: green = published, blue = accepted, amber = under review, grey = in
preparation, violet (`--active`) = software still being built. A role such as
"Co-founder" uses the text colour. Every badge also says its status in words.
The "In preparation" list is set smaller than the rest.

Use the accent sparingly. It means "look here": the scan line, outputs, hover and focus.

## Type

- **Literata** (serif) for research writing: your positioning line, paper titles, bio.
- **Schibsted Grotesk** (sans) for everything else: your name, navigation, projects.
- Both fonts are hosted in the `fonts` folder, one variable file per script, and declared at the top of
  `styles.css`. Pages make no third-party font requests. Do not preload them: on a slow phone connection
  that delayed first paint, because the fonts compete with the stylesheet.

## Motion

Nothing animates on its own: only hover states, a short fade when you pick a project,
and smooth scrolling. The last two are off for visitors who ask for reduced motion.

## Editing

| To change | Go to |
|---|---|
| Colours, fonts, spacing | `styles.css`, section 1 |
| Latest news | `index.html`, search `class="latest"` |
| Add a publication | Copy an `<li>` in the right `pub-group` |
| Add a project | Copy one `<article data-project>` and one `<li class="project">`, with matching id and href |
| Add a blog post | Copy `blog1.html`, then add an `<li>` to the list in `blogs.html` and `index.html`. With two or more posts, delete `hidden` from the "All writing" link in `index.html` |
| Replace the research CV | Overwrite `daniel_cv.pdf` (take your phone number out first) |
| Replace the software resume | Overwrite `daniel_resume_swe.pdf` (take your phone number out first) |
| "Last updated" date | `index.html`, footer |

## Theme

The site opens in light mode. The sun/moon button switches to dark, and the choice is
remembered in that visitor's browser.

## Projects

Clicking a small project card shows that project in the large panel above the grid.
The cards are in two lists: main projects first, then "Other projects". Card names are
`<h3>` in the first list and `<h4>` in the second.

## Devices

- **Touch screens** (`pointer: coarse`): controls and text links have at least a 44px
  target. Text links get an invisible larger area, so nothing moves. Hover effects only
  apply where a mouse can hover, so they never stick after a tap.
- **Tablets:** the two smaller papers sit side by side from 736px up.
- **Landscape phones:** a shorter header and intro keep the buttons on the first screen.
- **Big monitors:** from 1600px the whole page scales up (112.5%, then 125% from 2000px).
- **Windows high contrast:** diagram lines, the current menu item and the selected project
  are redrawn, because that mode removes backgrounds.
- **Print:** always the light colours, with no buttons, every project printed, each paper
  and project kept on one page, and link addresses shown. Projects start on a new page.

## Other files

- `blogs.html` lists your posts and `blog1.html` is the first post. Both share `styles.css`.
- `archive/` holds earlier versions of the site, the unused lab-notebook design and old scripts.
  Nothing links to it. Old CVs (`archive/*.pdf`) and private notes (`archive/notes/`) stay on
  your computer: `.gitignore` keeps them from being published.


---

# Design System: Lab Notebook (`archive/index-notebook.html`)

Recorded from the shipped file: inline CSS in `archive/index-notebook.html`, fonts in `fonts/`. It is a single self-contained page with its own tokens and its own theme (`data-theme`, same `localStorage` key `theme` as the live site). `index.html` is unchanged and remains the live site.

## Overview

**Creative North Star: "The Bound Lab Notebook"**

One bound book: a dark spine, pale green engineering-grid paper, printed form fields on the title page, and tabs on the page edge. Work is pasted in as sheets and schematic figures; the one colour that is not paper, ink or spine is a ballpoint blue, kept for results, the current page and focus. Every line of text sits on a 1.5rem grid.

The register is a working record, not a portfolio poster. Headings are heavy and plain, data is set in monospace, and all structure is drawn with ruled lines (2px for section edges, 1px for rows) rather than shadows or tints. Nothing is handwritten or faux-aged.

**Key Characteristics:**
- Grid paper background drawn in CSS: 1.5rem minor lines, every fifth line darker.
- Flat: borders and rules only, no shadows, no gradients except as 1-2px rule lines.
- Pasted-in sheets (`--sheet`) for entries and figures sit on the paper (`--paper`).
- Page numbers ("Page 001" to "Page 007") sit at the foot of each page, right-aligned, in monospace.
- Light and dark themes share one structure; dark inverts paper and ink, and lightens the blue.

## Colors

A green-tinted paper-and-ink palette with a single saturated blue.

### Neutral (light)
- **Engineering Paper** (#e3ede0, `--paper`): page background under the grid.
- **Pasted Sheet** (#f1f6ee, `--sheet`): entries, figures, the lead sheet.
- **Grid Line** (#cddfc9, `--grid`) and **Fifth Line** (#b9d2b5, `--grid-2`): the background grid; `--grid-2` also draws row dividers in tables and the colophon.
- **Notebook Ink** (#15241b, `--ink`), **Ink 2** (#34493b), **Ink 3** (#4a6050): text, rules, borders; Ink 2 for secondary text, Ink 3 for the in-preparation chip and separators.
- **Spine Green-Black** (#17261d, `--spine`) with **On Spine** (#d3e4cd): spine, top band, edge tabs, menu.

### Primary
- **Ballpoint Blue** (#2038b8, `--blue`) with **On Blue** (#ffffff): result boxes, the current page (tab), open ledger entry name, result figures (`.res`), focus ring, text selection.

### Dark theme (`:root[data-theme="dark"]`)
Paper #0f1a14, sheet #15241b, grid #18281f, fifth line #223a2c, ink #e1eedb, ink-2 #b9cfb4, ink-3 #9bb397, spine #070d0a, on-spine #cfe1c9, blue #9db0ff, on-blue #0b1230.

### Named Rules
**The One Blue Rule.** Blue means a result, the current page, or focus, and nothing else. Buttons, links, headings, chips and decoration stay in ink.

**The Print Ink Rule.** In print every surface is white, ink is near-black, and blue becomes #1d33a8 so results still read.

## Typography

**Display:** Archivo (variable 600-900, self-hosted `fonts/archivo-latin.woff2`), fallback Segoe UI, system-ui. **Body:** Literata (400-600, latin and latin-ext woff2), fallback Georgia. **Label/Data:** Spline Sans Mono (400-600), fallback ui-monospace, Consolas. All `font-display: swap`; no third-party font requests. Schibsted Grotesk files in `fonts/` belong to the live site, not this page.

### Hierarchy
- **Display** (Archivo 800, clamp 2.75-4.75rem, line-height 1, -0.035em): the name, once.
- **Headline** (Archivo 800, clamp 2.25-3rem, line-height 3rem, -0.02em): section titles.
- **Title** (Archivo 700 at 1.5rem for h3; inside entries Literata 600 at 1.5rem/2.25rem): entry and paper titles. Project names Archivo 700 1.25rem.
- **Body** (Literata 400, 1rem/1.5rem; bio 1.0625rem; secondary 0.9375rem in Ink 2): prose.
- **Label** (Spline Sans Mono 500-600, 0.75-0.8125rem, uppercase with 0.12em tracking for field names, chips, tabs and sub-headings; sentence case for venue, DOI, dates): data, with tabular numerals.

Body measure is capped (about 32-38rem for notes, bio and lede).

## Layout

One grid cell `--g` = 1.5rem; all line-heights and most spacing are multiples (0.5, 1, 1.5, 2, 3 cells), with small 0.25-0.75rem nudges inside components. Page margins `--ml`/`--mr` are 1.5rem on small screens and 7.5rem / 9rem from 68.75rem (room for spine and tabs). `.page` blocks are max 76rem (80rem from 100rem), each opened by a 2px ink rule and closed by a folio. Root font size scales to 112.5% from 100rem and 125% from 125rem.

Title page: name, role, lead sheet, intro on one column; from 68.75rem a two-column grid ("name role / name intro / lead lead"). Other grids: focus 3 columns from 52rem, paper pair 2 columns from 50rem, publications 11rem label column from 50rem, ledger chip column from 44rem, dossier from 56rem, about from 60rem, colophon 1.4fr/1fr/1fr from 52rem.

**Responsive behaviour.** Under 68.75rem the spine is absent and a sticky top band (3.5rem: brand, page number, theme button, "Menu" toggle) takes over; the tabs become a dropdown menu fixed below the band, closed by default when JS runs and open as a plain list without JS. From 68.75rem the 4.5rem fixed spine (page number, theme toggle, icon links) and a column of 6rem right-edge tabs appear. Under 40rem, title-page field labels become visually hidden. Touch (`pointer: coarse`) enlarges text-link hit areas invisibly; controls are at least 2.75rem.

## Elevation & Depth

None. Flat by design. Depth comes from pasted sheets (a lighter fill with a 2px ink border) on paper, and from the spine's 3px right border (#000 in light, grid-2 in dark). No box-shadows exist in the file.

## Shapes

Square. The only radius is the 0.375rem on the left corners of wide-screen edge tabs. Borders are 2px ink (3px for the result box); dashed marks an input or accepted work, dotted marks in-preparation, solid marks everything else.

## Components

### Spine and phone band
Spine: fixed dark column with page number at top, theme button and icon links. Under 68.75rem it is replaced by the band. Page numbers use Spline Sans Mono, 0.08em tracking.

### Edge tabs
Uppercase mono labels (0.8125rem, 0.12em) on spine-green tabs. The current section is Ballpoint Blue with white text and sits 0.75rem further out. Hover (hover-capable devices only) slides a tab out 0.5rem over 0.2s. A CV tab is set apart by one grid unit.

### Title-page fields
Printed-form rows: a 5.5rem mono uppercase label beside the value, ruled with 2px ink above (status row: 1px above, 2px below).

### Lead entry sheet
Wide sheet on `--sheet` with a 2px ink border and 1.5-2 cells of padding, text left and a borderless schematic figure right.

### Status chips
Mono uppercase, 2px border, 1.25rem line. Published: filled ink. Accepted: dashed. In preparation: dotted, Ink 3. Review, role, active: outlined ink. Status is always spelled in words; colour never carries it.

### Schematic figures
Boxed nodes (paper fill, 2px ink border, Archivo 600 0.9375rem, mono sub-caption), dashed for inputs, joined by 2px ink wires and forks one grid unit tall. The output node has a 3px blue border and blue text. The figure's caption is mono with a 2px rule above. Container query below 21rem stacks nodes with their own wires.

### Publications list
Group rows ruled with 1px ink: an 11rem group label and a list of Literata 600 titles with mono venue and DOI lines. In-preparation titles are set smaller (1rem, weight 500).

### Project ledger
A list of native `<details>` rows between 2px and 1px ink rules. Summary: Archivo 700 name, description, optional chip, and a plus/minus drawn from two 2px bars (the vertical bar rotates 0.2s). Open name turns blue; while one is open the others are Ink 2 at weight 600. Opened content is a two-column dossier.

### Contents and colophon foot
Mono 0.8125rem block under a 2px rule: a numbered contents list (dotted-row dividers in `--grid-2`, links go to pages), colophon facts, and a back-to-top link.

## Motion

Almost still. The one authored moment: when a schematic figure scrolls into view, its result box is ink and then inks blue (border-color and color, 0.5s ease-out, 0.7s delay), once. Without JS, with `IntersectionObserver` missing, or with reduced motion, the figure ships already inked (`is-inked`) so the blue box is simply shown. Other motion: tab slide and ledger sign rotate at 0.2s ease-out, smooth scrolling. `prefers-reduced-motion: reduce` sets all transitions to none, and smooth scrolling applies only under `no-preference`.

## Print and forced colors

Print: A4 margin 14mm, all surfaces white and ink #111, blue #1d33a8 for result boxes, 10.5pt text. Spine, band, tabs, skip link and intro actions are removed; entries, figures, ledger rows, publications and log items avoid page breaks; headings keep with their content; projects begin a new page; external link addresses are printed after links; ledger signs are hidden.

Forced colors: wires and fork lines are repainted in `CanvasText`, the current tab gets a 3px `Highlight` outline, the result box border uses `Highlight`, tabs get 1px `CanvasText` borders, and the ledger sign is repainted in `CanvasText`.

## Do's and Don'ts

### Do:
- **Do** keep every line-height and block gap a multiple of the 1.5rem grid unit (`--g`).
- **Do** reserve Ballpoint Blue (#2038b8 light, #9db0ff dark) for results, the current page and focus.
- **Do** put the page number (folio, "Page 00N") at the foot of each page block, right-aligned, mono, 0.75rem uppercase.
- **Do** spell status in words on every chip and use border style (solid, dashed, dotted) as the secondary cue.
- **Do** build structure from 2px and 1px ink rules and 2px bordered sheets.
- **Do** self-host Archivo, Literata and Spline Sans Mono from `fonts/`, with reduced-motion and forced-colors fallbacks as shipped.
- **Do** keep 2.75rem minimum touch targets on controls.

### Don't:
- **Don't** use handwriting faces, faux-aged paper, coffee stains or tape textures; the notebook is printed and drawn, not scrawled.
- **Don't** place small uppercase kicker or eyebrow labels above headings. Headings stand alone; mono uppercase is for field names, chips, tabs and sub-headings that are themselves the label.
- **Don't** use blue for buttons, links, decoration or hover; links stay ink and underlined.
- **Don't** add shadows, gradients as fills, or rounded cards.
- **Don't** carry the live site's pink accent or Schibsted Grotesk into the notebook, or the notebook's green paper into the live site.
