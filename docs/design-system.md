# Top Rated Studio — Design System

**Status:** Extracted and presented for approval  
**Source:** `portfolios-main/` inside `zipFile.zip`  
**Reference direction:** the attached premium studio portfolio PDF  
**Scope:** portfolio and client-facing web artifacts only

## Product identity

This is the visual system for a top-rated web developer who designs and builds
premium websites and brand surfaces that make businesses easier to trust,
understand, and choose. The work should feel considered and outcome-aware, not
like a gallery of disconnected screens.

## Design principles

1. **Clarity earns premium.** Lead with the client problem and the change the
   work creates; let technical depth support the story.
2. **Editorial confidence.** Use large, short statements, quiet metadata, and
   deliberate whitespace. Avoid dense UI chrome and generic dashboard language.
3. **Dark, not empty.** Near-black/navy surfaces carry the experience; lime
   accents and pale text create hierarchy without turning every element into a
   highlight.
4. **Proof over promise.** Projects, experience, services, and process should
   show what changed, who it helped, or why the decision mattered.
5. **Motion with restraint.** Scroll-led flow is the signature. Supporting
   transitions should clarify hierarchy and affordance, never compete with it.

## Color tokens

The primary tokens are extracted from the source Tailwind configuration. The
surface and utility tokens extend that same palette for premium editorial
layouts and the PDF-inspired case-study treatment.

| Token | Value | Use |
| --- | --- | --- |
| `--color-ink` | `#030526` | page background, deepest surface |
| `--color-ink-soft` | `#07103c` | hero gradients, elevated dark areas |
| `--color-surface` | `#0d163f` | cards, panels, mobile drawer |
| `--color-surface-raised` | `#112240` | hover/focus surfaces, form controls |
| `--color-lime` | `#84cc16` | primary accent, active state, action |
| `--color-lime-soft` | `rgba(132, 204, 22, .12)` | accent tint, hover fill |
| `--color-text-primary` | `#ccd6f6` | headings, primary content |
| `--color-text-muted` | `#8892b0` | supporting copy, metadata |
| `--color-line` | `rgba(204, 214, 246, .14)` | dividers, borders |
| `--color-white` | `#ffffff` | high-contrast button text only |

**Contrast rule:** primary text must remain readable against `--color-ink` or
`--color-surface`. Lime is an accent, not a paragraph color.

## Typography

The source project uses **Inter** for title/heading roles and **Poppins** for
body/UI roles.

| Role | Family | Weight | Treatment |
| --- | --- | --- | --- |
| Display | Inter | 600–800 | tight tracking, short lines, responsive clamp |
| Section heading | Inter | 600–700 | editorial, usually 2–6 words |
| Body | Poppins | 400–500 | relaxed line-height, max 42–62 characters |
| UI/action | Poppins | 500–600 | compact labels, sentence case |
| Metadata | Poppins | 500 | uppercase, 10–12px, wide tracking |

Recommended CSS:

```css
font-family: "Poppins", sans-serif; /* body/UI */
font-family: "Inter", sans-serif;   /* headings/display */
letter-spacing: -0.04em;            /* display headings */
line-height: 1.55;                  /* body copy */
```

## Layout and spacing

Use the source container scale:

- `container`: `1440px` maximum for the full shell
- `contentContainer`: `1140px` for readable page content
- `containerSmall`: `1024px` for focused content
- `containerxs`: `900px` for narrow editorial blocks

Use a base 4px rhythm. Preferred spacing steps are `4, 8, 12, 16, 24, 32,
48, 64, 96, 128`. On mobile, reduce section padding before reducing text size.

Reference-inspired composition rules:

- Keep a consistent left alignment line for labels, headings, and body copy.
- Pair large section headings with a small metadata label such as
  `02 / Selected work`.
- Use alternating media-and-copy rows for case studies on wide screens; stack
  media before copy below `768px`.
- Use 1px dividers to create rhythm instead of adding more cards.

## Component vocabulary

### Navigation

- Sticky, translucent `--color-ink` background with backdrop blur.
- Wordmark is compact and text-led; lime is reserved for one mark or active
  state.
- Desktop: 4–5 anchor links plus one outlined primary action.
- Mobile: full-height drawer with the same anchors and social links.

### Buttons

**Primary:** lime fill, ink text, pill shape, arrow suffix.  
**Secondary:** transparent or surface fill, 1px line, pale text.  
**Tertiary:** text link with arrow, no container.

All buttons need visible focus, a minimum 44px hit area, and a hover state that
changes surface/position subtly—not only color.

### Eyebrow / pill label

Small metadata labels identify sections, roles, and case-study categories.
Prefer `10–12px`, uppercase, wide tracking, and a quiet border or lime text.
Labels should never carry essential meaning alone.

### Service / value card

Use a dark surface, a quiet border, a short benefit-led title, a 1–2 sentence
description, and up to 3 proof bullets. Keep cards equal in rhythm but allow
content to breathe.

### Case study row

Each project should answer:

1. What kind of business/problem was this?
2. What did the developer design or build?
3. What changed for the user or business?
4. Where can the work be viewed?

Media uses a restrained radius, subtle scale-on-hover, and a readable caption
or metric block beside it on wide screens.

### Process step

Four-step vocabulary: **Discover → Design → Build → Launch**. Each step gets
one outcome-focused sentence. Avoid describing process as a list of tools.

### Contact close

Use a clear invitation, one concise value statement, one primary action, and a
real email/contact route. If a form is added later, show explicit loading,
success, and error states.

## Motion and interaction

### Signature motion

The existing `ContainerScroll` / `ContainerInset` hero is the signature
liquid-flow interaction. Preserve its sticky viewport, scroll-linked scale,
inset, and radius transformation.

### Supporting motion

- Section reveals: opacity + 16–32px vertical movement, 400–700ms.
- Lists/cards: stagger 60–100ms between siblings.
- Hover media: scale to `1.02` maximum, 400ms ease-out.
- Buttons/links: 150–250ms color, border, and translate transitions.
- Avoid continuous decorative motion outside the hero.

### Accessibility

Respect `prefers-reduced-motion: reduce` by removing parallax, scale, and
stagger while keeping content visible. Never hide content behind an animation.
Video must not be required to understand the hero message.

## Responsive behavior

- `320–499px`: single-column flow, drawer navigation, full-width media.
- `500–767px`: larger type allowed, still stack case studies.
- `768–1023px`: two-column utility grids where readable; keep copy max-width.
- `1024px+`: editorial alternating rows, sticky navigation, wider hero stage.
- `1280px+`: use the full `1440px` shell without making body copy wider.

## Content voice

Write as a senior partner, not a list of technologies:

- Lead with outcomes: “clarify your offer”, “turn attention into action”,
  “make a complex product easier to choose”.
- Mention implementation depth after the value is clear.
- Prefer “designed and built” over “I can build”.
- Avoid jargon unless it proves a decision or result.
- Keep claims specific and truthful; never invent client metrics.

## Approval gate

This system is complete and must be approved before it is applied to
`components/`, `pages/`, or other live UI files.
