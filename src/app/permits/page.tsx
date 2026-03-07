"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mountain,
  Shield,
  FileText,
  DollarSign,
  Compass,
  Heart,
  Phone,
  Handshake,
  Plane,
  Backpack,
  ChevronDown,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ExternalLink,
  Download,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/ui/Container";

/* ------------------------------------------------------------------ */
/*  Section data                                                       */
/* ------------------------------------------------------------------ */

interface Section {
  id: string;
  name: string;
  icon: React.ReactNode;
}

const SECTIONS: Section[] = [
  { id: "why", name: "Why Permits Matter", icon: <Shield size={18} /> },
  { id: "tims", name: "TIMS Card", icon: <FileText size={18} /> },
  { id: "pricing", name: "Permit Pricing", icon: <DollarSign size={18} /> },
  { id: "regulations", name: "Regulations & Safety", icon: <Compass size={18} /> },
  { id: "visa", name: "Visa Requirements", icon: <Plane size={18} /> },
  { id: "equipment", name: "Equipment Guide", icon: <Backpack size={18} /> },
  { id: "health", name: "Health & Altitude", icon: <Heart size={18} /> },
  { id: "emergency", name: "Emergency Contacts", icon: <Phone size={18} /> },
  { id: "responsible", name: "Responsible Tourism", icon: <Handshake size={18} /> },
];

/* ------------------------------------------------------------------ */
/*  Expandable panel                                                   */
/* ------------------------------------------------------------------ */

function Expandable({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-2xl border border-white/5 bg-navy-900">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
      >
        <span className="font-semibold text-white">{title}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-gold-500 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/5 px-5 py-5 text-sm leading-relaxed text-navy-300">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Info card                                                          */
/* ------------------------------------------------------------------ */

function InfoCard({
  icon,
  title,
  description,
  accent = "gold",
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  accent?: "gold" | "emerald" | "red";
}) {
  const colors = {
    gold: "border-gold-500/30 bg-gold-500/10 text-gold-500",
    emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    red: "border-red-500/30 bg-red-500/10 text-red-400",
  };
  return (
    <div className="rounded-2xl border border-white/5 bg-navy-900 p-6">
      <div
        className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border ${colors[accent]}`}
      >
        {icon}
      </div>
      <h4 className="mb-2 font-semibold text-white">{title}</h4>
      <p className="text-sm leading-relaxed text-navy-300">{description}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Alert box                                                          */
/* ------------------------------------------------------------------ */

function AlertBox({
  type = "warning",
  children,
}: {
  type?: "warning" | "info" | "danger";
  children: React.ReactNode;
}) {
  const styles = {
    warning: "border-amber-500/30 bg-amber-500/5 text-amber-300",
    info: "border-gold-500/30 bg-gold-500/5 text-gold-400",
    danger: "border-red-500/30 bg-red-500/5 text-red-300",
  };
  const icons = {
    warning: <AlertTriangle size={18} className="shrink-0 text-amber-400" />,
    info: <Shield size={18} className="shrink-0 text-gold-500" />,
    danger: <XCircle size={18} className="shrink-0 text-red-400" />,
  };
  return (
    <div className={`mt-4 flex items-start gap-3 rounded-xl border p-4 ${styles[type]}`}>
      {icons[type]}
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Pricing card                                                       */
/* ------------------------------------------------------------------ */

function PricingCard({
  title,
  price,
  description,
  items,
}: {
  title: string;
  price: string;
  description: string;
  items?: string[];
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-navy-900 p-6 transition-all duration-300 hover:border-gold-500/30">
      <div className="absolute top-0 right-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-gold-500/5 transition-transform duration-500 group-hover:scale-150" />
      <h4 className="relative mb-1 font-semibold text-white">{title}</h4>
      <p className="relative mb-4 text-sm text-navy-400">{description}</p>
      <p className="relative mb-4 font-display text-2xl font-bold text-gold-500">
        {price}
      </p>
      {items && (
        <ul className="relative space-y-2">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-navy-300">
              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-500" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main page                                                          */
/* ------------------------------------------------------------------ */

export default function PermitsPage() {
  const [activeSection, setActiveSection] = useState("why");

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-navy-950">
      {/* ── Hero ── */}
      <section className="relative flex h-[45vh] min-h-[360px] items-end overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=60')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 to-navy-950" />
        <Container className="relative z-10 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
              <FileText size={16} />
              Legal & Safety Guide
            </span>
            <h1 className="font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Permits & Regulations
            </h1>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
            <p className="mx-auto mt-5 max-w-2xl text-lg text-navy-300">
              Complete legal, safety, and responsible trekking guidelines for
              Nepal. Everything you need to know before your Himalayan adventure.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* ── Content ── */}
      <Container className="py-16">
        <div className="flex flex-col gap-10 lg:flex-row">
          {/* Sidebar navigation */}
          <div className="shrink-0 lg:w-64">
            <div className="sticky top-28 space-y-1.5">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-navy-500">
                Guide Navigation
              </p>
              {SECTIONS.map((s) => {
                const active = activeSection === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => scrollToSection(s.id)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                      active
                        ? "border border-gold-500/30 bg-navy-800 text-gold-500 shadow-md"
                        : "border border-transparent text-navy-400 hover:bg-navy-800/50 hover:text-navy-200"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                        active
                          ? "bg-gold-500/10 text-gold-500"
                          : "bg-navy-800 text-navy-500"
                      }`}
                    >
                      {s.icon}
                    </span>
                    {s.name}
                    {active && (
                      <div className="ml-auto h-2 w-2 rounded-full bg-gold-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main content */}
          <div className="min-w-0 flex-1 space-y-16">
            {/* ── WHY PERMITS MATTER ── */}
            <section id="why">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Why Trekking Permits Are Mandatory
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />
                <p className="mt-5 text-navy-300 leading-relaxed">
                  Trekking permits in Nepal play a crucial role in environmental
                  protection, trekker safety, rescue coordination, disaster
                  management, and community development. Carrying valid permits
                  is a legal requirement for trekking in most regions of Nepal.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <InfoCard
                    icon={<Mountain size={22} />}
                    title="Environmental Conservation"
                    description="Funds trail maintenance, wildlife monitoring, waste management, and national park operations."
                    accent="emerald"
                  />
                  <InfoCard
                    icon={<Shield size={22} />}
                    title="Trekker Safety & Tracking"
                    description="Helps authorities locate trekkers during accidents, avalanches, landslides, or medical emergencies."
                  />
                  <InfoCard
                    icon={<Heart size={22} />}
                    title="Community Development"
                    description="Funds local schools, suspension bridges, health posts, drinking water systems, and trail infrastructure."
                    accent="emerald"
                  />
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <InfoCard
                    icon={<AlertTriangle size={22} />}
                    title="Disaster Management"
                    description="Supports coordination and evacuation during earthquakes, floods, storms, and natural hazards."
                    accent="red"
                  />
                  <InfoCard
                    icon={<Compass size={22} />}
                    title="Border & Cultural Protection"
                    description="Controls access to restricted or culturally sensitive regions near international borders."
                  />
                </div>

                <AlertBox type="danger">
                  <strong>Important Legal Requirement:</strong> Trekkers must
                  carry original permits at all times. Digital copies or
                  photographs are NOT accepted at checkpoints.
                </AlertBox>
              </motion.div>
            </section>

            {/* ── TIMS CARD ── */}
            <section id="tims">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  TIMS Card
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />
                <p className="mt-5 text-navy-300 leading-relaxed">
                  Trekkers must obtain a TIMS (Trekkers Information Management
                  System) card for most trekking routes in Nepal. This card
                  helps authorities track trekkers and improves safety and rescue
                  coordination.
                </p>
                <p className="mt-3 text-navy-300 leading-relaxed">
                  TIMS is mandatory for most trekkers and can be obtained from
                  the Nepal Tourism Board or authorized trekking agencies before
                  starting the trek. Cards are issued at NTB offices in
                  Kathmandu and Pokhara.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <a
                    href="https://www.welcomenepal.com/tims"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-navy-900 p-5 transition-all hover:border-gold-500/30"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/10 text-gold-500">
                      <FileText size={22} />
                    </div>
                    <div>
                      <p className="font-semibold text-white group-hover:text-gold-400 transition-colors">
                        TIMS Information Page
                      </p>
                      <p className="text-sm text-navy-400">
                        Official Nepal Tourism Board TIMS details & guidelines
                      </p>
                    </div>
                    <ExternalLink
                      size={16}
                      className="ml-auto shrink-0 text-navy-500 transition-colors group-hover:text-gold-500"
                    />
                  </a>
                  <a
                    href="https://www.immigration.gov.np"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-navy-900 p-5 transition-all hover:border-gold-500/30"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/10 text-gold-500">
                      <DollarSign size={22} />
                    </div>
                    <div>
                      <p className="font-semibold text-white group-hover:text-gold-400 transition-colors">
                        Permit & Fee Overview
                      </p>
                      <p className="text-sm text-navy-400">
                        Government permit fees and documentation overview
                      </p>
                    </div>
                    <ExternalLink
                      size={16}
                      className="ml-auto shrink-0 text-navy-500 transition-colors group-hover:text-gold-500"
                    />
                  </a>
                </div>
              </motion.div>
            </section>

            {/* ── PERMIT PRICING ── */}
            <section id="pricing">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Permit Pricing
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />

                <div className="mt-8 grid gap-5 sm:grid-cols-3">
                  <PricingCard
                    title="TIMS Card"
                    price="NPR 1,000 - 2,000"
                    description="Required for most trekking routes"
                    items={[
                      "Individual trekkers: NPR 2,000",
                      "Group trekkers via agency: NPR 1,000",
                      "Issued in Kathmandu & Pokhara",
                    ]}
                  />
                  <PricingCard
                    title="National Parks"
                    price="$30 - $35 USD"
                    description="Everest, Langtang, Makalu, etc."
                    items={[
                      "Sagarmatha (Everest): $35",
                      "Langtang National Park: $30",
                      "Annapurna Conservation Area: $30",
                      "Makalu Barun National Park: $30",
                    ]}
                  />
                  <PricingCard
                    title="Restricted Areas"
                    price="$70 - $500 USD"
                    description="Upper Mustang, Manaslu, Dolpo, etc."
                    items={[
                      "Manaslu: $70 (Sep-Nov), $50 (Dec-Aug)",
                      "Upper Mustang: $500 (10 days)",
                      "Upper Dolpo: $500 (10 days)",
                      "Lower Dolpo: $20 per week",
                    ]}
                  />
                </div>

                <AlertBox type="info">
                  Permit prices are set by the Government of Nepal and may
                  change. We handle all permit procurement for our trekkers as
                  part of the booking process.
                </AlertBox>
              </motion.div>
            </section>

            {/* ── REGULATIONS & SAFETY ── */}
            <section id="regulations">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Regulations & Safety
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />
                <p className="mt-5 text-navy-300 leading-relaxed">
                  Nepal enforces Leave No Trace rules. Trekkers must carry out
                  waste, stay on trails, avoid disturbing wildlife, and follow
                  licensed guide regulations. Nepalese law protects trekking
                  workers and trekkers alike.
                </p>

                <div className="mt-6 space-y-3">
                  <Expandable title="Guide Rules" defaultOpen>
                    <ul className="space-y-3">
                      {[
                        "Guides are mandatory in restricted areas",
                        "All guides must hold a valid government license",
                        "Guides must carry adequate insurance",
                        "Guides are trained in altitude sickness recognition and first aid",
                        "Satellite phones and emergency communication devices are required",
                      ].map((r) => (
                        <li key={r} className="flex items-start gap-3">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-emerald-500"
                          />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </Expandable>

                  <Expandable title="Porter Welfare Rules">
                    <ul className="space-y-3">
                      {[
                        "Trekking agencies must provide insurance for all porters",
                        "Load limits are strictly enforced (max 25kg per porter)",
                        "Proper footwear and clothing must be provided",
                        "Porters must have access to adequate food and shelter",
                        "Fair wages as set by government regulations",
                      ].map((r) => (
                        <li key={r} className="flex items-start gap-3">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-emerald-500"
                          />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                    <AlertBox type="info">
                      Choose agencies that openly comply with labor regulations.
                      At Himalayan Utopia, we exceed minimum standards for porter
                      welfare.
                    </AlertBox>
                  </Expandable>

                  <Expandable title="Environmental Regulations (Leave No Trace)">
                    <p className="mb-4">
                      Nepal enforces strict environmental rules. All trekkers
                      must:
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                          Required
                        </p>
                        <ul className="space-y-2">
                          {[
                            "Carry out all non-biodegradable waste",
                            "Avoid single-use plastic bottles",
                            "Stay on marked trails at all times",
                            "Use designated campsites only",
                          ].map((r) => (
                            <li key={r} className="flex items-start gap-2">
                              <CheckCircle2
                                size={14}
                                className="mt-0.5 shrink-0 text-emerald-500"
                              />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                          Prohibited
                        </p>
                        <ul className="space-y-2">
                          {[
                            "Campfires in protected zones",
                            "Removing stones, plants, or artifacts",
                            "Littering or burning waste",
                            "Disturbing wildlife or natural habitats",
                          ].map((r) => (
                            <li key={r} className="flex items-start gap-2">
                              <XCircle
                                size={14}
                                className="mt-0.5 shrink-0 text-red-400"
                              />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Expandable>
                </div>
              </motion.div>
            </section>

            {/* ── VISA REQUIREMENTS ── */}
            <section id="visa">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Visa Requirements for Foreign Trekkers
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />
                <p className="mt-5 text-navy-300 leading-relaxed">
                  All foreign trekkers must hold a valid Nepal tourist visa
                  before participating in trekking activities. Your passport
                  must have at least 6 months validity and one blank page.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/5 bg-navy-900 p-6 text-center">
                    <p className="font-display text-3xl font-bold text-gold-500">
                      $30
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      15 Days
                    </p>
                    <p className="mt-1 text-xs text-navy-400">Tourist Visa</p>
                  </div>
                  <div className="relative rounded-2xl border border-gold-500/30 bg-navy-900 p-6 text-center">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy-900">
                      Most Popular
                    </div>
                    <p className="font-display text-3xl font-bold text-gold-500">
                      $50
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      30 Days
                    </p>
                    <p className="mt-1 text-xs text-navy-400">Tourist Visa</p>
                  </div>
                  <div className="rounded-2xl border border-white/5 bg-navy-900 p-6 text-center">
                    <p className="font-display text-3xl font-bold text-gold-500">
                      $125
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      90 Days
                    </p>
                    <p className="mt-1 text-xs text-navy-400">Tourist Visa</p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Expandable title="Visa Application Methods" defaultOpen>
                    <ul className="space-y-3">
                      {[
                        "Visa on arrival at Tribhuvan International Airport (most common)",
                        "Online pre-application before arrival at immigration.gov.np",
                        "Application through Nepalese embassies and consulates abroad",
                      ].map((m) => (
                        <li key={m} className="flex items-start gap-3">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-emerald-500"
                          />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-navy-400">
                      Visa extensions are available at immigration offices in
                      Kathmandu and Pokhara.
                    </p>
                  </Expandable>
                </div>

                <AlertBox type="warning">
                  Always verify visa validity before starting trekking
                  activities. Ensure your visa covers the full duration of your
                  trek plus buffer days.
                </AlertBox>
              </motion.div>
            </section>

            {/* ── EQUIPMENT ── */}
            <section id="equipment">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Equipment Guide
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />

                <div className="mt-6 space-y-3">
                  <Expandable title="Core Trekking Gear" defaultOpen>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        "Trekking boots (properly broken-in)",
                        "Backpack (40-60 liters)",
                        "Trekking poles (adjustable)",
                        "Sleeping bag (-10C to -20C rating)",
                        "Headlamp with spare batteries",
                        "Water bottles or hydration system",
                        "First aid kit (personal)",
                        "Sunglasses with UV protection",
                      ].map((g) => (
                        <div
                          key={g}
                          className="flex items-center gap-2 rounded-lg bg-navy-800/50 px-3 py-2"
                        >
                          <CheckCircle2
                            size={14}
                            className="shrink-0 text-gold-500"
                          />
                          <span>{g}</span>
                        </div>
                      ))}
                    </div>
                  </Expandable>

                  <Expandable title="Clothing & Layering System">
                    <div className="space-y-4">
                      {[
                        {
                          layer: "Base Layer",
                          desc: "Moisture-wicking thermal wear (merino wool or synthetic)",
                        },
                        {
                          layer: "Mid Layer",
                          desc: "Fleece jacket or insulated down jacket for warmth",
                        },
                        {
                          layer: "Outer Layer",
                          desc: "Waterproof and windproof shell jacket (Gore-Tex recommended)",
                        },
                      ].map((l) => (
                        <div
                          key={l.layer}
                          className="rounded-xl bg-navy-800/50 p-4"
                        >
                          <p className="text-xs font-semibold uppercase tracking-wider text-gold-500">
                            {l.layer}
                          </p>
                          <p className="mt-1">{l.desc}</p>
                        </div>
                      ))}
                    </div>
                  </Expandable>

                  <Expandable title="Seasonal & Specialized Gear">
                    <div className="space-y-4">
                      {[
                        {
                          season: "Winter (Dec - Feb)",
                          items:
                            "Micro-spikes, insulated gloves, heavy thermal layers, balaclava",
                        },
                        {
                          season: "Monsoon (Jun - Aug)",
                          items:
                            "Full rain gear, waterproof bags, leech socks, quick-dry clothing",
                        },
                        {
                          season: "High Altitude (5,000m+)",
                          items:
                            "Expedition down jacket, advanced thermal clothing, glacier glasses",
                        },
                      ].map((s) => (
                        <div
                          key={s.season}
                          className="rounded-xl bg-navy-800/50 p-4"
                        >
                          <p className="text-xs font-semibold uppercase tracking-wider text-gold-500">
                            {s.season}
                          </p>
                          <p className="mt-1">{s.items}</p>
                        </div>
                      ))}
                    </div>
                    <AlertBox type="info">
                      Always test gear before trekking to avoid equipment failure
                      in remote areas. Rental gear is available in Kathmandu&apos;s
                      Thamel district.
                    </AlertBox>
                  </Expandable>
                </div>
              </motion.div>
            </section>

            {/* ── HEALTH & ALTITUDE SAFETY ── */}
            <section id="health">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Health & Altitude Safety
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />

                <div className="mt-6 space-y-3">
                  <Expandable
                    title="Understanding Altitude Sickness"
                    defaultOpen
                  >
                    <p className="mb-4">
                      Altitude sickness (AMS) can occur above 2,500 meters due
                      to reduced oxygen levels. Common symptoms include:
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {[
                        "Persistent headache",
                        "Nausea or vomiting",
                        "Fatigue and weakness",
                        "Dizziness or lightheadedness",
                        "Difficulty sleeping",
                        "Loss of appetite",
                      ].map((s) => (
                        <div
                          key={s}
                          className="flex items-center gap-2 rounded-lg bg-red-500/5 border border-red-500/10 px-3 py-2"
                        >
                          <AlertTriangle
                            size={14}
                            className="shrink-0 text-red-400"
                          />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </Expandable>

                  <Expandable title="Prevention & Acclimatization">
                    <ul className="space-y-3">
                      {[
                        "Ascend only 300-500 meters per day above 3,000m",
                        "Take a rest day every 1,000 meters of altitude gain",
                        "Drink 3-4 liters of water daily to stay hydrated",
                        "Eat high-carbohydrate meals for energy",
                        "Avoid alcohol and sleeping pills at altitude",
                        "Consider Diamox (consult your doctor beforehand)",
                      ].map((p) => (
                        <li key={p} className="flex items-start gap-3">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-emerald-500"
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </Expandable>

                  <Expandable title="Natural Remedies & Recovery">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        {
                          remedy: "Ginger Tea",
                          effect: "Helps reduce nausea and improve digestion",
                        },
                        {
                          remedy: "Garlic Soup",
                          effect:
                            "Supports blood circulation at high altitudes",
                        },
                        {
                          remedy: "Deep Breathing",
                          effect:
                            "Increases oxygen intake and reduces headaches",
                        },
                        {
                          remedy: "Proper Rest",
                          effect:
                            "Ensures body warmth and energy conservation",
                        },
                      ].map((r) => (
                        <div
                          key={r.remedy}
                          className="rounded-xl bg-navy-800/50 p-4"
                        >
                          <p className="font-semibold text-emerald-400">
                            {r.remedy}
                          </p>
                          <p className="mt-1 text-sm">{r.effect}</p>
                        </div>
                      ))}
                    </div>
                  </Expandable>

                  <Expandable title="Emergency Response & Rescue">
                    <ul className="space-y-3">
                      {[
                        "Immediately descend if symptoms worsen - this is the most effective treatment",
                        "Seek medical help immediately for confusion, chest pain, or severe breathlessness",
                        "Helicopter evacuation is available in most remote regions of Nepal",
                        "All our guides carry pulse oximeters and emergency communication devices",
                      ].map((e) => (
                        <li key={e} className="flex items-start gap-3">
                          <AlertTriangle
                            size={16}
                            className="mt-0.5 shrink-0 text-amber-400"
                          />
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                    <AlertBox type="danger">
                      <strong>Emergency Warning:</strong> Ignoring altitude
                      sickness symptoms can lead to HACE (High Altitude Cerebral
                      Edema) or HAPE (High Altitude Pulmonary Edema), both of
                      which are life-threatening. Immediate descent is always the
                      safest response.
                    </AlertBox>
                  </Expandable>
                </div>
              </motion.div>
            </section>

            {/* ── EMERGENCY CONTACTS ── */}
            <section id="emergency">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Emergency Contacts & Rescue
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      label: "Nepal Police",
                      number: "100",
                      desc: "General emergency",
                    },
                    {
                      label: "Ambulance",
                      number: "102",
                      desc: "Medical emergency",
                    },
                    {
                      label: "Tourist Police",
                      number: "+977-1-4247041",
                      desc: "Tourist assistance",
                    },
                    {
                      label: "CIWEC Clinic",
                      number: "+977-1-4424111",
                      desc: "Expat medical clinic, KTM",
                    },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="rounded-2xl border border-white/5 bg-navy-900 p-5 text-center"
                    >
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10">
                        <Phone size={20} className="text-red-400" />
                      </div>
                      <p className="font-display text-lg font-bold text-white">
                        {c.number}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-gold-500">
                        {c.label}
                      </p>
                      <p className="mt-0.5 text-xs text-navy-400">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* ── RESPONSIBLE TOURISM ── */}
            <section id="responsible">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Responsible Tourism Charter
                </h2>
                <div className="mt-3 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />
                <p className="mt-5 text-navy-300 leading-relaxed">
                  Trekkers are encouraged to support local communities, hire
                  local guides, respect cultural traditions, and minimize
                  environmental impact while trekking in Nepal.
                </p>

                <div className="mt-6 space-y-3">
                  <Expandable title="Cultural Respect" defaultOpen>
                    <p className="mb-4">
                      Nepal is deeply rooted in Hindu and Buddhist traditions.
                      Visitors should follow respectful cultural behavior:
                    </p>
                    <ul className="space-y-2">
                      {[
                        "Dress modestly in villages and religious sites",
                        "Walk clockwise around stupas, mani walls, and temples",
                        "Remove shoes before entering homes and monasteries",
                        "Use your right hand when giving or receiving items",
                      ].map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0 text-gold-500"
                          />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </Expandable>

                  <Expandable title="Village & Social Etiquette">
                    <ul className="space-y-2">
                      {[
                        "Ask permission before photographing people",
                        "Show respect to elders, monks, and local leaders",
                        "Avoid loud music or disruptive behavior",
                        "Support locally owned lodges, shops, and services",
                        "Bargain fairly and pay agreed prices",
                      ].map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0 text-gold-500"
                          />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </Expandable>

                  <Expandable title="Religious Sensitivities">
                    <ul className="space-y-2">
                      {[
                        "Do not touch prayer flags or mani stones",
                        "Avoid pointing your feet toward religious objects or people",
                        "Alcohol consumption near monasteries is considered disrespectful",
                        "Always ask before entering temples or sacred spaces",
                        "Photography may be restricted in some religious sites",
                      ].map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <AlertTriangle
                            size={14}
                            className="mt-0.5 shrink-0 text-amber-400"
                          />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </Expandable>
                </div>

                <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                  <p className="font-semibold text-emerald-400">
                    Responsible Trekking Commitment
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-navy-300">
                    Responsible tourism helps preserve Nepal&apos;s culture,
                    environment, and local livelihoods for future generations. At
                    Himalayan Utopia, sustainable tourism is at the core of
                    everything we do.
                  </p>
                </div>
              </motion.div>
            </section>

            {/* ── CTA ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/5 bg-navy-900 p-8 text-center sm:p-12"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10">
                <Mountain size={28} className="text-gold-500" />
              </div>
              <h2 className="font-display mt-6 text-2xl font-bold text-white sm:text-3xl">
                Ready to Trek Nepal?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-navy-300">
                Book your trek with licensed guides and complete permit
                assistance. We handle all the paperwork so you can focus on the
                adventure.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/treks"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 font-semibold text-navy-900 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400"
                >
                  Explore Treks
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-3.5 font-semibold text-white transition-all hover:bg-white/10"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  );
}
