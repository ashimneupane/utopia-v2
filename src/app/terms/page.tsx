"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Container from "@/components/ui/Container";

const sections = [
  {
    id: "overview",
    title: "1. Overview",
    content: `These Terms & Conditions ("Terms") govern the booking and participation in trekking expeditions, tours, and related services provided by Himalayan Utopia ("we", "us", or "the Company"). By booking a trek or using our services, you ("the Client") agree to be bound by these Terms in full.`,
  },
  {
    id: "booking",
    title: "2. Booking & Payment",
    items: [
      "A non-refundable deposit of 25% of the total trip cost is required at the time of booking to secure your reservation.",
      "The remaining balance must be paid no later than 30 days prior to the departure date.",
      "All prices are quoted in USD. We reserve the right to adjust pricing due to significant currency fluctuations or changes in government-imposed fees.",
      "Bookings are confirmed only upon receipt of the deposit and a completed booking form.",
    ],
  },
  {
    id: "cancellation",
    title: "3. Cancellation & Refund Policy",
    items: [
      "More than 60 days before departure: Full refund minus the 25% non-refundable deposit.",
      "30-60 days before departure: 50% of the total trip cost is refundable.",
      "15-29 days before departure: 25% of the total trip cost is refundable.",
      "Less than 15 days before departure or no-show: No refund will be issued.",
      "Cancellations must be submitted in writing via email. The cancellation date is the date the email is received.",
      "We strongly recommend purchasing comprehensive travel insurance to cover cancellation, medical emergencies, and evacuation.",
    ],
  },
  {
    id: "itinerary",
    title: "4. Itinerary Changes",
    items: [
      "All itineraries are subject to change due to weather, trail conditions, government regulations, or other circumstances beyond our control.",
      "The lead guide reserves the right to modify routes, schedules, or accommodation in the interest of client safety.",
      "No refund will be issued for itinerary modifications made due to safety or force majeure circumstances.",
      "Alternative arrangements of comparable quality will be provided whenever possible.",
    ],
  },
  {
    id: "responsibility",
    title: "5. Client Responsibilities",
    items: [
      "Clients must ensure they are in adequate physical condition for the selected trek difficulty level.",
      "Valid travel insurance covering high-altitude trekking, emergency evacuation, and medical expenses is mandatory.",
      "Clients are responsible for obtaining the correct visa and ensuring their passport is valid for at least 6 months beyond the travel dates.",
      "Clients must follow the instructions of guides and trek leaders at all times during the expedition.",
      "Any pre-existing medical conditions must be disclosed at the time of booking.",
    ],
  },
  {
    id: "liability",
    title: "6. Limitation of Liability",
    items: [
      "Himalayan Utopia acts as an organiser and coordinator of trekking services. We are not liable for injury, illness, death, loss, or damage arising from circumstances beyond our reasonable control.",
      "We are not responsible for delays or disruptions caused by airlines, government actions, natural disasters, or other force majeure events.",
      "Our maximum liability shall not exceed the total amount paid for the booked trek.",
      "Clients participate in all activities at their own risk and acknowledge the inherent dangers associated with high-altitude trekking.",
    ],
  },
  {
    id: "insurance",
    title: "7. Travel Insurance",
    content:
      "Comprehensive travel insurance is mandatory for all participants. Your policy must cover: trip cancellation, high-altitude trekking (up to the maximum altitude of your chosen trek), emergency helicopter evacuation, medical expenses and repatriation. Proof of insurance may be requested prior to departure. Himalayan Utopia reserves the right to refuse participation to any client without adequate insurance coverage.",
  },
  {
    id: "health",
    title: "8. Health & Safety",
    items: [
      "Clients must complete and submit a health declaration form prior to departure.",
      "Our guides are trained in altitude sickness recognition and basic first aid. However, clients are responsible for monitoring their own health.",
      "We reserve the right to exclude any participant whose condition may endanger themselves or others on the trek.",
      "In case of emergency evacuation, the client bears all associated costs not covered by their travel insurance.",
    ],
  },
  {
    id: "privacy",
    title: "9. Privacy & Data",
    content:
      "Personal information collected during booking is used solely for trip coordination, communication, and legal compliance. We do not sell or share your data with third parties except as required for trip logistics (e.g., permit applications, hotel reservations). Photos and testimonials may be used for marketing purposes unless you explicitly opt out in writing.",
  },
  {
    id: "governing-law",
    title: "10. Governing Law",
    content:
      "These Terms are governed by and construed in accordance with the laws of Nepal. Any disputes arising from these Terms or related services shall be subject to the exclusive jurisdiction of the courts in Kathmandu, Nepal.",
  },
];

export default function TermsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(heroRef, { once: true, amount: 0.3 });

  return (
    <>
      {/* Hero */}
      <div
        ref={heroRef}
        className="relative bg-navy-950 pb-16 pt-36 text-center md:pb-20 md:pt-44"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/3 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/[0.04] blur-3xl" />
        </div>
        <Container>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-500 sm:text-xs"
          >
            Legal
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-semibold text-white sm:text-5xl md:text-6xl"
          >
            Terms & Conditions
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mx-auto mt-5 h-[2px] w-16 origin-center bg-gradient-to-r from-transparent via-gold-500 to-transparent"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/50 md:text-base"
          >
            Please read these terms carefully before booking your expedition
            with Himalayan Utopia.
          </motion.p>
        </Container>
      </div>

      {/* Content */}
      <section className="bg-cream-50 py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            <p className="text-sm text-navy-400">
              Last updated: March 1, 2026
            </p>

            {sections.map((section, idx) => (
              <SectionBlock key={section.id} section={section} index={idx} />
            ))}

            <div className="rounded-xl border border-gold-500/20 bg-gold-500/[0.05] px-6 py-5">
              <p className="text-sm leading-relaxed text-navy-600">
                By completing a booking with Himalayan Utopia, you acknowledge
                that you have read, understood, and agreed to these Terms &
                Conditions in their entirety. If you have any questions, please{" "}
                <a
                  href="/contact"
                  className="font-medium text-gold-500 underline underline-offset-2 hover:text-gold-400"
                >
                  contact us
                </a>{" "}
                before proceeding with your booking.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function SectionBlock({
  section,
  index,
}: {
  section: (typeof sections)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      id={section.id}
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.2) }}
      className="scroll-mt-28"
    >
      <h2 className="font-display text-xl font-semibold text-navy-900 md:text-2xl">
        {section.title}
      </h2>
      {section.content && (
        <p className="mt-3 text-sm leading-relaxed text-navy-600 md:text-base">
          {section.content}
        </p>
      )}
      {section.items && (
        <ul className="mt-3 space-y-2">
          {section.items.map((item, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm leading-relaxed text-navy-600 md:text-base"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}
