"use client";

import { useState, useEffect, use } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Mountain,
  Users,
  Calendar,
  ChevronDown,
  ChevronUp,
  MapPin,
  Thermometer,
  ArrowRight,
  CheckCircle2,
  Sun,
  Tent,
  Ruler,
  Info,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";
import SectionHeading from "@/components/ui/SectionHeading";
import TrekCard, { TrekCardData } from "@/components/ui/TrekCard";
import dynamic from "next/dynamic";

const TrekMap = dynamic(() => import("@/components/trek/TrekMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] animate-pulse rounded-2xl bg-navy-100" />
  ),
});

type Tab = "overview" | "itinerary" | "reviews";

interface TrekDetail {
  slug: string;
  name: string;
  region: string;
  difficulty: string;
  duration: number;
  maxAltitude: number;
  price: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  bestSeasons: string[];
  groupSizeMin: number;
  groupSizeMax: number;
  heroImage: string;
  images: string[];
  rating: number;
  reviewCount: number;
  itinerary: {
    day: number;
    title: string;
    description: string;
    altitude: number;
    distance: string;
    accommodation: string;
  }[];
  departureDates: {
    date: string;
    availableSpots: number;
    status: string;
  }[];
  reviews: {
    id: string;
    userName?: string;
    user?: { name: string };
    rating: number;
    comment: string;
    date?: string;
    createdAt?: string;
  }[];
  averageRating?: number;
}

export default function TrekDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [trek, setTrek] = useState<TrekDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("overview");
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [similarTreks, setSimilarTreks] = useState<TrekCardData[]>([]);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/treks/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          setTrek(null);
        } else {
          setTrek(data);
        }
      })
      .catch(() => setTrek(null))
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (!trek) return;
    fetch(`/api/treks?region=${trek.region}&limit=10`)
      .then((r) => r.json())
      .then((data) => {
        setSimilarTreks(
          (data.treks ?? []).filter((t: TrekCardData) => t.slug !== slug).slice(0, 3)
        );
      })
      .catch(() => {});
  }, [trek, slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gold-500 border-t-transparent" />
      </div>
    );
  }

  if (!trek) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 pt-20">
        <h1
          className="text-3xl font-bold text-navy-900"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Trek Not Found
        </h1>
        <p className="text-navy-500">The expedition you are looking for does not exist.</p>
        <Button href="/treks" variant="gold">
          Browse All Expeditions
        </Button>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "itinerary", label: "Itinerary" },
    { key: "reviews", label: `Reviews (${trek.reviews.length})` },
  ];

  const displayRating = trek.averageRating || trek.rating;

  return (
    <>
      {/* ─── Hero Banner ─── */}
      <section className="relative flex h-[60vh] min-h-[420px] items-end overflow-hidden">
        <Image
          src={trek.heroImage}
          alt={trek.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-navy-950/10" />
        <Container className="relative z-10 pb-20 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge label={trek.region} />
              <Badge label={trek.difficulty} variant="difficulty" />
            </div>
            <h1
              className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {trek.name}
            </h1>
            <div className="mt-4 flex items-center gap-3">
              <StarRating rating={displayRating} size={20} />
              <span className="text-sm text-white/80">
                {displayRating.toFixed(1)} ({trek.reviewCount} reviews)
              </span>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ─── Quick Stats Bar (floating card) ─── */}
      <section className="relative z-10 -mt-12 sm:-mt-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border border-navy-100 bg-cream-50 px-6 py-5 shadow-xl sm:px-8 sm:py-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-6 sm:justify-between sm:gap-4">
              <StatItem icon={<Clock size={22} />} label="Duration" value={`${trek.duration} days`} />
              <div className="hidden h-10 w-px bg-navy-100 sm:block" />
              <StatItem icon={<Mountain size={22} />} label="Max Altitude" value={`${trek.maxAltitude.toLocaleString()}m`} />
              <div className="hidden h-10 w-px bg-navy-100 sm:block" />
              <StatItem icon={<Thermometer size={22} />} label="Difficulty" value={trek.difficulty} />
              <div className="hidden h-10 w-px bg-navy-100 sm:block" />
              <StatItem icon={<Users size={22} />} label="Group Size" value={`${trek.groupSizeMin}-${trek.groupSizeMax}`} />
              <div className="hidden h-10 w-px bg-navy-100 sm:block" />
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-500">
                  <span className="text-lg font-bold">$</span>
                </div>
                <div>
                  <p className="text-xs text-navy-500">From</p>
                  <p className="text-xl font-bold text-gold-500">${trek.price.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ─── Main Content ─── */}
      <section className="bg-cream-50 py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-10 lg:flex-row">
            {/* Left: tabbed content (65%) */}
            <div className="flex-1 lg:max-w-[65%]">
              {/* Tab navigation */}
              <div className="flex border-b border-navy-100">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`relative px-5 py-3.5 text-sm font-semibold transition-colors ${
                      tab === t.key
                        ? "text-navy-900"
                        : "text-navy-400 hover:text-navy-600"
                    }`}
                  >
                    {t.label}
                    {tab === t.key && (
                      <motion.div
                        layoutId="tab-indicator"
                        className="absolute inset-x-0 -bottom-px h-0.5 bg-gold-500"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <AnimatePresence mode="wait">
                  {tab === "overview" && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      {/* Description */}
                      <p className="text-lg leading-relaxed text-navy-600">
                        {trek.description}
                      </p>

                      {/* Highlights */}
                      <div className="mt-12">
                        <h3
                          className="text-2xl font-bold text-navy-900"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          Highlights
                        </h3>
                        <div className="mt-1 h-px w-12 bg-gold-500" />
                        <ul className="mt-6 space-y-4">
                          {trek.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle2
                                size={20}
                                className="mt-0.5 shrink-0 text-gold-500"
                              />
                              <span className="text-navy-600">{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Best Seasons */}
                      <div className="mt-12">
                        <h3
                          className="text-2xl font-bold text-navy-900"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          Best Seasons
                        </h3>
                        <div className="mt-1 h-px w-12 bg-gold-500" />
                        <div className="mt-6 flex flex-wrap gap-3">
                          {trek.bestSeasons.map((s) => (
                            <span
                              key={s}
                              className="flex items-center gap-2 rounded-full bg-gold-500/10 px-4 py-2 text-sm font-medium text-gold-500"
                            >
                              <Sun size={16} />
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Group Size */}
                      <div className="mt-12">
                        <h3
                          className="text-2xl font-bold text-navy-900"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          Group Size
                        </h3>
                        <div className="mt-1 h-px w-12 bg-gold-500" />
                        <p className="mt-4 text-navy-600">
                          We keep groups small for a personalized experience:{" "}
                          <strong className="text-navy-900">{trek.groupSizeMin}-{trek.groupSizeMax} trekkers</strong> per departure.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {tab === "itinerary" && (
                    <motion.div
                      key="itinerary"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="relative"
                    >
                      {/* Interactive Trek Route Map */}
                      <div className="mb-8">
                        <TrekMap slug={slug} />
                      </div>

                      {/* Vertical gold timeline line */}
                      <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/60 via-gold-500/30 to-transparent sm:left-6" />

                      <div className="space-y-1">
                        {trek.itinerary.map((day) => {
                          const open = expandedDay === day.day;
                          return (
                            <div key={day.day} className="relative pl-14 sm:pl-16">
                              {/* Day circle on timeline */}
                              <div
                                className={`absolute left-2.5 top-4 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ring-4 ring-cream-50 sm:left-3.5 sm:h-5 sm:w-5 transition-colors ${
                                  open
                                    ? "bg-gold-500 text-navy-900"
                                    : "bg-navy-200 text-navy-600"
                                }`}
                              >
                                {day.day}
                              </div>

                              <button
                                onClick={() => setExpandedDay(open ? null : day.day)}
                                className="w-full rounded-xl px-4 py-3.5 text-left transition-colors hover:bg-navy-50"
                              >
                                <div className="flex items-center justify-between gap-4">
                                  <div>
                                    <p className="font-semibold text-navy-900">
                                      {day.title}
                                    </p>
                                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-navy-400">
                                      <span className="flex items-center gap-1 rounded-full bg-emerald-600/10 px-2 py-0.5 text-emerald-700">
                                        <Mountain size={11} />
                                        {day.altitude.toLocaleString()}m
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Ruler size={11} />
                                        {day.distance}
                                      </span>
                                    </div>
                                  </div>
                                  {open ? (
                                    <ChevronUp size={18} className="shrink-0 text-navy-400" />
                                  ) : (
                                    <ChevronDown size={18} className="shrink-0 text-navy-400" />
                                  )}
                                </div>
                              </button>

                              <AnimatePresence>
                                {open && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="px-4 pb-4">
                                      <p className="text-navy-600 leading-relaxed">{day.description}</p>
                                      <div className="mt-3 flex items-center gap-2 text-sm text-navy-400">
                                        <Tent size={14} className="text-gold-500" />
                                        <span>{day.accommodation}</span>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-6 flex gap-3 rounded-lg border border-gold-500/20 bg-gold-500/[0.05] px-4 py-3">
                        <Info size={16} className="mt-0.5 shrink-0 text-gold-500" />
                        <p className="text-xs leading-relaxed text-navy-500 md:text-sm">
                          Daily trekking durations and distances are approximate averages and may vary depending on individual walking pace, weather conditions, and trail status.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {tab === "reviews" && (
                    <motion.div
                      key="reviews"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      {/* Rating summary */}
                      <div className="flex items-center gap-6 rounded-2xl bg-navy-900 p-6 sm:p-8">
                        <div className="text-center">
                          <p className="text-5xl font-bold text-gold-500">
                            {displayRating.toFixed(1)}
                          </p>
                          <StarRating rating={displayRating} size={18} className="mt-2 justify-center" />
                          <p className="mt-2 text-sm text-navy-400">
                            {trek.reviewCount} review{trek.reviewCount !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>

                      {/* Reviews list */}
                      <div className="mt-8 space-y-5">
                        {trek.reviews.map((review) => (
                          <div
                            key={review.id}
                            className="rounded-xl border border-navy-100 p-5 sm:p-6 transition-colors hover:border-navy-200"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-navy-900">
                                  {review.userName || review.user?.name || "Anonymous"}
                                </p>
                                <p className="text-xs text-navy-400">
                                  {new Date(review.date || review.createdAt || "").toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  })}
                                </p>
                              </div>
                              <StarRating rating={review.rating} size={14} />
                            </div>
                            <p className="mt-3 leading-relaxed text-navy-600">
                              {review.comment}
                            </p>
                          </div>
                        ))}
                        {trek.reviews.length === 0 && (
                          <p className="py-12 text-center text-navy-400">
                            No reviews yet. Be the first to share your experience.
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right: sticky sidebar (35%) */}
            <div className="w-full lg:w-[35%] lg:max-w-sm lg:shrink-0">
              <div className="sticky top-24 space-y-5">
                {/* Price + Book CTA */}
                <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-lg">
                  <p className="text-sm text-navy-500">Starting from</p>
                  <p
                    className="text-4xl font-bold text-gold-500"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    ${trek.price.toLocaleString()}
                  </p>
                  <p className="text-sm text-navy-400">per person</p>
                  <a
                    href={`/booking?trek=${trek.slug}`}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:bg-emerald-700 hover:shadow-emerald-600/40 hover:shadow-xl"
                  >
                    Book This Trek <ArrowRight size={20} />
                  </a>
                </div>

                {/* Quick Facts */}
                <div className="rounded-2xl bg-navy-900 p-6">
                  <h4
                    className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-500"
                  >
                    Quick Facts
                  </h4>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    {[
                      { label: "Duration", value: `${trek.duration} days` },
                      { label: "Max Altitude", value: `${trek.maxAltitude.toLocaleString()}m` },
                      { label: "Difficulty", value: trek.difficulty },
                      { label: "Region", value: trek.region },
                      { label: "Group Size", value: `${trek.groupSizeMin}-${trek.groupSizeMax}` },
                      { label: "Best Seasons", value: trek.bestSeasons.join(", ") },
                    ].map((fact) => (
                      <div
                        key={fact.label}
                        className="flex items-center justify-between border-b border-navy-800 pb-3 last:border-0 last:pb-0"
                      >
                        <dt className="text-navy-400">{fact.label}</dt>
                        <dd className="font-medium text-white">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Departure dates */}
                {trek.departureDates.length > 0 && (
                  <div className="rounded-2xl border border-navy-100 bg-white p-6">
                    <h4
                      className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-500"
                    >
                      Next Departures
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {trek.departureDates.map((d) => (
                        <li
                          key={d.date}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="flex items-center gap-2 text-navy-600">
                            <Calendar size={14} className="text-gold-500" />
                            {new Date(d.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                              d.availableSpots <= 4
                                ? "bg-red-50 text-red-600"
                                : "bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            {d.availableSpots} spot{d.availableSpots !== 1 ? "s" : ""}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Photo Gallery ─── */}
      {trek.images.length > 0 && (
        <section className="border-t border-navy-100 py-16">
          <Container>
            <SectionHeading
              label="Gallery"
              title="Expedition Moments"
              subtitle="A glimpse into the journey that awaits"
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:grid-rows-2 sm:gap-4">
              {/* First image large */}
              <div className="relative col-span-2 row-span-2 aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-auto">
                <Image
                  src={trek.images[0]}
                  alt={`${trek.name} photo 1`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              {/* Remaining images */}
              {trek.images.slice(1, 4).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={img}
                    alt={`${trek.name} photo ${i + 2}`}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ─── Similar Treks ─── */}
      {similarTreks.length > 0 && (
        <section className="border-t border-navy-100 bg-navy-900 py-16">
          <Container>
            <SectionHeading
              label="Explore More"
              title="Similar Expeditions"
              subtitle="Other treks in the same region you might enjoy"
              light
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarTreks.map((t, i) => (
                <TrekCard key={t.slug} trek={t} index={i} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

/* ─── Stat Item Component ─── */
function StatItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-500">
        {icon}
      </div>
      <div>
        <p className="text-xs text-navy-500">{label}</p>
        <p className="text-sm font-bold text-navy-900">{value}</p>
      </div>
    </div>
  );
}
