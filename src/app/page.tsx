"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Star, ChevronDown, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

/* ─── Types ─── */
interface Trek {
  slug: string;
  name: string;
  region: string;
  difficulty: string;
  duration: number;
  maxAltitude: number;
  price: number;
  heroImage: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
}

/* ─── Fallback Data ─── */
const fallbackTreks: Trek[] = [
  {
    slug: "everest-base-camp",
    name: "Everest Base Camp",
    region: "Everest",
    difficulty: "Hard",
    duration: 14,
    maxAltitude: 5364,
    price: 1400,
    heroImage:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    rating: 4.7,
    reviewCount: 3,
    shortDescription: "Stand at the foot of the world's highest peak.",
  },
  {
    slug: "annapurna-base-camp",
    name: "Annapurna Base Camp",
    region: "Annapurna",
    difficulty: "Moderate",
    duration: 10,
    maxAltitude: 4130,
    price: 900,
    heroImage:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    rating: 5,
    reviewCount: 2,
    shortDescription: "Trek into the heart of the Annapurna Sanctuary.",
  },
  {
    slug: "mardi-himal",
    name: "Mardi Himal",
    region: "Annapurna",
    difficulty: "Easy",
    duration: 7,
    maxAltitude: 4500,
    price: 650,
    heroImage:
      "https://images.unsplash.com/photo-1469521669194-babb45599def?w=800&q=80",
    rating: 4.5,
    reviewCount: 2,
    shortDescription: "A hidden gem with stunning Machapuchare views.",
  },
  {
    slug: "ghorepani-poon-hill",
    name: "Poon Hill Trek",
    region: "Annapurna",
    difficulty: "Easy",
    duration: 5,
    maxAltitude: 3210,
    price: 500,
    heroImage:
      "https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=800&q=80",
    rating: 4.7,
    reviewCount: 3,
    shortDescription: "Nepal's most iconic sunrise viewpoint.",
  },
];

/* ─── Stats ─── */
const stats = [
  { value: 500, suffix: "+", label: "Trekkers Guided" },
  { value: 10, suffix: "+", label: "Curated Routes" },
  { value: 15, suffix: "+", label: "Years of Expertise" },
  { value: 100, suffix: "%", label: "Safety Record" },
];

/* ─── Testimonials ─── */
const testimonials = [
  {
    quote:
      "This was the trip of a lifetime. From the moment we landed in Kathmandu to the final sunrise at base camp, every detail was perfectly orchestrated.",
    name: "Sarah Mitchell",
    trek: "Everest Base Camp Trek",
    rating: 5,
  },
  {
    quote:
      "The Annapurna Circuit exceeded every expectation. Our guide's knowledge of the local culture added an incredible depth to the journey.",
    name: "David Chen",
    trek: "Annapurna Circuit Trek",
    rating: 5,
  },
  {
    quote:
      "As a solo female traveler I felt completely safe and welcomed. The team went above and beyond to make sure I had an amazing experience.",
    name: "Emma Rodriguez",
    trek: "Langtang Valley Trek",
    rating: 5,
  },
];

/* ─── Features ─── */
const features = [
  {
    num: "01",
    title: "Veteran Himalayan Guides",
    description:
      "Our guides are born and raised in the Himalayas, with decades of collective experience navigating every trail, pass, and hidden sanctuary these mountains hold.",
  },
  {
    num: "02",
    title: "Intimate Group Experiences",
    description:
      "We cap our expeditions at 12 trekkers. This means personalized attention, deeper cultural immersion, and a journey that feels truly yours.",
  },
  {
    num: "03",
    title: "Responsible Adventure",
    description:
      "Every trek supports local communities and conservation. We follow Leave No Trace principles because the mountains we love deserve our protection.",
  },
];

/* ─── Animated Counter ─── */
function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(target / (duration / 16));
    const id = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(id);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(id);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ─── Difficulty color helper ─── */
function difficultyColor(d: string) {
  if (d === "Hard") return "bg-red-500/20 text-red-300 border-red-500/30";
  if (d === "Moderate")
    return "bg-amber-500/20 text-amber-300 border-amber-500/30";
  return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
}

/* ══════════════════════════════════════════════════════════════════
   HOMEPAGE
   ══════════════════════════════════════════════════════════════════ */
export default function HomePage() {
  const [treks, setTreks] = useState<Trek[]>(fallbackTreks);
  const [activeTrek, setActiveTrek] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const trekScrollRef = useRef<HTMLDivElement>(null);
  const testimonialScrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback((ref: React.RefObject<HTMLDivElement | null>, setter: (n: number) => void) => {
    const el = ref.current;
    if (!el) return;
    const scrollLeft = el.scrollLeft;
    const childWidth = el.firstElementChild?.clientWidth || 288;
    const gap = 24;
    setter(Math.round(scrollLeft / (childWidth + gap)));
  }, []);

  /* Fetch featured treks (fallback already set) */
  useEffect(() => {
    fetch("/api/treks?featured=true&limit=4")
      .then((r) => r.json())
      .then((d) => {
        if (d.treks && d.treks.length > 0) setTreks(d.treks.slice(0, 4));
      })
      .catch(() => {
        /* keep fallback */
      });
  }, []);


  return (
    <>
      {/* ═══════════════════════════════════════════
          SECTION 1 — HERO (Cinematic Full Viewport)
          ═══════════════════════════════════════════ */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {/* Background Video with image fallback */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=80"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/hero-drone.mp4" type="video/mp4" />
        </video>
        {/* Heavy cinematic gradient from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="font-display text-5xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Where the Earth
            <br />
            Touches the Sky
          </motion.h1>

          {/* Gold divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mx-auto my-6 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent md:my-8 md:w-32"
          />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mx-auto max-w-2xl text-lg font-light leading-relaxed tracking-wide text-white/70 sm:text-xl"
          >
            Curated Himalayan expeditions for the modern explorer
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
          >
            <Link
              href="/treks"
              className="group inline-flex items-center gap-3 rounded-full border border-gold-500 px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-gold-400 transition-all duration-300 hover:bg-gold-500 hover:text-navy-950"
            >
              Explore Treks
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-gold-500 px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-navy-950 transition-all duration-300 hover:bg-gold-400"
            >
              Plan Your Journey
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">
            Scroll
          </span>
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-2 w-1 rounded-full bg-gold-500"
            />
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2 — FEATURED TREKS
          ═══════════════════════════════════════════ */}
      <section className="relative bg-navy-900 pb-24 pt-24 md:pb-32 md:pt-32">
        <Container>
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold-500">
              Curated Expeditions
            </span>
            <h2 className="font-display mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
              Iconic Journeys Through
              <br className="hidden sm:block" /> the Himalayas
            </h2>
            <div className="gold-rule mt-6" />
          </motion.div>

          {/* Trek Cards — horizontal scroll mobile, 2x2 grid desktop */}
          <div
            ref={trekScrollRef}
            onScroll={() => handleScroll(trekScrollRef, setActiveTrek)}
            className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0 lg:gap-10"
          >
            {treks.map((trek, i) => (
              <motion.div
                key={trek.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8, rotateY: 2, rotateX: -2 }}
                className="group relative w-72 flex-shrink-0 snap-center md:w-auto"
                style={{ perspective: 1000 }}
              >
                <Link href={`/treks/${trek.slug}`}>
                  <div className="img-zoom relative overflow-hidden rounded-2xl" style={{ aspectRatio: "3/4" }}>
                    <Image
                      src={trek.heroImage}
                      alt={trek.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 288px, (max-width: 1200px) 50vw, 40vw"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />

                    {/* Badges top */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="rounded-full bg-navy-950/60 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-sm">
                        {trek.region}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider backdrop-blur-sm ${difficultyColor(trek.difficulty)}`}
                      >
                        {trek.difficulty}
                      </span>
                    </div>

                    {/* Content bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {trek.name}
                      </h3>
                      <p className="mt-1 text-sm text-white/60">
                        {trek.shortDescription}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-white/70">
                          <span>{trek.duration} days</span>
                          <span className="text-white/30">|</span>
                          <span>{trek.maxAltitude.toLocaleString()}m</span>
                        </div>
                        <span className="font-display text-xl font-semibold text-gold-400">
                          ${trek.price}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Scroll dots — mobile only */}
          <div className="mt-4 flex justify-center gap-2 md:hidden">
            {treks.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  trekScrollRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${activeTrek === i ? "w-6 bg-gold-500" : "w-1.5 bg-white/30"}`}
                aria-label={`Go to trek ${i + 1}`}
              />
            ))}
          </div>

          {/* View All */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-14 text-center"
          >
            <Link
              href="/treks"
              className="group inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-gold-500 transition-colors hover:text-gold-300"
            >
              View All Expeditions
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-2"
              />
            </Link>
          </motion.div>
        </Container>

        {/* Gradient bridge → cream */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-cream-50" />
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 3 — EXPERIENCE (Why Choose Us)
          ═══════════════════════════════════════════ */}
      <section className="bg-cream-50 py-24 md:py-32">
        <Container>
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
            {/* Left — Large Image (60%) */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="relative lg:w-[60%]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[3/4] lg:aspect-[4/5]">
                <Image
                  src="https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=1200&q=80"
                  alt="Trekker in the Himalayan mountains"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
              {/* Decorative gold border accent */}
              <div className="absolute -right-4 -bottom-4 -z-10 h-full w-full rounded-2xl border-2 border-gold-500/20 hidden lg:block" />
            </motion.div>

            {/* Right — Content (40%) */}
            <div className="lg:w-[40%]">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="text-xs font-medium uppercase tracking-[0.3em] text-gold-500"
              >
                The Himalayan Utopia Difference
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display mt-4 text-3xl font-semibold text-navy-900 sm:text-4xl md:text-5xl"
              >
                An Experience Beyond the Ordinary
              </motion.h2>
              <div className="my-6 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />

              <div className="space-y-8">
                {features.map((f, i) => (
                  <motion.div
                    key={f.num}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                    className="flex gap-5"
                  >
                    {/* Gold number badge */}
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10">
                      <span className="font-display text-lg font-semibold text-gold-500">
                        {f.num}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-navy-900">
                        {f.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-500">
                        {f.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 4 — STATS (Overlapping boundary)
          ═══════════════════════════════════════════ */}
      <section className="relative z-10 -mt-16 mb-0 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-navy-900 shadow-2xl shadow-navy-950/50"
        >
          <div className="grid grid-cols-2 divide-x divide-navy-800 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center px-4 py-10 text-center"
              >
                <span className="font-display text-3xl font-bold text-gold-500 sm:text-4xl md:text-5xl">
                  <CountUp target={s.value} suffix={s.suffix} />
                </span>
                <span className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-navy-400">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          {/* Gold accent line at top */}
          <div className="h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 5 — TESTIMONIALS
          ═══════════════════════════════════════════ */}
      <section className="bg-cream-50 py-24 pt-32 md:py-32 md:pt-40">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold-500">
              Testimonials
            </span>
            <h2 className="font-display mt-4 text-3xl font-semibold text-navy-900 sm:text-4xl md:text-5xl">
              Words from the Trail
            </h2>
            <div className="gold-rule mt-6" />
          </motion.div>

          {/* Cards - horizontal scroll on mobile, 3-col on desktop */}
          <div
            ref={testimonialScrollRef}
            onScroll={() => handleScroll(testimonialScrollRef, setActiveTestimonial)}
            className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex w-80 flex-shrink-0 snap-center flex-col rounded-2xl bg-white p-8 shadow-sm md:w-auto"
              >
                {/* Large gold quote mark */}
                <span className="font-display text-6xl leading-none text-gold-500/30">
                  &ldquo;
                </span>
                <p className="font-display mt-2 flex-1 text-lg leading-relaxed text-navy-700 italic">
                  {t.quote}
                </p>
                {/* Stars */}
                <div className="mt-6 flex items-center gap-1">
                  {Array.from({ length: t.rating }, (_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className="fill-gold-500 text-gold-500"
                    />
                  ))}
                </div>
                <div className="mt-3 border-t border-navy-100 pt-4">
                  <p className="font-semibold text-navy-900">{t.name}</p>
                  <p className="text-sm text-navy-400">{t.trek}</p>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Mobile scroll indicator dots */}
          <div className="mt-4 flex justify-center gap-2 md:hidden">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  testimonialScrollRef.current?.children[i]?.scrollIntoView({
                    behavior: "smooth",
                    inline: "center",
                    block: "nearest",
                  });
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${activeTestimonial === i ? "w-6 bg-gold-500" : "w-1.5 bg-navy-400/40"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA is now integrated into the mountain panorama Newsletter component in layout */}
    </>
  );
}
