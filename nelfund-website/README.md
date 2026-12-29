# NELFUND — Responsive Animated Website

A fully responsive, zero-build web application for the **Nigerian Education Loan Fund (NELFUND)** built with semantic HTML5, modular CSS3 (custom properties, light/dark themes, 3D transforms), and vanilla ES6+ JavaScript.

> **Demo Notice:** Interactive portal tools (Application Wizard, Status Tracker, Support Ticket, Newsletter, and Nelfy Chatbot) are client-side UI simulations using `localStorage`. Real loan applications must always be submitted free of charge at **[nelf.gov.ng](https://nelf.gov.ng)**.

## Quick Start
Open `index.html` directly in any modern browser — no Node.js or build step required.

## Animation Systems Included
1. **Text Animations:** Masked word-by-word hero headline reveal, rotating kinetic phrase pill, shimmering gradient display text, animated tabular number counters, and live disbursement marquee ticker.
2. **Hover Animations:** Event-delegated spotlight cursor-tracking cards, magnetic buttons, diagonal sheen button sweeps, image zoom overlays, and smooth lift transitions.
3. **3D Animations:** Interactive 3D perspective hero Student Loan Pass card with cursor-tilt parallax, dynamic holographic glare, floating `translateZ` badges, click-to-flip back view, 3D tilt program cards, and a reactive 3D particle-mesh HTML5 canvas.
4. **Micro-Animations:** Button ripple bursts, pulsing status beacon, smooth animated switches (dark/light mode & upkeep toggle), scroll progress bar & circular scroll-to-top ring, shake validation, FAQ height/icon morph, typing dots, toast notifications, and confetti bursts.
5. **Scroll Fade-In Animations:** `IntersectionObserver` directional reveals (`up`, `left`, `right`, `scale`, `stagger-children`) and a scroll-drawn 5-step application journey timeline.

## Key Features
- Dismissible live disbursement ticker bar
- Sticky glass navigation with active section highlight, Dark/Light mode toggle, Text-Size accessibility (`A- / A / A+`), and mobile drawer
- Global Quick Search (`Ctrl+K` / `Cmd+K`)
- Interactive Disbursement Explorer (6 geopolitical zones, institution types, and 2024–2026 SVG growth chart)
- Live Loan & 10% PAYE Repayment Calculator with dynamic SVG donut chart and print summary
- 4-step Eligibility Checker quiz with confetti verdict
- 5-step Demo Application Wizard with drag-and-drop simulation and `localStorage` tracking ID generation
- Live Application Status Tracker with preloaded sample IDs (`NELF-2026-104829`, `NELF-2026-552104`, `NELF-2026-889312`)
- Scroll-drawn 5-step journey timeline & Employed vs. Self-Employed repayment lifecycle visualizer
- Searchable & filterable Participating Institutions Directory (24 featured campuses across 6 zones)
- Student Success Stories carousel featuring bespoke editorial campus photography
- Filterable News & Policy Circulars with Reader Modal
- Searchable categorized FAQ accordion
- Fraud prevention banner, Abuja HQ contact card, and support ticket demo form
- Floating **Nelfy** interactive assistant chatbot

## Project Structure
- `index.html` — Main semantic markup and modals
- `css/styles.css` — Design tokens, light/dark themes, and responsive layout
- `css/animations.css` — Dedicated animation keyframes and classes
- `js/data.js` — Structured NELFUND datasets
- `js/animations.js` — Canvas mesh, 3D tilt/flip, scroll observer, magnetic buttons, ripples, toasts, and confetti
- `js/app.js` — Interactive tools, charts, wizard, tracker, search, and chatbot
- `assets/images/` — Editorial campus photography
