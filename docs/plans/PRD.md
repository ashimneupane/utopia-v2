# Product Requirements Document (PRD)
## Himalayan Utopia - Nepal Trekking Booking Platform

**Product Manager:** Claude (AI PM)
**Date:** 2026-02-28
**Version:** 1.0

---

## 1. Vision & Problem Statement

Nepal attracts 200,000+ trekkers annually, yet most booking experiences are fragmented — WhatsApp messages, email chains, and clunky forms. Himalayan Utopia is a modern, end-to-end trekking booking platform that lets adventurers discover, compare, and book treks in Nepal with the confidence and ease of booking a hotel on a premium travel platform.

## 2. Target Users

| Persona | Description |
|---------|-------------|
| **Adventure Seeker** | 25-45, first-time Nepal trekker, needs guidance on difficulty & gear |
| **Experienced Trekker** | 30-55, has trekked before, wants detailed itineraries & altitude profiles |
| **Group Organizer** | Books for groups (friends/corporate), needs group pricing & coordination |

## 3. Core Features (MVP)

### 3.1 Trek Discovery & Browsing
- Hero landing page with stunning Himalayan imagery and search
- Trek catalog with filters: region, difficulty, duration, altitude, price
- Trek detail pages with: overview, day-by-day itinerary, altitude chart, photo gallery, included/excluded items, best seasons
- Interactive map showing trek routes

### 3.2 Trek Search & Filtering
- Search by trek name, region, or keyword
- Filter by: difficulty (easy/moderate/hard/extreme), duration (days), max altitude, price range, region (Everest, Annapurna, Langtang, Manaslu, etc.)
- Sort by: popularity, price, duration, difficulty

### 3.3 Booking System
- Select departure date from available dates calendar
- Choose group size (1-15 people)
- Traveler details form (name, nationality, passport, emergency contact)
- Add-ons: porter, extra guide, equipment rental, airport pickup
- Booking summary with price breakdown
- Booking confirmation with unique booking ID

### 3.4 User Accounts
- Sign up / Login (email-based)
- User dashboard: my bookings, saved treks (wishlist), profile
- Booking history with status tracking

### 3.5 Reviews & Ratings
- Star ratings (1-5) with written reviews on trek pages
- Photo reviews from past trekkers
- Average rating displayed on trek cards

### 3.6 Static/Info Pages
- About Us (company story, team, certifications)
- Contact page with form
- FAQ / Travel tips
- Responsible trekking / sustainability commitment

## 4. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| Performance | First Contentful Paint < 1.5s |
| Mobile | Fully responsive, mobile-first |
| Accessibility | WCAG 2.1 AA |
| SEO | Server-side rendering, meta tags |
| Security | Input sanitization, CSRF protection, secure auth |

## 5. Tech Stack Decision

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Next.js 14 (App Router) | SSR, API routes, fullstack |
| Styling | Tailwind CSS + Framer Motion | Modern, fast, animations |
| Database | SQLite + Prisma ORM | Simple local deployment |
| Auth | NextAuth.js | Standard auth solution |
| State | React Context + hooks | Lightweight, sufficient for MVP |
| Testing | Playwright (E2E) | Visual testing, user flows |

## 6. Data Model (Key Entities)

- **Trek**: id, name, slug, region, difficulty, duration, maxAltitude, price, description, shortDescription, highlights, bestSeasons, groupSizeMin, groupSizeMax, images, rating, reviewCount
- **Itinerary**: id, trekId, day, title, description, altitude, distance, accommodation
- **User**: id, name, email, passwordHash, nationality, phone
- **Booking**: id, trekId, userId, departureDate, groupSize, totalPrice, status, addOns, createdAt
- **Review**: id, trekId, userId, rating, comment, photos, createdAt
- **DepartureDate**: id, trekId, date, availableSpots, status

## 7. Success Metrics

- Users can browse, search, filter treks and complete a booking flow end-to-end
- All pages load under 2 seconds locally
- Responsive on mobile, tablet, desktop
- Clean, modern design that inspires confidence and adventure

## 8. Out of Scope (v1)

- Payment gateway integration (show summary only, no real payments)
- Email notifications
- Admin dashboard
- Multi-language support
- Real-time chat support
