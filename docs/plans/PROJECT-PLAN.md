# Project Plan - Himalayan Utopia
## Sprint-Based Development Plan

**Project Manager:** Claude (AI PM)
**Date:** 2026-02-28
**Methodology:** Agile (3-Sprint Plan)

---

## Sprint Overview

| Sprint | Focus | Tasks |
|--------|-------|-------|
| Sprint 1 | Foundation & Core UI | Project setup, design system, layout, trek catalog, trek detail pages |
| Sprint 2 | Booking & User System | Auth, booking flow, user dashboard, reviews |
| Sprint 3 | Polish, QA & Deploy Readiness | Animations, responsive fixes, E2E tests, seed data, final QA |

---

## Sprint 1: Foundation & Core UI
**Goal:** Buildable app with stunning homepage, trek browsing, and detail pages

### Backend Tasks (Agent: Backend)
- [x] B1.1: Initialize Next.js 14 project with TypeScript, Tailwind, Prisma
- [ ] B1.2: Define Prisma schema (Trek, Itinerary, User, Booking, Review, DepartureDate)
- [ ] B1.3: Create seed script with 8-10 real Nepal treks with full data
- [ ] B1.4: API routes: GET /api/treks (list with filters), GET /api/treks/[slug] (detail)
- [ ] B1.5: API route: GET /api/treks/[slug]/itinerary

### Frontend Tasks (Agent: Frontend)
- [ ] F1.1: Design system — color palette, typography, component tokens in Tailwind config
- [ ] F1.2: Layout — Navbar (sticky, transparent-to-solid on scroll), Footer
- [ ] F1.3: Homepage — Hero section with parallax, search bar, featured treks grid, testimonials, CTA
- [ ] F1.4: Trek listing page — filter sidebar, trek cards with hover effects, sort controls
- [ ] F1.5: Trek detail page — hero image, tabs (overview/itinerary/reviews), altitude chart, booking sidebar

### Sprint 1 Definition of Done
- Homepage renders with hero, featured treks from API
- Trek listing with working filters
- Trek detail page with full itinerary
- All pages responsive

---

## Sprint 2: Booking & User System
**Goal:** Users can sign up, log in, book treks, and leave reviews

### Backend Tasks (Agent: Backend)
- [ ] B2.1: NextAuth.js setup with credentials provider (email/password)
- [ ] B2.2: API routes: POST /api/auth/register, session management
- [ ] B2.3: API routes: POST /api/bookings, GET /api/bookings (user's bookings)
- [ ] B2.4: API routes: POST /api/reviews, GET /api/reviews (by trek)
- [ ] B2.5: Departure dates API with availability tracking

### Frontend Tasks (Agent: Frontend)
- [ ] F2.1: Auth pages — Sign up, Login with form validation
- [ ] F2.2: Booking flow — date picker, group size, traveler form, add-ons, summary, confirmation
- [ ] F2.3: User dashboard — my bookings list, booking detail, saved treks
- [ ] F2.4: Review system — star rating component, review form, reviews list on trek page
- [ ] F2.5: About, Contact, FAQ pages

### Sprint 2 Definition of Done
- Full auth flow working
- Booking flow end-to-end (select → confirm)
- Reviews display on trek pages
- User dashboard shows bookings

---

## Sprint 3: Polish, QA & Deploy Readiness
**Goal:** Production-quality app with animations, tests, and zero critical bugs

### Tasks (Combined)
- [ ] P3.1: Framer Motion animations — page transitions, scroll reveals, hover effects
- [ ] P3.2: Responsive audit — test all breakpoints, fix layout issues
- [ ] P3.3: Loading states, error boundaries, empty states
- [ ] P3.4: SEO — meta tags, OpenGraph, structured data
- [ ] P3.5: Playwright E2E tests — homepage, trek browsing, booking flow, auth
- [ ] P3.6: Performance optimization — image optimization, lazy loading, code splitting
- [ ] P3.7: Final seed data polish — realistic images (Unsplash), complete descriptions
- [ ] P3.8: QA review — visual regression, cross-browser check via Playwright
- [ ] P3.9: Docker setup or simple deployment instructions

### Sprint 3 Definition of Done
- All E2E tests pass
- Lighthouse score > 90
- No visual bugs on mobile/tablet/desktop
- App starts with `npm run dev` and is fully functional
- Compelling, modern design throughout

---

## Team Assignment

| Agent | Role | Responsibilities |
|-------|------|-----------------|
| Backend Agent | Backend Developer | Prisma schema, API routes, auth, seed data |
| Frontend Agent | Frontend Developer / Designer | All UI components, pages, styling, animations |
| QA Agent | Quality Assurance | Playwright tests, visual review, bug reporting |
| Lead (Main) | Tech Lead / Integrator | Coordination, code review, integration, final QA |
