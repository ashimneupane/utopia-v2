#!/usr/bin/env python3
"""
Generate PRD PDF: User Feedback Response  - Sprint 4 Roadmap
Himalayan Utopia Trekking Platform
"""

from fpdf import FPDF
from datetime import date

class PRDDocument(FPDF):
    def __init__(self):
        super().__init__()
        self.set_auto_page_break(auto=True, margin=25)

    def header(self):
        if self.page_no() > 1:
            self.set_font("Helvetica", "I", 8)
            self.set_text_color(120, 120, 120)
            self.cell(0, 8, "Himalayan Utopia  - PRD v2.0 | User Feedback Response", align="L")
            self.cell(0, 8, f"Page {self.page_no()}", align="R", new_x="LMARGIN", new_y="NEXT")
            self.set_draw_color(200, 164, 85)
            self.set_line_width(0.3)
            self.line(10, 16, 200, 16)
            self.ln(4)

    def footer(self):
        self.set_y(-15)
        self.set_font("Helvetica", "I", 7)
        self.set_text_color(150, 150, 150)
        self.cell(0, 10, "CONFIDENTIAL  - Himalayan Utopia Product Team", align="C")

    def cover_page(self):
        self.add_page()
        # Navy background block
        self.set_fill_color(15, 23, 42)
        self.rect(0, 0, 210, 297, "F")

        # Gold accent line
        self.set_draw_color(200, 164, 85)
        self.set_line_width(1.2)
        self.line(20, 80, 80, 80)

        # Title
        self.set_text_color(200, 164, 85)
        self.set_font("Helvetica", "B", 11)
        self.set_y(85)
        self.cell(0, 8, "HIMALAYAN UTOPIA", align="L", new_x="LMARGIN", new_y="NEXT")

        self.set_text_color(255, 255, 255)
        self.set_font("Helvetica", "B", 32)
        self.cell(0, 16, "Product Requirements", align="L", new_x="LMARGIN", new_y="NEXT")
        self.cell(0, 16, "Document v2.0", align="L", new_x="LMARGIN", new_y="NEXT")

        self.ln(6)
        self.set_font("Helvetica", "", 14)
        self.set_text_color(200, 164, 85)
        self.cell(0, 8, "User Feedback Response & Sprint 4 Roadmap", align="L", new_x="LMARGIN", new_y="NEXT")

        self.ln(20)
        self.set_text_color(148, 163, 184)
        self.set_font("Helvetica", "", 10)
        details = [
            ("Date", date.today().strftime("%B %d, %Y")),
            ("Version", "2.0"),
            ("Author", "Product Management Team"),
            ("Status", "Proposed  - Awaiting Approval"),
            ("Study", "10-Persona Comparative UX Audit"),
            ("Method", "Playwright Headed Browser + Agent Reviews"),
        ]
        for label, value in details:
            self.set_text_color(100, 116, 139)
            self.set_font("Helvetica", "", 9)
            self.cell(35, 7, label.upper(), new_x="END")
            self.set_text_color(226, 232, 240)
            self.set_font("Helvetica", "", 10)
            self.cell(0, 7, value, new_x="LMARGIN", new_y="NEXT")

    def section_title(self, num, title):
        self.ln(6)
        self.set_draw_color(200, 164, 85)
        self.set_line_width(0.8)
        self.line(10, self.get_y(), 55, self.get_y())
        self.ln(3)
        self.set_text_color(15, 23, 42)
        self.set_font("Helvetica", "B", 16)
        self.cell(0, 10, f"{num}. {title}", new_x="LMARGIN", new_y="NEXT")
        self.ln(2)

    def sub_title(self, title):
        self.ln(3)
        self.set_text_color(15, 23, 42)
        self.set_font("Helvetica", "B", 12)
        self.cell(0, 8, title, new_x="LMARGIN", new_y="NEXT")
        self.ln(1)

    def body_text(self, text):
        self.set_text_color(51, 65, 85)
        self.set_font("Helvetica", "", 10)
        self.multi_cell(0, 5.5, text)
        self.ln(1)

    def bullet(self, text, indent=15):
        self.set_text_color(51, 65, 85)
        self.set_font("Helvetica", "", 10)
        self.set_x(self.l_margin)
        self.multi_cell(0, 5.5, f"    >  {text}")

    def priority_badge(self, priority):
        colors = {
            "P0": (220, 38, 38),
            "P1": (234, 88, 12),
            "P2": (22, 163, 74),
        }
        r, g, b = colors.get(priority, (100, 100, 100))
        self.set_fill_color(r, g, b)
        self.set_text_color(255, 255, 255)
        self.set_font("Helvetica", "B", 8)
        w = self.get_string_width(priority) + 6
        self.cell(w, 5, priority, fill=True, align="C", new_x="END")
        self.set_text_color(51, 65, 85)
        self.set_font("Helvetica", "", 10)
        self.cell(3, 5, "", new_x="END")

    def table_header(self, cols):
        self.set_fill_color(15, 23, 42)
        self.set_text_color(200, 164, 85)
        self.set_font("Helvetica", "B", 9)
        for label, w in cols:
            self.cell(w, 8, label, border=0, fill=True, align="C", new_x="END")
        self.ln()

    def table_row(self, cols, widths, fill=False):
        if fill:
            self.set_fill_color(248, 250, 252)
        self.set_text_color(51, 65, 85)
        self.set_font("Helvetica", "", 9)
        max_h = 6
        for text, w in zip(cols, widths):
            self.cell(w, max_h, text, border=0, fill=fill, align="C" if w < 30 else "L", new_x="END")
        self.ln()

    def gold_callout(self, text):
        self.ln(2)
        self.set_fill_color(254, 253, 251)
        self.set_draw_color(200, 164, 85)
        self.set_line_width(0.4)
        y = self.get_y()
        self.rect(12, y, 186, 14, "D")
        self.set_fill_color(200, 164, 85)
        self.rect(12, y, 3, 14, "F")
        self.set_xy(20, y + 2)
        self.set_text_color(15, 23, 42)
        self.set_font("Helvetica", "B", 10)
        self.multi_cell(175, 5, text)
        self.set_y(y + 16)


def build_prd():
    pdf = PRDDocument()

    # ── COVER ──
    pdf.cover_page()

    # ── TABLE OF CONTENTS ──
    pdf.add_page()
    pdf.section_title("", "Table of Contents")
    toc = [
        "1. Executive Summary",
        "2. Research Methodology",
        "3. Key Findings  - Scorecard",
        "4. User Feedback Analysis",
        "5. Feature Requirements (P0  - Critical)",
        "6. Feature Requirements (P1  - High)",
        "7. Feature Requirements (P2  - Medium)",
        "8. Updated User Stories",
        "9. Sprint 4 Implementation Plan",
        "10. Success Metrics",
        "11. Risks & Mitigations",
        "Appendix: Individual Persona Reviews",
    ]
    for item in toc:
        pdf.set_text_color(51, 65, 85)
        pdf.set_font("Helvetica", "", 11)
        pdf.cell(0, 7, item, new_x="LMARGIN", new_y="NEXT")

    # ── 1. EXECUTIVE SUMMARY ──
    pdf.add_page()
    pdf.section_title("1", "Executive Summary")
    pdf.body_text(
        "On February 28, 2026, we conducted a comparative UX study using 10 diverse user personas "
        "(ages 25-60) who visited both our Himalayan Utopia platform and the competitor site "
        "(himalayanutopia.com) via Playwright in a headed browser. Each persona browsed the full site  - "
        "homepage, trek listings, trek detail, booking flow, about, contact, and FAQ pages  - "
        "and provided detailed first-impression reviews."
    )
    pdf.ln(2)
    pdf.gold_callout(
        "RESULT: Our site scored 7.25/10 avg vs competitor's 4.05/10.  "
        "10 out of 10 personas chose our site to book through."
    )
    pdf.ln(2)
    pdf.body_text(
        "While this is a strong competitive position, all 10 reviewers identified specific gaps "
        "preventing them from booking immediately. This PRD addresses those gaps with prioritized "
        "feature requirements for Sprint 4, designed to push our conversion from 'I'd probably book' "
        "to 'I'm booking RIGHT NOW.'"
    )
    pdf.body_text(
        "The three highest-impact themes emerging from feedback are: (1) Pricing transparency and "
        "inclusion/exclusion breakdowns (requested by 4/10 users), (2) Safety and medical preparedness "
        "detail (3/10 users), and (3) Social proof authenticity with real testimonials and media (3/10 users)."
    )

    # ── 2. RESEARCH METHODOLOGY ──
    pdf.section_title("2", "Research Methodology")
    pdf.sub_title("Study Design")
    pdf.body_text(
        "Playwright automated browser (headed/non-headless mode) visited all pages on both sites. "
        "For each page, we extracted: visible text content, fonts used, color palettes, animation counts, "
        "image load status, navigation structure, form counts, section counts, scroll depth, heading hierarchy, "
        "and all interactive elements. This raw data was provided to 10 independent AI persona agents."
    )
    pdf.sub_title("Persona Demographics")

    cols = [("Name", 30), ("Age", 15), ("Role", 45), ("Location", 35), ("Key Lens", 65)]
    pdf.table_header(cols)
    widths = [30, 15, 45, 35, 65]
    personas = [
        ("Jake", "27", "Software Developer", "San Francisco", "Tech-savvy, design standards"),
        ("Margaret", "58", "Retired Teacher", "London", "Clarity, trust, ease of use"),
        ("Raj", "34", "Startup Founder", "Mumbai", "Brand quality, value for money"),
        ("Emma", "31", "ER Nurse", "Sydney", "Safety, emergency protocols"),
        ("Hans", "45", "Mech. Engineer", "Munich", "Technical data, precision"),
        ("Yuki", "29", "Photographer", "Tokyo", "Visual aesthetics, imagery"),
        ("Carlos", "40", "Marketing Dir.", "Mexico City", "Family suitability, clarity"),
        ("Sarah", "52", "GP / Doctor", "Bristol", "Medical safety, altitude risk"),
        ("Mike", "35", "Marine Veteran", "Colorado", "No-BS honesty, trust proof"),
        ("Priya", "26", "Grad Student", "Delhi", "Budget, sustainability"),
    ]
    for i, row in enumerate(personas):
        pdf.table_row(row, widths, fill=(i % 2 == 0))

    # ── 3. KEY FINDINGS ──
    pdf.add_page()
    pdf.section_title("3", "Key Findings  - Scorecard")

    cols2 = [("Persona", 35), ("Age", 15), ("Our Site", 25), ("Competitor", 25), ("Would Book", 35), ("Gap to 10", 25)]
    pdf.table_header(cols2)
    w2 = [35, 15, 25, 25, 35, 25]
    scores = [
        ("Jake", "27", "7.5", "4.0", "Ours", "2.5"),
        ("Margaret", "58", "8.0", "4.0", "Ours", "2.0"),
        ("Raj", "34", "7.5", "4.0", "Ours", "2.5"),
        ("Emma", "31", "8.0", "5.5", "Ours", "2.0"),
        ("Hans", "45", "6.5", "3.5", "Ours", "3.5"),
        ("Yuki", "29", "7.5", "4.5", "Ours", "2.5"),
        ("Carlos", "40", "8.5", "4.0", "Ours", "1.5"),
        ("Sarah", "52", "6.0", "4.0", "Ours", "4.0"),
        ("Mike", "35", "6.0", "3.0", "Ours", "4.0"),
        ("Priya", "26", "7.0", "4.0", "Ours", "3.0"),
    ]
    for i, row in enumerate(scores):
        pdf.table_row(row, w2, fill=(i % 2 == 0))

    pdf.ln(3)
    pdf.set_font("Helvetica", "B", 11)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, "Average:  Our Site 7.25 / 10   |   Competitor 4.05 / 10   |   Booking Preference: 10/10 Ours", new_x="LMARGIN", new_y="NEXT")

    # ── 4. USER FEEDBACK ANALYSIS ──
    pdf.add_page()
    pdf.section_title("4", "User Feedback Analysis")

    pdf.sub_title("4.1 What We Do Well (Protect & Maintain)")
    strengths = [
        "Editorial design & typography (Playfair Display + DM Sans)  - universally praised",
        "Trust signals: named team with bios, real certifications (NMA, TAAN, NTB), physical address",
        "Multi-step booking flow with interactive calendar and live price calculation",
        "Clean trek filtering by region, difficulty, duration, and price",
        "Consistent difficulty ratings that match actual trek demands",
        "Sustainability messaging integrated into brand identity, not bolted on",
        "Guest booking without requiring account creation",
    ]
    for s in strengths:
        pdf.bullet(s)

    pdf.sub_title("4.2 Critical Gaps Identified (Must Fix)")
    gaps = [
        "No 'What's Included / Not Included' breakdown on trek pages (4/10 users blocked by this)",
        "Broken images on EBC detail page  - mentioned by 6/10 reviewers as eroding trust",
        "Generic testimonials without photos, dates, or verifiable details (2/10 flagged as suspicious)",
        "No safety/emergency protocol information on trek pages (3/10  - nurses and doctors blocked)",
        "Insufficient day-by-day itinerary depth in overview tab (3/10 data-oriented users)",
        "No video content for the most cinematic landscapes on earth (1/10 photographer)",
        "No family suitability guidance per trek (1/10 parent blocked by this)",
    ]
    for g in gaps:
        pdf.bullet(g)

    pdf.sub_title("4.3 One Feature That Would Seal the Deal (per persona)")
    requests = [
        "Jake: Live availability counters with urgency ('only 2 seats left')",
        "Margaret: Printable 'What's Included' list with meal/accommodation/porter details",
        "Raj: Day-by-day lodge names, meal specifics, and contingency plans",
        "Emma: Dedicated safety & emergency protocol page with hospital coordination",
        "Hans: Technical spec sheets  - daily km, elevation gain/loss, trail surface types",
        "Yuki: One beautifully produced short film of the trek experience",
        "Carlos: Family suitability guide with minimum age and parent-teen testimonials",
        "Sarah: Trek-specific medical info  - AMS risk windows, nearest facilities, guide certs",
        "Mike: Real testimonials with full names, photos, and trek dates",
        "Priya: Transparent cost breakdown  - what's covered vs. out-of-pocket extras",
    ]
    for r in requests:
        pdf.bullet(r)

    # ── 5. P0 FEATURES ──
    pdf.add_page()
    pdf.section_title("5", 'Feature Requirements  - P0 (Critical)')
    pdf.body_text("These features were requested by 3+ users and directly block booking conversion.")

    # Feature 5.1
    pdf.ln(2)
    pdf.priority_badge("P0")
    pdf.set_font("Helvetica", "B", 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 7, '  5.1  "What\'s Included / Not Included" Section', new_x="LMARGIN", new_y="NEXT")
    pdf.body_text("Requested by: Margaret, Raj, Priya, Hans (4/10 users)")
    pdf.body_text(
        "Add a clearly structured two-column section on every trek detail page showing exactly what "
        "the listed price covers and what costs extra. Include: accommodation type, meals (which ones), "
        "guide and porter services, park permits, TIMS card, airport transfers, internal flights, "
        "gear rental, travel insurance, visa fees, tips, and personal expenses."
    )
    pdf.sub_title("Acceptance Criteria")
    criteria = [
        "Two-column layout: 'Included' (green checkmarks) and 'Not Included' (grey x marks)",
        "Appears on every trek detail page between highlights and departure dates",
        "Content is trek-specific (e.g., internal flights included for EBC but not Poon Hill)",
        "Mobile-responsive  - stacks to single column on small screens",
        "Printable format available (clean print CSS or PDF download)",
    ]
    for c in criteria:
        pdf.bullet(c)

    # Feature 5.2
    pdf.ln(4)
    pdf.priority_badge("P0")
    pdf.set_font("Helvetica", "B", 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 7, "  5.2  Fix All Broken Images", new_x="LMARGIN", new_y="NEXT")
    pdf.body_text("Flagged by: 6/10 users  - the single most mentioned issue")
    pdf.body_text(
        "Audit every image URL across all trek detail pages, seed data, and static pages. "
        "Replace any broken Unsplash URLs with verified working alternatives. Add automated "
        "image URL health checks to the CI pipeline to prevent regression."
    )
    pdf.sub_title("Acceptance Criteria")
    for c in [
        "Zero broken images across all pages verified by Playwright visual audit",
        "All Unsplash URLs tested with HTTP HEAD request before deployment",
        "Fallback placeholder image shown if any image fails to load at runtime",
    ]:
        pdf.bullet(c)

    # Feature 5.3
    pdf.ln(4)
    pdf.priority_badge("P0")
    pdf.set_font("Helvetica", "B", 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 7, "  5.3  Safety & Emergency Information", new_x="LMARGIN", new_y="NEXT")
    pdf.body_text("Requested by: Emma, Sarah, Hans (3/10 users  - both medical professionals)")
    pdf.body_text(
        "Add a dedicated 'Safety & Preparedness' section on each trek detail page covering: "
        "altitude sickness risk profile by day, nearest medical facilities with distances, "
        "guide first-aid certification levels, evacuation procedures and helicopter rescue partners, "
        "required/recommended travel insurance, and a pre-trek medical checklist."
    )
    pdf.sub_title("Acceptance Criteria")
    for c in [
        "Each trek page has a collapsible 'Safety' panel with trek-specific medical info",
        "Altitude risk windows highlighted for treks above 3,500m",
        "Emergency contact numbers listed (CIWEC clinic, Nepal rescue services)",
        "Guide certification details shown (Wilderness First Responder, etc.)",
        "Link to recommended travel insurance providers",
    ]:
        pdf.bullet(c)

    # ── 6. P1 FEATURES ──
    pdf.add_page()
    pdf.section_title("6", "Feature Requirements  - P1 (High)")
    pdf.body_text("These features were requested by 2+ users and significantly improve trust and conversion.")

    # 6.1
    pdf.ln(2)
    pdf.priority_badge("P1")
    pdf.set_font("Helvetica", "B", 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 7, "  6.1  Authentic Testimonials with Photos & Dates", new_x="LMARGIN", new_y="NEXT")
    pdf.body_text("Requested by: Mike, Jake (2/10  - trust-oriented users)")
    pdf.body_text(
        "Replace generic testimonials with verified reviews including: trekker's photo, full name, "
        "trek completed, date of completion, and a 2-3 sentence quote. Add a 'Verified Trekker' badge. "
        "Consider integrating with Google Reviews or TripAdvisor for external validation."
    )
    pdf.sub_title("Acceptance Criteria")
    for c in [
        "Each testimonial includes: photo, name, trek name, completion date, 'Verified' badge",
        "Minimum 6 testimonials on homepage, 3 per popular trek page",
        "Reviews feel specific and personal, not generic marketing copy",
    ]:
        pdf.bullet(c)

    # 6.2
    pdf.ln(4)
    pdf.priority_badge("P1")
    pdf.set_font("Helvetica", "B", 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 7, "  6.2  Enhanced Day-by-Day Itinerary", new_x="LMARGIN", new_y="NEXT")
    pdf.body_text("Requested by: Hans, Raj, Sarah (3/10 users)")
    pdf.body_text(
        "Expand the itinerary tab on trek detail pages to include: altitude for each day, "
        "daily distance in km, elevation gain/loss, trail surface description, accommodation name/type, "
        "meals provided, and key landmarks. The animated map component already provides GPS waypoints  - "
        "integrate this data into the itinerary timeline."
    )
    pdf.sub_title("Acceptance Criteria")
    for c in [
        "Each day shows: altitude, distance, elevation +/-, accommodation type, meals",
        "Altitude profile chart visible at a glance (already built in map component)",
        "Acclimatization days explicitly labelled with a distinct visual marker",
        "Clicking a day in the itinerary highlights it on the animated map",
    ]:
        pdf.bullet(c)

    # 6.3
    pdf.ln(4)
    pdf.priority_badge("P1")
    pdf.set_font("Helvetica", "B", 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 7, "  6.3  Live Availability & Urgency Indicators", new_x="LMARGIN", new_y="NEXT")
    pdf.body_text("Requested by: Jake (explicitly), implied by 3 others")
    pdf.body_text(
        "Show real-time spot availability on departure date cards: 'Only 3 spots left' with "
        "color-coded urgency (green > 5, amber 2-5, red 1-2). Already have availableSpots in "
        "the DepartureDate model  - surface it prominently in the UI."
    )

    # ── 7. P2 FEATURES ──
    pdf.add_page()
    pdf.section_title("7", "Feature Requirements  - P2 (Medium)")
    pdf.body_text("Nice-to-haves that would delight specific user segments.")

    features_p2 = [
        ("7.1  Trek Video Content", "Yuki",
         "Add one 30-60 second cinematic video per featured trek. Embed as autoplay-muted hero "
         "background or in a dedicated 'Experience' section. Use YouTube/Vimeo embeds for performance."),
        ("7.2  Family Suitability Guide", "Carlos",
         "Add a 'Family Info' panel on Easy/Moderate treks showing: recommended minimum age, "
         "physical requirements for younger trekkers, and family testimonials."),
        ("7.3  Permits & Visa Information Page", "Competitor strength",
         "Create a /permits page covering TIMS cards, national park fees, restricted area permits, "
         "visa requirements, and porter welfare regulations. The competitor's strongest content piece."),
        ("7.4  Cost Breakdown Calculator", "Priya, Margaret",
         "Interactive calculator on booking page showing base price + optional add-ons + estimated "
         "out-of-pocket costs (tips, gear rental, visa) for total trip budget planning."),
    ]
    for title, who, desc in features_p2:
        pdf.ln(2)
        pdf.priority_badge("P2")
        pdf.set_font("Helvetica", "B", 11)
        pdf.set_text_color(15, 23, 42)
        pdf.cell(0, 7, f"  {title}", new_x="LMARGIN", new_y="NEXT")
        pdf.set_font("Helvetica", "I", 9)
        pdf.set_text_color(100, 116, 139)
        pdf.cell(0, 5, f"Requested by: {who}", new_x="LMARGIN", new_y="NEXT")
        pdf.body_text(desc)

    # ── 8. USER STORIES ──
    pdf.add_page()
    pdf.section_title("8", "Updated User Stories")

    stories = [
        ("US-401", "As a first-time trekker, I want to see exactly what's included in the trek price so I can budget accurately and book with confidence."),
        ("US-402", "As a medical professional, I want trek-specific altitude risk information and emergency protocols so I can assess whether this trip is safe for me."),
        ("US-403", "As a skeptical buyer, I want to see real testimonials with photos and dates so I can trust this company is legitimate."),
        ("US-404", "As a data-oriented planner, I want day-by-day altitude, distance, and elevation gain so I can prepare physically for the trek."),
        ("US-405", "As a parent, I want to know the minimum age and family suitability of each trek so I can choose a safe adventure for my teenager."),
        ("US-406", "As a budget traveler, I want a transparent cost breakdown showing covered vs. extra expenses so I know the real total cost."),
        ("US-407", "As a visual person, I want to see video footage of the trek so I can feel what the experience is actually like."),
        ("US-408", "As an eager booker, I want to see how many spots are left on each departure so I feel urgency to commit."),
    ]
    for sid, story in stories:
        pdf.set_font("Helvetica", "B", 10)
        pdf.set_text_color(200, 164, 85)
        pdf.cell(18, 6, sid, new_x="END")
        pdf.set_text_color(51, 65, 85)
        pdf.set_font("Helvetica", "", 10)
        pdf.multi_cell(0, 6, story)
        pdf.ln(1)

    # ── 9. SPRINT 4 PLAN ──
    pdf.add_page()
    pdf.section_title("9", "Sprint 4 Implementation Plan")
    pdf.body_text("Estimated duration: 1 week. Focus: conversion-critical features only.")

    pdf.sub_title("Week 1: Days 1-2 (P0  - Blockers)")
    tasks_w1 = [
        "Fix all broken images across the site (audit + replace + add fallbacks)",
        "Build 'Included / Not Included' component and add to all 10 trek detail pages",
        "Add inclusion data to seed.ts for all treks (trek-specific, not generic)",
    ]
    for t in tasks_w1:
        pdf.bullet(t)

    pdf.sub_title("Week 1: Days 3-4 (P0 + P1)")
    tasks_w2 = [
        "Create Safety & Preparedness collapsible panel for trek detail pages",
        "Add altitude risk, emergency contacts, medical facility data per trek",
        "Upgrade testimonials with photos, dates, and 'Verified Trekker' badges",
        "Surface availableSpots as urgency indicators on departure date cards",
    ]
    for t in tasks_w2:
        pdf.bullet(t)

    pdf.sub_title("Week 1: Day 5 (P1  - Polish)")
    tasks_w3 = [
        "Enhance itinerary tab with altitude/distance/elevation per day",
        "Link itinerary days to animated map waypoints (click-to-highlight)",
        "Full Playwright regression test + 10-persona re-evaluation",
    ]
    for t in tasks_w3:
        pdf.bullet(t)

    pdf.sub_title("Week 2 (P2  - Stretch)")
    tasks_w4 = [
        "Create /permits information page",
        "Add family suitability panels to Easy/Moderate treks",
        "Embed video content for featured treks",
        "Build interactive cost breakdown calculator on booking page",
    ]
    for t in tasks_w4:
        pdf.bullet(t)

    # ── 10. SUCCESS METRICS ──
    pdf.section_title("10", "Success Metrics")

    metrics = [
        ("Persona re-evaluation score", "7.25 avg", "> 8.5 avg"),
        ("Broken images found by Playwright", "2+", "0"),
        ("Users blocked by missing inclusions info", "4/10", "0/10"),
        ("Users blocked by missing safety info", "3/10", "0/10"),
        ("Users questioning testimonial authenticity", "2/10", "0/10"),
        ("Booking flow completion (from trek detail)", "N/A", "> 60% click-through"),
    ]
    cols3 = [("Metric", 75), ("Current", 40), ("Target (Post-Sprint 4)", 55)]
    pdf.table_header(cols3)
    w3 = [75, 40, 55]
    for i, (metric, current, target) in enumerate(metrics):
        pdf.table_row((metric, current, target), w3, fill=(i % 2 == 0))

    # ── 11. RISKS ──
    pdf.ln(6)
    pdf.section_title("11", "Risks & Mitigations")
    risks = [
        ("Content accuracy", "Safety/medical info must be reviewed by a medical professional before publishing. Incorrect altitude sickness guidance could create liability."),
        ("Inclusion data maintenance", "As trek packages evolve, included/excluded items may change. Build as editable CMS content, not hardcoded."),
        ("Testimonial sourcing", "Real testimonials require real trekkers. Use stock photos with 'Sample review' labels initially, then replace with genuine reviews post-launch."),
        ("Scope creep", "P2 features (video, permits page, calculator) should not delay P0/P1 items. Strict priority enforcement required."),
    ]
    for title, desc in risks:
        pdf.set_font("Helvetica", "B", 10)
        pdf.set_text_color(15, 23, 42)
        pdf.cell(0, 6, title, new_x="LMARGIN", new_y="NEXT")
        pdf.body_text(desc)

    # ── APPENDIX ──
    pdf.add_page()
    pdf.section_title("", "Appendix: Persona One-Feature Requests")
    pdf.body_text("Each persona was asked: 'What ONE feature would make you book RIGHT NOW?'")
    pdf.ln(2)

    appendix_data = [
        ("Jake, 27", "Live availability counters with urgency ('only 2 seats left')  - FOMO would push him over the edge."),
        ("Margaret, 58", "Clear printable 'What's Included' list  - meals, accommodation grades, porter ratios, park fees, all in one place."),
        ("Raj, 34", "Day-by-day lodge names, meal specifics, and contingency plans  - proof every scenario has been thought through."),
        ("Emma, 31", "Dedicated safety & emergency protocol page  - evacuation procedures, hospital coordination, guide medical training."),
        ("Hans, 45", "Technical spec sheet per trek  - daily km, elevation gain/loss per stage, trail surface types, gear weight recs."),
        ("Yuki, 29", "One beautifully produced short film  - real trail footage, dawn light over the Himalayas. 'I'd book the same evening.'"),
        ("Carlos, 40", "Family suitability guide  - minimum age, what a 16-year-old experiences physically, parent-teen testimonials."),
        ("Sarah, 52", "Trek-specific medical info  - AMS risk windows by day, nearest medical facilities, guide first-aid certification levels."),
        ("Mike, 35", "Real testimonials with full names, photos, and dates  - 'everything else checks out, that's the one thing making me wonder.'"),
        ("Priya, 26", "Transparent cost breakdown  - what's covered vs. out-of-pocket (transport, tips, gear rental, visa fees)."),
    ]
    for name, request in appendix_data:
        pdf.set_font("Helvetica", "B", 10)
        pdf.set_text_color(200, 164, 85)
        pdf.cell(30, 6, name, new_x="END")
        pdf.set_text_color(51, 65, 85)
        pdf.set_font("Helvetica", "", 9)
        pdf.multi_cell(0, 5.5, request)
        pdf.ln(2)

    # Save
    output_path = "/home/ashim/projects/himalayanutopia/docs/PRD-v2-User-Feedback-Response.pdf"
    pdf.output(output_path)
    print(f"PDF generated: {output_path}")
    return output_path

if __name__ == "__main__":
    build_prd()
