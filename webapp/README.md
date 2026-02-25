# Pangea Global — Website

A modern, institutional-grade marketing website for Pangea Global Investment Fund (investpangea.com / pgi.fund).

## Design System

- **Theme**: Dark charcoal background with warm gold accents — institutional finance aesthetic
- **Fonts**: Cormorant Garamond (headings), DM Mono (body/labels), Instrument Serif (pull quotes)
- **Colors**: Gold primary (`--gold: 42 85% 58%`), charcoal background, warm muted tones

## Sections

1. **Navigation** — Fixed header with smooth scroll, mobile hamburger menu
2. **Hero** — Full-viewport with SVG Africa map, staggered load animations, value proposition
3. **The Problem** (`#thesis`) — Credit gap thesis, pull quote, stat cards
4. **Our Approach** (`#approach`) — Three pillars: Contractual Returns, Measurable Impact, Institutional Discipline
5. **Investment Strategy** (`#strategy`) — Four sectors: Consumer Lending, SME Finance, AgriFinance, Climate & Energy
6. **Impact & Return** — Thesis section: complexity premium, scarcity premium, DFI arbitrage
7. **Contact** (`#contact`) — react-hook-form with zod validation, success state
8. **Footer** — Legal disclaimer, nav links, contact emails

## Stack

- React + Vite (port 8000)
- TailwindCSS + shadcn/ui
- CSS transitions (no framer-motion — v12 types incompatible)
- react-hook-form + zod (contact form)
