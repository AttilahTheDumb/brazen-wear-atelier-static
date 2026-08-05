# Brazen Wear Atelier Design System

## 1. Atmosphere & Identity

A private London atelier expressed through editorial restraint, hard material edges and deliberate negative space. The signature is the tension between large Cormorant display typography and small engineering-style metadata, anchored by the BRZ maker mark and monochrome product imagery.

## 2. Color

| Role | Token | Value | Usage |
|---|---|---|---|
| Primary surface | `--void` | `#050505` | Page background |
| Secondary surface | `--iron` | `#151515` | Panels and image stages |
| Tonal surfaces | `--surface-1` to `--surface-6` | `#080808` to `#111111` | Editorial depth without shadows |
| Primary text | `--bone` | `#E8E3DA` | Headings, body, controls |
| Secondary text | `--hide` | `#8A8A84` | Metadata and supporting copy |
| Text hierarchy | `--ink-*` | translucent Bone | Approved secondary-text contrast levels |
| Rare accent | `--oxblood` | `#200E0E` | Restrained editorial emphasis |
| Structural signal | `--signal` | `#3A3A3A` | Rules and gated states |
| Default rule | `--line` | translucent Bone | Section dividers |
| Strong rule | `--line-strong` | translucent Bone | Inputs and active boundaries |

No pure white, invented gold, saturated accent, gradient or decorative status color.

## 3. Typography

| Role | Family | Scale | Usage |
|---|---|---|---|
| Display | Cormorant Garamond | fluid `clamp()` from 2.8rem to 10rem | Heroes and object titles |
| Body | Inter | 1rem default, 1.15rem lead | Navigation, body and controls |
| Technical | IBM Plex Mono | 0.75rem minimum | Codes, dimensions and states |

Display text may be tightly tracked. Body copy remains sentence case with readable line lengths. Metadata must retain sufficient contrast and never drop below 0.75rem.

## 4. Spacing & Layout

The base unit is 4px. Shared steps are exposed as `--space-1` through `--space-24`; shared metadata, target, navigation and focus geometry use `--font-meta`, `--target-min`, `--nav-*` and `--focus-*`. Component-specific proportions may use fluid `clamp()` values when they do not represent a reusable step. The content maximum is 1380px with a fluid gutter from 16px on mobile to 64px on wide screens. Primary layouts collapse to one readable column at 760px. The full navigation collapses at 1100px so tablet and compact-laptop widths never clip its routes.

## 5. Components

### Global navigation

- Structure: wordmark, primary routes, search and order/contact tools, menu toggle.
- States: current, hover, focus, expanded and collapsed.
- Accessibility: 44px minimum interactive targets, focus return on Escape, tool routes retained in the mobile menu.

### Object tile

- Structure: truthful image, disclosure, object code, title, material summary, price and destination.
- States: default, hover, focus and filtered-empty.
- Accessibility: meaningful image alternative, full-card link with visible focus, no hidden product status.

### Product gallery and option group

- Structure: main image, labelled thumbnails, price, finish or size radios, and order action.
- States: selected thumbnail, selected variant, keyboard focus and reduced motion.
- Accessibility: radio labels remain at least 44px high; selecting a finish updates image, price and enquiry context.

### Correspondence form

- Structure: labelled name, email, subject, message, consent and status region.
- States: empty, valid, browser-invalid and handed off to the visitor's mail client.
- Accessibility: explicit consent name, live status, preserved order context and visible focus.

### Object lookup

- Structure: labelled search input, result count and the shared object grid.
- States: empty query, filtered results and no results.
- Accessibility: live count, keyboard focus from Search links and no color-only state.

## 6. Motion & Interaction

Shared interaction timing is `--ease` at 220ms. Image hover uses transform and filter only. Menu, gallery, lookup and product options communicate actual state changes. Reduced-motion preference disables non-essential transitions and smooth scrolling.

## 7. Depth & Surface

Borders and tonal shifts only. Surfaces use Void and Iron separated by the declared rules. No box shadows, rounded cards, glass effects or decorative gradients.

## 8. Accessibility Constraints & Accepted Debt

Target WCAG 2.2 AA: 4.5:1 body contrast, 3:1 large text and controls, visible focus, complete keyboard reachability, 44px primary targets, reduced motion and semantic landmarks.

| Item | Location | Why accepted | Owner / Exit |
|---|---|---|---|
| Interim/generated imagery | Product and campaign media | No physical photography exists; disclosure is mandatory and the imagery cannot certify the object | Founder supplies approved physical photography |
| Static correspondence mail handoff | `contact.html` | The prototype has no approved backend; mail handoff is truthful while the Shopify theme uses its native contact form | Replace when ported to authenticated Shopify theme |
| Local performance evidence | Entire prototype | Python preview hosting does not represent production caching or CDN behavior | Re-audit the deployed Shopify preview and public URL |
