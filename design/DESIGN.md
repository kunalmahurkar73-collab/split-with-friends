---
name: "Neon Ledger"
description: "High-contrast social fintech design system for Split with friends, pairing electric lime hero surfaces with royal violet actions on warm off-white paper."
---

## Overview

The HTML files in this folder are visual references only, like pictures of the design. Never copy their code into the app. Build with plain HTML, CSS, and JavaScript; no framework or installation is required. Amounts are whole rupees only, with no paise. Product scope follows `docs/PRD.md`; screen examples do not add features.

Neon Ledger is a mobile-first, high-energy social fintech design system built for **Split with friends**—an app for splitting group trip expenses among friends in India. It combines warm off-white paper surfaces with an electric lime hero accent and royal violet primary actions. Every screen prioritizes instant scannability of rupee (`₹`) totals, unmistakable who-owes-whom status, and large thumb-friendly tap targets (`48px` minimum).

Style: **High-Contrast / Modern** with tactile pill buttons, generous rounded cards, and crisp tabular numerals.

## Colors

The palette is light-mode first, anchored on warm off-white paper (`surface`) so electric lime (`secondary-container`) and royal violet (`primary-container` / `primary`) pop without visual fatigue. Semantic status tokens (`success` and `error`) are reserved strictly for money owed vs. money owing and error states.

- **Primary (`primary`, `primary-container`, `primary-soft`):** Royal violet used for primary CTAs ("Add expense", "Create trip", "Save"), active selections, and key interactive links.
- **Hero Accent (`secondary-container`, `on-secondary-container`):** Electric lime used exclusively for the Trip Home total-spent hero card and primary icon badges inside CTAs.
- **Surfaces (`surface`, `surface-container-lowest`, `surface-container-low`, `surface-container`):** Warm off-white canvas (`#FAF9F5`) with crisp pure-white cards (`#FFFFFF`) and warm stone nested containers (`#F4F4F0`).
- **Text & Outlines (`on-surface`, `on-surface-variant`, `outline`, `outline-variant`):** Deep charcoal ink for rupee amounts and headings, muted slate for metadata, and soft warm borders.
- **Balances & Status (`success`, `success-container`, `error`, `error-container`):** Emerald green for "is owed / gets back" (`+₹`) and warm coral-red for "owes" (`−₹`) and error states.

```yaml
colors:
  primary: "#5B1DF0"
  on-primary: "#FFFFFF"
  primary-container: "#6829F5"
  on-primary-container: "#FFFFFF"
  primary-soft: "#EFE9FE"
  on-primary-soft: "#370095"
  secondary: "#4F6600"
  on-secondary: "#FFFFFF"
  secondary-container: "#CEFF36"
  on-secondary-container: "#161F00"
  surface: "#FAF9F5"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F4F4F0"
  surface-container: "#EFEEEA"
  surface-container-high: "#E9E8E4"
  on-surface: "#1B1C1A"
  on-surface-variant: "#494456"
  outline: "#7A7488"
  outline-variant: "#DFDDD5"
  success: "#147A4B"
  on-success: "#FFFFFF"
  success-container: "#E6F7EE"
  on-success-container: "#0E5735"
  error: "#B02D1B"
  on-error: "#FFFFFF"
  error-container: "#FDECE9"
  on-error-container: "#7A1B0E"
```

## Typography

**Plus Jakarta Sans** drives headlines and large rupee (`₹`) totals with tight tracking and geometric clarity. **Instrument Sans** handles all UI labels, list rows, and form inputs for high legibility on mobile screens. **Spline Sans Mono** is available for trip codes or reference IDs. All currency amounts and dates must use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 44px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.8px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.4px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: -0.15px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column fluid layout (`max-w-md mx-auto`) built on a strict `4px` base unit (`8px` primary rhythm). Horizontal page margins are `20px` (`gutter-page`), vertical section gaps are `24px` (`gutter-lg`), and interactive rows maintain a `48px`–`60px` minimum height for effortless one-handed use.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-base: 16px
  gutter-page: 20px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
```

## Elevation & Depth

Hierarchy relies on **tonal layering** and **crisp 1px `outline-variant` borders** rather than heavy drop shadows. Primary cards sit cleanly on `surface-container-lowest` (`#FFFFFF`) over the warm `surface` (`#FAF9F5`) canvas. Sticky bottom action bars use a solid `surface` background with a top `1px` `outline-variant` divider.

## Shapes

Generous, friendly corner roundness defines the tactile feel: full pills (`full`) for all buttons, status badges, and friend chips; large rounded cards (`2xl`, `28px`) for hero summaries and grouped lists; and `xl` (`20px`) for standalone list tiles and form inputs.

```yaml
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate and springy without distracting motion. Button presses scale down subtly (`scale-[0.98]`), and hover/focus transitions complete within `120ms`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, plain-spoken, and practical—written like a helpful friend keeping the trip tab tidy.
- **Capitalisation:** Sentence case for all headings, buttons, and labels.
- **Currency & Numbers:** Always prefix Indian rupees with `₹` and use Indian comma grouping (`₹24,850`, `₹1,20,000`) with `tabular-nums`.
- **Action Labels:** Clear verb phrases (`Add expense`, `Create trip`, `Record payment`, `Try again`).

## Component Rules & Do's and Don'ts

- **Buttons:** Full pill (`rounded-full`), `min-h-[48px]` (primary sticky CTAs `h-14`). Primary buttons use `bg-primary text-on-primary` (or `bg-primary-container text-on-primary-container` with an inner `bg-secondary-container text-on-secondary-container` circular `+` badge for the main "Add expense" CTA). Secondary buttons use `bg-primary-soft text-on-primary-soft` or `bg-surface-container-lowest border border-outline-variant text-on-surface`.
- **Cards:** `rounded-2xl` (`28px`) with `p-5` padding. Hero summary cards use `bg-secondary-container text-on-secondary-container`; standard content cards use `bg-surface-container-lowest border border-outline-variant`.
- **List Rows:** `min-h-[60px]`, `rounded-xl` (`20px`) for standalone rows or `divide-y divide-outline-variant` inside a `rounded-2xl` card, `px-4 py-3.5`, `gap-3`.
- **Inputs:** `min-h-[52px]`, `rounded-xl` (`20px`), `bg-surface-container-lowest border border-outline-variant`, `px-4`, clear `label-lg` label above, and `focus:border-primary focus:ring-2 focus:ring-primary-soft`.
- **Do not** use arbitrary hex values, generic Tailwind colors, or drop-shadow-heavy glassmorphism.

## Screen references

### Your identity across screens

- Create trip: place a required “Your name” field above “Trip name”, using the same input style. Explain that no login is needed. Trim spaces and reject a blank name.
- Trip home: include the creator in the friend count and show a personal summary: “You owe ₹…”, “You get back ₹…”, or “You’re all square”. Provide “Change who is you”.
- Friends, expense payer, selected split friends, balances, and settlement names: append “(You)” to the selected person's actual name. Default new expense payer to that person; editing preserves the recorded payer.
- Existing trips: show “Which friend is you?” with a friend picker and an option to add a name. Never guess, duplicate a listed name, or change past expense participants.
- Errors: explain missing names and duplicate names beside the form. Block removing the current self until another identity is chosen.
- Identity is per trip in this browser; it is a label, not authentication. A future shared version must ask each visiting browser who they are.

- `create-trip.html` — create a trip.
- `trip-home.html` — trip overview and expenses.
- `add-expense.html` — expense entry.
- `settle-up.html` — balances and suggested payments.
- `empty.html` — a new trip with no expenses.
- `errors.html` — validation and error states.

These are design previews, not reusable app code. The export did not include separate component files.
