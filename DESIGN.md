---
name: Kaue King — Portfolio
description: A gameplay programmer's portfolio where every project is a system-by-system case study, each system shown as its clip beside its code.
colors:
  paper: "oklch(98.6% 0.004 80)"
  surface: "oklch(96.4% 0.005 80)"
  surface-2: "oklch(93.8% 0.006 78)"
  hairline: "oklch(89.5% 0.007 75)"
  hairline-strong: "oklch(81% 0.008 72)"
  ink: "oklch(21% 0.012 60)"
  ink-2: "oklch(40% 0.012 62)"
  ink-3: "oklch(49% 0.011 65)"
  signal-vermilion: "oklch(51% 0.17 38)"
  signal-vermilion-deep: "oklch(44% 0.15 38)"
  shipped-green: "oklch(55% 0.12 150)"
  error-red: "oklch(48% 0.17 28)"
  ink-hover: "oklch(30% 0.012 60)"
  paper-dim: "oklch(78% 0.008 80)"
  media-black: "#000"
  frame-outline: "oklch(0% 0 0 / 0.1)"
  syntax-keyword: "oklch(44% 0.14 268)"
  syntax-type: "oklch(45% 0.09 205)"
  syntax-function: "oklch(42% 0.1 300)"
  syntax-string: "oklch(46% 0.11 145)"
  syntax-number: "oklch(50% 0.13 55)"
  syntax-comment: "oklch(52% 0.01 70)"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.4rem + 3vw, 3.5rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.45
  code:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"liga\" 0, \"calt\" 0"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.surface}"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  nav-link-active:
    textColor: "{colors.ink}"
  code-block:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.lg}"
    padding: "16px"
  code-tab-selected:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "36px"
  text-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 13px"
    height: "44px"
  media-frame:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.md}"
---

# Design System: Kaue King — Portfolio

## Overview

**Creative North Star: "The Annotated Build"**

The site reads like a well-kept engineering notebook laid next to the game it describes: warm paper, dark tinted ink, hairline rules, and real media. Nothing on the page competes with the work. The home page is a dense, scannable index of every project from the first viewport, and each project page walks its systems one at a time, each one a clip or screenshot beside the code that drives it.

It is the standard developer-portfolio grammar played straight at a high craft level. Density is moderate: a recruiter can read role, engine, team and outcome off any project tile in a glance, and the depth (code, clips, what was learned) sits one click and one scroll away. Personality comes from precision, not decoration: tabular metadata in mono, a single vermilion accent that only ever means "you can act on this", and browser surfaces (selection, focus ring, caret, scrollbars) themed from the palette.

It replaces the previous near-black, neon-green, condensed-display look with full-screen hero and skill chips. None of that survives: no glow, no gradients, no glass, no chips.

**Key Characteristics:**
- Light, warm paper ground; ink tinted toward the same warm hue.
- One accent (signal vermilion) for links, focus and active state only.
- Grotesk for everything a person reads; mono only for code and for metadata labels.
- Hairline rules instead of boxes; media sits in thin-outlined frames.
- Every system is a pair: media or explanation on the left, code on the right.

## Colors

A warm, nearly achromatic paper-and-ink palette with one saturated signal color.

### Primary
- **Signal Vermilion** (signal-vermilion): link text, the active-nav underline, the selected code-tab underline, focus rings, the caret, and the text-selection wash (at 14% alpha). Never a fill for large areas or buttons.
- **Deep Vermilion** (signal-vermilion-deep): hover state for links and project titles.

### Tertiary
- **Shipped Green** (shipped-green): the filled status dot on projects that are publicly released, and the copy-button success check. Nothing else.
- **Error Red** (error-red): form field borders and messages in the invalid state.

### Neutral
- **Paper** (paper): page background, code-block header bars, button backgrounds.
- **Surface** (surface): code body, hover wash on nav links and outline buttons.
- **Surface 2** (surface-2): media-frame fill while images load, inline `code`, the selected code tab, the Interactive Novel placeholder cover.
- **Hairline** (hairline): every divider, section rule and code-block border.
- **Hairline Strong** (hairline-strong): input and outline-button borders, scrollbar thumbs.
- **Ink** (ink): headings and primary text; the solid button fill; the Bit Snake placeholder cover.
- **Ink 2** (ink-2): body copy, ledes, descriptions.
- **Ink 3** (ink-3): metadata labels, captions, years, line notes. Passes 4.5:1 on paper.
- **Ink Hover** (ink-hover): hover fill of the solid button.
- **Paper Dim** (paper-dim): secondary text on the one Ink-filled surface (the Bit Snake placeholder cover).
- **Media Black** (media-black): letterbox behind media that is itself black-backed (the White Maw logo, YouTube facades).
- **Frame Outline** (frame-outline): the inset 1px outline on every media frame; pure black at 10% so it never tints the image edge.

Syntax colors (syntax-keyword blue-violet, syntax-type teal, syntax-function plum, syntax-string green, syntax-number amber, syntax-comment warm gray) are scoped to code blocks and never appear in UI.

### Named Rules
**The One Signal Rule.** Vermilion marks what you can act on or where you are. If it isn't a link, a focus ring, or an active state, it isn't vermilion.

**The Shipped Dot Rule.** Green appears only as the "released" status dot. Never use it to decorate.

## Typography

**Display / Body Font:** Schibsted Grotesk (variable 400–900, self-hosted woff2, fallback `ui-sans-serif, system-ui`)
**Mono Font:** JetBrains Mono (variable 100–800, self-hosted woff2, fallback `ui-monospace, Cascadia Code, Consolas`)

**Character:** A crisp, slightly narrow newspaper grotesk for reading and UI, paired with the monospace game programmers already know from Rider. The grotesk carries the voice; the mono marks data.

### Hierarchy
- **Display** (650, clamp 2.25–3.5rem, 1.15, -0.03em): page and project titles (h1).
- **Headline** (650, 1.75rem, 1.15, -0.02em): section headings: Overview, My contributions, Systems, Screenshots.
- **Title** (650, 1.375rem for system names; 1.25rem for project tiles and pager): one level under a section.
- **Lede** (400, 1.25rem, 1.5): the one-paragraph intro on home and under each project title, in Ink 2.
- **Body** (400, 1.0625rem, 1.6): paragraphs, capped at 66ch.
- **UI** (500–550, 0.9375rem): nav, buttons, roles, contributions.
- **Code** (mono 400, 0.8125rem, 1.65, ligatures off): code blocks only.
- **Label** (mono 400, 0.75rem): fact-row labels, tile engine/team lists, status lines, years, code-tab names.

### Named Rules
**The Mono Means Data Rule.** Mono is for code, file names, dates, counts and labels. A sentence a person reads is never set in mono.

**The No Eyebrow Rule.** Headings carry their own weight. No kicker or label above a heading.

## Layout

One centered column, max 1200px, with fluid gutters (`clamp(20px, 4vw, 40px)`). Spacing runs on a 4px base (4, 8, 12, 16, 24, 32, 48, 64, 96); groups are tight (8–16px) and sections are separated generously (64px between project-page sections, 48px between systems).

- **Home:** compact site header (logo, name, role, location, nav), a one-paragraph intro, then the project index: a vertical list of all seven projects, one hairline-separated row each, in the same order as the resume. An About strip with the portrait closes the page.
- **Project page:** back link, title and lede, a TL;DR fact row (6 columns, 3 below 1024px, 2 below 640px), a 16:9 hero (YouTube facade or placeholder cover), Overview beside My contributions, then Systems: a two-column grid (text and media left, code right) that stacks below 960px. Media-only systems span full width with a 2-up clip grid. Screenshots run in a horizontal scroll-snap strip. A previous/next pager loops through all seven projects.
- **Breakpoints:** 640px (`40rem`), 896px (`56rem`), 960px (`60rem`), 1024px (`64rem`), plus 368px (`23rem`) where the nav wraps.

## Elevation & Depth

Flat by default. Depth comes from tonal steps (paper, surface, surface 2) and hairlines, not shadows. The only shadow is a soft, offset media lift on the project hero and the resume embed (`0 1px 2px` ink at 6% plus `0 8px 24px -12px` ink at 22%), and a slightly stronger one under the YouTube play pill so it reads over any thumbnail.

### Named Rules
**The Hairline Rule.** Structure is drawn with 1px rules in Hairline. If you reach for a box or a shadow to separate two things, use a rule and more space instead.

## Shapes

Gently rounded and consistent: 4px (sm) on small controls (nav links, code tabs, inline code, copy buttons, focus rings), 6px (md) on buttons, inputs and media frames, 10px (lg) on code blocks. The YouTube play control is the only pill (999px). Status dots are circles. Media frames carry a 1px black outline at 10% alpha, inset, so images sit cleanly on paper. The logo is shown at its native circular silhouette; the portrait keeps its rectangular crop.

## Components

### Buttons
- **Shape:** gently rounded (6px), 44px tall, 16px horizontal padding, 550 weight.
- **Solid:** Ink fill, Paper text. Used once per view at most (View resume, Download PDF, Open in email app).
- **Outline:** Paper fill, Hairline Strong border; hover moves to Surface and an Ink 3 border.
- **Press:** `scale(0.97)` over 140ms with a strong ease-out.

### Navigation
Text links in Ink 2 at UI size, 44px tall hit area. Hover adds a Surface wash. The current page (or "Work" on any project page) is Ink with a 2px vermilion underline. External links carry a small up-right arrow. On phones the five links sit in one row; below 368px they wrap.

### Project row
A fast-scanning list, one row per project: a small 16:10 cover, then title with the year in mono beside it, role, engine / language / team as a slash-separated mono list, and a one-line (ellipsis-truncated) description, with the status line and links at the row's end — a filled green dot for released work, a hollow dot otherwise, above a "Case study" link and, where a public repo exists, a second "Team repo" or "Code" link. The whole row is clickable via a stretched case-study link; the code link sits in its own stacking context above that overlay so both stay independently focusable and keyboard-reachable. Hover scales the cover by 2.5% over 700ms and turns the title Deep Vermilion. Keyboard focus outlines the whole row. Below 640px the cover sits beside the title and the status/links wrap to a full-width line under it.

### Placeholder cover
For projects without screenshots (Bit Snake, Interactive Novel): a typographic cover in the same frame, title set large, with a mono line above and a mono meta row below ("Screenshots coming soon"). Bit Snake is Ink with mono title; Interactive Novel is Surface 2 with grotesk title. Swap the `div.cover-type` for an `<img>` when screenshots arrive.

### Fact row (TL;DR)
A definition list under a hairline: mono Ink 3 labels, UI-size Ink values with an optional smaller Ink 2 second line. Links are vermilion with the external arrow.

### Code block (signature component)
- **Container:** Surface body, Hairline border, 10px radius.
- **Bar:** Paper, 44px. A single file shows its name in mono; several files become tabs (ARIA tablist, arrow keys, Home/End) with the selected tab on Surface 2 and a vermilion underline. Right side: language label and a copy button whose icon cross-fades to a green check (scale 0.25 → 1, blur 4px → 0, 200ms).
- **Body:** JetBrains Mono 13px / 1.65, ligatures off, scrolls horizontally, max 34rem tall. Blocks over 24 lines collapse to 26rem with a fade mask and a "Show all N lines" toggle (chevron flips).
- **Syntax:** highlighted at runtime by a small vanilla tokenizer; HTML stays plain escaped code.
- **Blueprints:** blueprintUE embeds live in the same component as a tab panel with a note and an "Open on blueprintUE" link.

### Media
Videos: `controls muted playsinline preload="metadata"`, a poster frame extracted from the clip, and the source attached only when the clip nears the viewport. YouTube: a click-to-load facade (thumbnail plus play pill) that swaps in a youtube-nocookie iframe; captions credit the channel.

### Inputs / Fields
Paper fill, Hairline Strong border, 6px radius, 44px min height. Hover darkens the border to Ink 3; focus turns it vermilion with a 3px vermilion wash ring. Invalid fields get an Error Red border and a message that names the fix.

## Do's and Don'ts

### Do:
- **Do** pair every system with its proof: a clip or screenshot on the left, code on the right; stack them below 960px.
- **Do** mark trimmed code with `// ...` and keep excerpts real.
- **Do** set file names, dates, counts and labels in JetBrains Mono at 12–13px, and keep sentences in Schibsted Grotesk.
- **Do** keep vermilion to links, focus and active state, and green to the released dot.
- **Do** respect `prefers-reduced-motion`: the one page-load reveal (home tiles, 55ms stagger, 640ms expo ease-out with a 4px blur) and all hover motion switch off.

### Don't:
- **Don't** bring back the old world: no near-black ground, neon green, condensed display face, full-screen hero, or skill chips.
- **Don't** use gradients, glass, glow, or colored halos; the only gradients allowed are mask fades on overflowing code.
- **Don't** put an eyebrow or kicker above a heading, or number sections.
- **Don't** wrap content in boxed cards; separate with hairlines and space.
- **Don't** autoplay video with sound or embed YouTube before the visitor presses play.
