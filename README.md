# ☕ Nova Coffee — Landing Page

> A premium, fully responsive café landing page with bilingual (English / Arabic) support, RTL layout switching, and a rich warm coffee aesthetic — built with pure HTML5, CSS3, and Vanilla JavaScript.

---

## 📸 Project Preview

```
┌─────────────────────────────────────────────┐
│  ☕ Nova Coffee          Home About Menu  EN│
├─────────────────────────────────────────────┤
│                                             │
│   Premium Specialty Coffee                  │
│                                             │
│   The Best Hot &          ╭───────────╮     │
│   Cold Drinks in Town     │   ☕ img  │     │
│                           │  (circle) │     │
│   Crafted with passion,   ╰───────────╯     │
│   served with care.                         │
│                                             │
│  [ Explore Menu ]  [ 📲 WhatsApp Us ]       │
│                                             │
│  50+ Varieties  |  4.9★ Rating  |  5yr Exp │
└─────────────────────────────────────────────┘
```

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [File Descriptions](#file-descriptions)
- [Sections Breakdown](#sections-breakdown)
- [Design System](#design-system)
- [Language & RTL System](#language--rtl-system)
- [JavaScript Architecture](#javascript-architecture)
- [Responsive Breakpoints](#responsive-breakpoints)
- [Accessibility](#accessibility)
- [SEO](#seo)
- [Performance](#performance)
- [Dependencies](#dependencies)
- [How to Run](#how-to-run)
- [Customization Guide](#customization-guide)
- [Contact Info (Project)](#contact-info-project)
- [Credits](#credits)

---

## Overview

**Nova Coffee** is a specialty café landing page project built for a fictional coffee shop that serves premium hot and cold drinks. The goal was to create a production-ready, highly polished, and fully accessible marketing website that:

- Works across all screen sizes (mobile, tablet, desktop)
- Supports both **English (LTR)** and **Arabic (RTL)** languages seamlessly
- Communicates the brand's warmth, quality, and premium positioning
- Converts visitors into customers through clear CTAs linked to WhatsApp

**Project Details:**

| Field       | Value                     |
|-------------|---------------------------|
| Name        | Nova Coffee               |
| Type        | Single-Page Landing Page  |
| Languages   | HTML5, CSS3, JavaScript   |
| Frameworks  | None (pure vanilla)       |
| Fonts       | Google Fonts              |
| License     | MIT                       |

---

## Features

### Core Features

- **Fully Responsive** — mobile-first design adapts gracefully from 320px to 1440px+
- **Bilingual (EN / AR)** — complete translation system with per-element key mapping
- **RTL Layout Support** — direction flips, spacing, animations, and typography all adjust correctly for Arabic
- **Language Persistence** — selected language stored in `localStorage`, survives page refresh
- **Sticky Navbar** — transparent on top, blurred dark glass on scroll
- **Smooth Scrolling** — native + JavaScript offset correction for fixed navbar
- **Mobile Hamburger Menu** — animated ☰ → ✕ toggle with slide-down panel
- **Scroll Reveal Animations** — elements fade/slide in as they enter the viewport via `IntersectionObserver`
- **Drink Filter Tabs** — client-side filter: All / Hot ☕ / Cold 🧊
- **Contact Form Validation** — client-side required field + email format validation
- **WhatsApp Integration** — direct WhatsApp deep-link buttons throughout the page
- **Back-to-Top Button** — appears after 450px scroll, smooth scroll to top
- **Hero Parallax** — subtle orb movement on scroll (desktop only, reduced-motion safe)
- **Active Nav Highlight** — current section highlighted in the navbar using `IntersectionObserver`

### Design Features

- Warm coffee color palette with CSS custom properties
- Conic gradient ring animation around the hero image
- Floating badge with vertical float animation
- Overlapping image composition in the About section
- Dot-pattern CSS background on the Menu section
- Noise texture overlay on the Hero section
- Card hover lift effects with image zoom
- Pillar list items with inline-start border and hover slide

---

## Project Structure

```
nova-coffee/
│
├── index.html          ← Semantic HTML5 structure, all content, i18n keys
├── style.css           ← Complete stylesheet — variables, layout, animations, RTL, responsive
├── script.js           ← All interactive behaviour — 12 modular JS systems
└── README.md           ← This file
```

All three files are standalone — no build step, no bundler, no external JavaScript libraries.

---

## File Descriptions

### `index.html` (569 lines)

The single HTML document that structures the entire page.

**Key implementation details:**

- `<html lang="en" dir="ltr">` — both attributes are updated dynamically by JS when language switches
- Every translatable text node carries a `data-i18n="key"` attribute
- Every translatable placeholder carries a `data-i18n-placeholder="key"` attribute
- Google Fonts loaded via `<link>` with `preconnect` for performance
- All images carry meaningful `alt` text, `loading="lazy"` (except hero), and explicit `width`/`height`
- Sections use semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`, `<blockquote>`, `<cite>`, `<nav>`
- ARIA attributes: `role`, `aria-label`, `aria-expanded`, `aria-selected`, `aria-live`, `aria-required`, `aria-hidden`

### `style.css` (1,630 lines)

Organized into 15 clearly commented sections:

| # | Section | Purpose |
|---|---------|---------|
| 1 | CSS Variables & Reset | All design tokens + modern reset |
| 2 | Base / Typography | Font stacks, heading scale, link defaults |
| 3 | Utilities | `.container`, `.section`, eyebrow labels, `.sr-only` |
| 4 | Buttons | All button variants: primary, outline, WhatsApp, CTA |
| 5 | Navbar | Sticky bar, logo, nav links, lang button, hamburger |
| 6 | Hero Section | Full-viewport hero, orbs, noise, image ring, stats |
| 7 | About Section | Overlapping images, years badge, pillars |
| 8 | Menu / Drinks | Filter tabs, card grid, badges, price/order row |
| 9 | Testimonials | Dark strip, quote cards |
| 10 | Contact Section | Info column, contact items, form, validation states |
| 11 | Footer | 3-column layout, nav, contact links |
| 12 | Back to Top | Fixed pill button with visibility transition |
| 13 | Animations | `fadeInUp`, `slideDown`, `spinRing`, `floatBadge`, scroll reveal |
| 14 | RTL Overrides | `html[dir="rtl"]` corrections for layout-sensitive components |
| 15 | Responsive | Breakpoints at 1024px, 768px, 480px |

### `script.js` (583 lines)

Twelve self-contained systems, each following the same `init()` module pattern:

```
LangSystem       → Translation engine + RTL switching + localStorage
NavbarSystem     → Scroll-based sticky class toggle
MobileMenu       → Hamburger open/close + keyboard Escape support
ScrollReveal     → IntersectionObserver for .reveal elements
ActiveNav        → Highlights current section's nav link
MenuFilter       → Drink category tab filter (All / Hot / Cold)
ContactForm      → Validation + simulated submit + success message
BackToTop        → Show/hide + smooth scroll to top
SmoothScroll     → Anchor click handler with navbar offset correction
HeroParallax     → Subtle orb transform on scroll (desktop + no-reduce-motion)
```

All systems initialize inside a single `DOMContentLoaded` listener, in the correct order.

---

## Sections Breakdown

### 1. Navbar

- Transparent background on page load
- Switches to `rgba(26,10,0,0.92)` with `backdrop-filter: blur(12px)` after 40px scroll
- Logo: emoji icon + serif wordmark
- Desktop: horizontal nav links with underline hover animation
- Mobile (≤768px): nav links hidden, hamburger shown, slide-down panel
- Controls: 🌐 language toggle button + "Order Now" CTA + hamburger

### 2. Hero Section

- Full viewport height (`100svh`) with deep espresso gradient background
- Two decorative blur orbs (caramel + blue-tint) with subtle parallax
- SVG-based noise texture overlay at 4% opacity
- **Left column:** badge, h1 with `<em>` gold accent, subtitle, two CTA buttons, stats strip
- **Right column:** circular image with rotating conic-gradient ring border, floating "Freshly Brewed" badge with float animation
- Stats: 50+ varieties / 4.9★ rating / 5yr experience

### 3. About Section

- Light milk (`#fffaf5`) background
- **Left:** Two overlapping images in absolute positioning (main: 72% wide, accent: 52% wide), circular years badge overlaid at intersection
- **Right:** Eyebrow label, h2, lead paragraph, body copy, three feature pillar cards, CTA button
- Pillars: colored left border, emoji icon, hover translate + background shift

### 4. Featured Drinks Section

- Latte-tinted background with CSS dot pattern
- Filter tabs (All / Hot / Cold) as a pill group — active tab highlighted in caramel
- 6 drink cards in a responsive auto-fill grid:
  - **Hot:** Classic Espresso, Velvety Cappuccino, Matcha Latte
  - **Cold:** Iced Latte, Cold Brew, Fruit Iced Tea
- Each card: image with zoom-on-hover, category badge, optional tag (Popular/New), name, description, price, WhatsApp order button

### 5. Testimonials Strip

- Dark espresso background, large decorative quotation mark in background
- Three quote cards in a responsive grid
- Card lift on hover, italic text, gold author name

### 6. Contact Section

- Two-column layout: info + form
- Info column: eyebrow, h2, lead, four contact items (phone, email, location, hours), WhatsApp button
- Form: name, email, message — client-side validation with red border + shadow on error, success message on submit
- Phone number: `01023456789` with `dir="ltr"` so it renders correctly in RTL mode

### 7. Footer

- Three-column layout: brand tagline / quick links / contact details
- Bottom bar with copyright line
- All nav links work as smooth-scroll anchors

---

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-espresso` | `#1a0a00` | Deepest dark, hero/footer background |
| `--color-roast` | `#2d1600` | Headings, dark roast tone |
| `--color-mahogany` | `#5c2d0e` | Hover states, body headings |
| `--color-caramel` | `#c8762a` | Primary accent, buttons, badges |
| `--color-gold` | `#e8a93e` | Highlights, active nav, star, ring |
| `--color-cream` | `#fdf6ee` | Main page background |
| `--color-latte` | `#f5ebe0` | Section tints, pillar cards |
| `--color-milk` | `#fffaf5` | About section background |
| `--color-cold-blue` | `#3a7bd5` | Cold drink badge accent |
| `--color-border` | `#e8d5c4` | Input borders, dividers |

### Typography

| Role | Font | Weights |
|------|------|---------|
| Display / Headings (EN) | Cormorant Garamond | 400, 600, 700, Italic |
| Body (EN) | Nunito Sans | 300, 400, 600, 700 |
| All text (AR) | Cairo | 300, 400, 600, 700, 800 |

### Spacing Scale

```
--space-xs:  0.5rem   ( 8px)
--space-sm:  1.0rem   (16px)
--space-md:  1.5rem   (24px)
--space-lg:  2.5rem   (40px)
--space-xl:  4.0rem   (64px)
--space-2xl: 6.0rem   (96px)
```

### Shadow Scale

```
--shadow-sm:   0 2px 8px  rgba(90,45,14,0.10)
--shadow-md:   0 6px 24px rgba(90,45,14,0.14)
--shadow-lg:   0 16px 48px rgba(90,45,14,0.18)
--shadow-card: 0 4px 20px rgba(90,45,14,0.12)
```

---

## Language & RTL System

The translation system lives entirely in `script.js` under the `LangSystem` module.

### How It Works

1. On page load, the saved language is read from `localStorage` (defaults to `'en'`)
2. `LangSystem.apply(lang)` is called, which:
   - Sets `<html lang="...">` and `<html dir="ltr|rtl">`
   - Toggles `body.lang-ar` class (activates Arabic CSS overrides)
   - Iterates all `[data-i18n]` elements and sets `innerHTML` from the translation map
   - Iterates all `[data-i18n-placeholder]` elements and sets the `placeholder` attribute
   - Updates the toggle button label (`العربية` ↔ `English`)
   - Saves the choice to `localStorage`
3. Clicking the 🌐 button calls `LangSystem.toggle()`

### Translation Key Structure

```
nav.*          →  Navbar items
hero.*         →  Hero section
about.*        →  About section
menu.*         →  Menu section (tabs, cards, badges)
testimonials.* →  Testimonial quotes
contact.*      →  Contact section + form labels
footer.*       →  Footer content
```

### RTL CSS Strategy

- Logical CSS properties are used throughout (`margin-inline-start`, `padding-inline`, `inset-inline-start`, etc.)
- A dedicated **Section 14** in `style.css` contains `html[dir="rtl"]` overrides for components that need positional correction (float badge, image overlap, pillar border, reveal animation direction)
- Font switching is handled via `body.lang-ar` class targeting headings and UI elements

---

## JavaScript Architecture

All systems follow the **Revealing Module Pattern**:

```javascript
const SystemName = (() => {
  // private state & helpers

  function init() {
    // setup DOM listeners, observers, etc.
  }

  return { init };
})();

// Boot
document.addEventListener('DOMContentLoaded', () => {
  SystemName.init();
});
```

This keeps each concern isolated, avoids global variable pollution, and makes the code easy to extend or remove individual systems.

### System Initialization Order

```
1. LangSystem        ← must be first (sets lang/dir before paint)
2. NavbarSystem      ← scroll listener
3. MobileMenu        ← click + keyboard listeners
4. ScrollReveal      ← IntersectionObserver setup
5. ActiveNav         ← IntersectionObserver setup
6. MenuFilter        ← tab click listeners
7. ContactForm       ← form submit handler
8. BackToTop         ← scroll + click listeners
9. SmoothScroll      ← anchor click override
10. HeroParallax     ← scroll listener (desktop only)
```

---

## Responsive Breakpoints

| Breakpoint | Behavior Changes |
|------------|-----------------|
| **≤ 1024px** (Tablet) | Hero: single column, image on top. About: stacked. Contact: stacked. Footer: 2-col. |
| **≤ 768px** (Mobile) | Navbar: hamburger only. Hero: stacked, full-width buttons. Menu: auto-fill 260px cards. Footer: 1-col. |
| **≤ 480px** (Small) | Hero: 2rem title, stacked stats, hidden dividers. About: single image. Menu: 1-col. Float badge inline. |

The layout uses a mobile-first approach with `min-width` intent via logical `clamp()` for fluid typography and `min()` for container width — meaning it gracefully scales at any screen size, not just at the defined breakpoints.

---

## Accessibility

| Feature | Implementation |
|---------|---------------|
| Semantic HTML | `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`, `<nav>`, `<blockquote>`, `<cite>` |
| ARIA roles | `role="banner"`, `role="navigation"`, `role="list"`, `role="listitem"`, `role="tab"`, `role="tablist"`, `role="alert"`, `role="contentinfo"` |
| ARIA labels | `aria-label` on icon-only buttons, images, and landmark regions |
| ARIA state | `aria-expanded` on hamburger, `aria-selected` on tabs, `aria-required` on form fields |
| Live regions | `aria-live="polite"` on form success message |
| Focus styles | Custom `outline: 3px solid var(--color-gold)` on all interactive elements via `:focus-visible` |
| Screen reader text | `.sr-only` utility class for visually hidden but accessible text |
| Image alt text | All images have descriptive alt text; decorative elements use `aria-hidden="true"` |
| Keyboard navigation | All interactive elements reachable via Tab; Escape closes mobile menu |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` disables all animations globally |
| Color contrast | All text/background combinations tested for WCAG AA compliance |

---

## SEO

| Tag | Value |
|-----|-------|
| `<title>` | Nova Coffee — Premium Hot & Cold Drinks |
| `<meta name="description">` | Specialty coffee shop offering premium hot and cold drinks... |
| `<meta name="keywords">` | coffee shop, hot drinks, cold drinks, specialty coffee, café, Nova Coffee |
| `<meta name="author">` | Nova Coffee |
| Open Graph `og:title` | Nova Coffee — Premium Hot & Cold Drinks |
| Open Graph `og:description` | A coffee shop specialized in hot and cold drinks... |
| Open Graph `og:type` | website |
| Heading hierarchy | Single `<h1>` in hero, `<h2>` per section, `<h3>` for cards |
| Image alt text | All images carry descriptive, keyword-relevant alt text |
| Semantic structure | Logical document outline for crawler readability |

---

## Performance

| Technique | Detail |
|-----------|--------|
| No frameworks | Zero JavaScript or CSS framework overhead |
| Google Fonts | Loaded with `preconnect` + `display=swap` to prevent render blocking |
| Lazy loading | All images below the fold use `loading="lazy"` |
| Eager loading | Hero image uses `loading="eager"` for fastest LCP |
| Explicit dimensions | All `<img>` tags have `width` and `height` to prevent layout shift (CLS) |
| IntersectionObserver | Used for scroll effects — no scroll event listeners for reveal logic |
| CSS animations | Hardware-accelerated `transform` and `opacity` only — no layout-triggering properties |
| Passive listeners | All `scroll` event listeners use `{ passive: true }` |
| `clamp()` typography | Fluid type scale with no JavaScript resize handlers |
| No polyfills | Targets modern evergreen browsers |

---

## Dependencies

| Dependency | Version | Source | Purpose |
|------------|---------|--------|---------|
| Cormorant Garamond | — | Google Fonts | English display / heading font |
| Nunito Sans | — | Google Fonts | English body font |
| Cairo | — | Google Fonts | Arabic body + heading font |
| Unsplash | — | CDN URLs | Placeholder coffee imagery |

**No npm packages. No build tools. No runtime dependencies beyond Google Fonts.**

---

## How to Run

### Option 1 — Open Directly

Simply double-click `index.html` in your file manager. It opens in any modern browser.

### Option 2 — Local Dev Server (recommended)

Using VS Code with **Live Server** extension:

```bash
# Install Live Server extension in VS Code, then:
# Right-click index.html → Open with Live Server
```

Using Python:

```bash
cd nova-coffee
python -m http.server 5500
# Open: http://localhost:5500
```

Using Node.js:

```bash
cd nova-coffee
npx serve .
# Open the URL shown in terminal
```

### Option 3 — Deploy to Hosting

Drop all three files into any static hosting provider:

| Platform | Steps |
|----------|-------|
| **GitHub Pages** | Push to repo → Settings → Pages → Deploy from branch |
| **Netlify** | Drag & drop the `nova-coffee/` folder onto netlify.com/drop |
| **Vercel** | `vercel --cwd nova-coffee` |
| **Firebase Hosting** | `firebase init hosting` → set public dir → `firebase deploy` |

---

## Customization Guide

### Change the Phone Number

In `index.html`, search for `01023456789` and replace with your number. Also update all `wa.me/20XXXXXXXXXX` WhatsApp links.

### Change the Email

In `index.html`, search for `novacoffee@gmail.com` and replace.

### Change Colors

All colors are CSS variables in `style.css` under `:root`. Change them once, they update everywhere:

```css
:root {
  --color-caramel: #c8762a;   /* primary accent — change this */
  --color-gold:    #e8a93e;   /* highlights */
  --color-cream:   #fdf6ee;   /* page background */
}
```

### Add a New Drink Card

Copy any `<article class="drink-card">` block in `index.html`. Change:
- `data-category="hot"` or `data-category="cold"`
- `src` and `alt` on the image
- `data-i18n` keys for name and description
- Add matching keys in both `en` and `ar` objects inside `script.js`

### Add a New Translation Key

1. Add `data-i18n="my.key"` to the HTML element
2. Add `"my.key": "English text"` to the `en` object in `script.js`
3. Add `"my.key": "النص العربي"` to the `ar` object in `script.js`

### Change Fonts

1. Replace the Google Fonts `<link>` in `index.html`
2. Update `--font-display`, `--font-body`, and `--font-arabic` in `:root`

### Replace Images

All images use Unsplash CDN URLs. Replace any `src="https://images.unsplash.com/..."` with your own image URL or local path. Always update `alt` text to match.

---

## Contact Info (Project)

| Field | Value |
|-------|-------|
| Phone | 01023456789 |
| Email | novacoffee@gmail.com |
| WhatsApp | [wa.me/201023456789](https://wa.me/201023456789) |
| Location | Alexandria, Egypt |
| Hours | Daily: 7:00 AM – 11:00 PM |

---

## Credits

| Asset | Source | License |
|-------|--------|---------|
| Photography | [Unsplash](https://unsplash.com) | Unsplash License (free) |
| Cormorant Garamond | [Google Fonts](https://fonts.google.com/specimen/Cormorant+Garamond) | SIL Open Font License |
| Nunito Sans | [Google Fonts](https://fonts.google.com/specimen/Nunito+Sans) | SIL Open Font License |
| Cairo | [Google Fonts](https://fonts.google.com/specimen/Cairo) | SIL Open Font License |
| Code | Hand-written — no generators or AI boilerplate | MIT |

---

## License

```
MIT License

Copyright (c) 2025 Nova Coffee

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

<div align="center">

☕ **Nova Coffee** — *Brewing happiness, one cup at a time.*

`HTML5` · `CSS3` · `Vanilla JS` · `Responsive` · `Bilingual` · `RTL`

</div>
