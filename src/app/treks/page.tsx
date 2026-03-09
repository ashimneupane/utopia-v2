"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  MountainSnow,
} from "lucide-react";
import Container from "@/components/ui/Container";
import TrekCard, { TrekCardData } from "@/components/ui/TrekCard";

const regions = ["Everest", "Annapurna", "Langtang", "Manaslu", "Mustang", "Kanchenjunga"];
const difficulties = ["Easy", "Moderate", "Hard", "Extreme"];
const sortOptions = [
  { value: "rating", label: "Top Rated" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "duration-asc", label: "Duration" },
];

const difficultyActiveColors: Record<string, string> = {
  Easy: "bg-emerald-600 text-white border-emerald-600",
  Moderate: "bg-amber-500 text-navy-900 border-amber-500",
  Hard: "bg-orange-600 text-white border-orange-600",
  Extreme: "bg-red-600 text-white border-red-600",
};

function TreksContent() {
  const searchParams = useSearchParams();

  const [treks, setTreks] = useState<TrekCardData[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Filter state — single select for region and difficulty (API limitation)
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [minDuration, setMinDuration] = useState("");
  const [maxDuration, setMaxDuration] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("rating");
  const [sortOpen, setSortOpen] = useState(false);

  const fetchTreks = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (selectedRegion) params.set("region", selectedRegion);
    if (selectedDifficulty) params.set("difficulty", selectedDifficulty);
    if (minDuration) params.set("minDuration", minDuration);
    if (maxDuration) params.set("maxDuration", maxDuration);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    params.set("sort", sort);
    params.set("limit", "20");

    try {
      const res = await fetch(`/api/treks?${params.toString()}`);
      const data = await res.json();
      setTreks(data.treks ?? []);
      setTotal(data.pagination?.total ?? 0);
    } catch {
      setTreks([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [search, selectedRegion, selectedDifficulty, minDuration, maxDuration, minPrice, maxPrice, sort]);

  useEffect(() => {
    fetchTreks();
  }, [fetchTreks]);

  const toggleRegion = (r: string) =>
    setSelectedRegion((prev) => (prev === r ? null : r));

  const toggleDifficulty = (d: string) =>
    setSelectedDifficulty((prev) => (prev === d ? null : d));

  const clearFilters = () => {
    setSearch("");
    setSelectedRegion(null);
    setSelectedDifficulty(null);
    setMinDuration("");
    setMaxDuration("");
    setMinPrice("");
    setMaxPrice("");
    setSort("rating");
  };

  const activeFilterCount =
    (selectedRegion ? 1 : 0) +
    (selectedDifficulty ? 1 : 0) +
    (minDuration ? 1 : 0) +
    (maxDuration ? 1 : 0) +
    (minPrice ? 1 : 0) +
    (maxPrice ? 1 : 0);

  const currentSortLabel = sortOptions.find((o) => o.value === sort)?.label || "Top Rated";

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[40vh] min-h-[320px] items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1920&q=80"
          alt="Himalayan mountain range"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-950/60" />
        <div className="relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold uppercase tracking-[0.35em] text-gold-500"
          >
            Himalayan Utopia
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-5xl font-bold tracking-[0.15em] text-gold-500 sm:text-6xl lg:text-7xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            EXPEDITIONS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-lg text-white/90 sm:text-xl"
          >
            Discover Your Perfect Trek
          </motion.p>
        </div>
      </section>

      <section className="bg-cream-50 py-10 sm:py-14">
        <Container>
          {/* Top bar: search + sort + filter toggle */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchTreks();
              }}
              className="flex flex-1 min-w-[220px] items-center gap-2.5 rounded-full border border-navy-200 bg-navy-900 px-5 py-3 transition-all focus-within:border-gold-500 focus-within:ring-1 focus-within:ring-gold-500/50"
            >
              <Search size={18} className="shrink-0 text-navy-400" />
              <input
                type="text"
                placeholder="Search expeditions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm text-white placeholder-navy-500 outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="shrink-0 text-navy-500 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </form>

            {/* Custom sort dropdown */}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 rounded-full border border-navy-200 bg-navy-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-navy-400"
              >
                {currentSortLabel}
                <ChevronDown
                  size={14}
                  className={`text-navy-400 transition-transform duration-200 ${sortOpen ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {sortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 z-30 mt-2 w-52 overflow-hidden rounded-xl border border-navy-700 bg-navy-900 py-1 shadow-2xl"
                  >
                    {sortOptions.map((o) => (
                      <button
                        key={o.value}
                        onClick={() => {
                          setSort(o.value);
                          setSortOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                          sort === o.value
                            ? "bg-gold-500/10 text-gold-500"
                            : "text-navy-300 hover:bg-navy-800 hover:text-white"
                        }`}
                      >
                        {o.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Click outside to close */}
              {sortOpen && (
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setSortOpen(false)}
                />
              )}
            </div>

            {/* Filter toggle (mobile) */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 rounded-full border border-navy-200 bg-navy-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-navy-400 lg:hidden"
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-navy-900">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Results count */}
          <div className="mt-5 flex items-center justify-between">
            <p className="text-sm text-navy-500">
              {loading ? (
                <span className="inline-block h-4 w-40 animate-pulse rounded bg-navy-200" />
              ) : (
                <>
                  Showing{" "}
                  <span className="font-semibold text-navy-800">{total}</span>{" "}
                  expedition{total !== 1 ? "s" : ""}
                </>
              )}
            </p>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm font-medium text-gold-500 transition-colors hover:text-gold-400"
              >
                Clear all filters
              </button>
            )}
          </div>

          <div className="mt-8 flex gap-8">
            {/* Sidebar filters — desktop */}
            <aside className="hidden w-72 shrink-0 lg:block">
              <div className="rounded-2xl bg-navy-900 p-6">
                <FilterPanel
                  selectedRegion={selectedRegion}
                  toggleRegion={toggleRegion}
                  selectedDifficulty={selectedDifficulty}
                  toggleDifficulty={toggleDifficulty}
                  minDuration={minDuration}
                  maxDuration={maxDuration}
                  setMinDuration={setMinDuration}
                  setMaxDuration={setMaxDuration}
                  minPrice={minPrice}
                  maxPrice={maxPrice}
                  setMinPrice={setMinPrice}
                  setMaxPrice={setMaxPrice}
                  clearFilters={clearFilters}
                  activeFilterCount={activeFilterCount}
                />
              </div>
            </aside>

            {/* Mobile filter drawer */}
            <AnimatePresence>
              {filtersOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                    onClick={() => setFiltersOpen(false)}
                  />
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ type: "tween", duration: 0.3 }}
                    className="fixed left-0 top-0 bottom-0 z-50 w-80 overflow-y-auto bg-navy-900 p-6 shadow-2xl lg:hidden"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <h3
                        className="text-lg font-bold text-white"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        Filters
                      </h3>
                      <button
                        onClick={() => setFiltersOpen(false)}
                        className="rounded-lg p-1 text-navy-400 hover:text-white"
                      >
                        <X size={20} />
                      </button>
                    </div>
                    <FilterPanel
                      selectedRegion={selectedRegion}
                      toggleRegion={toggleRegion}
                      selectedDifficulty={selectedDifficulty}
                      toggleDifficulty={toggleDifficulty}
                      minDuration={minDuration}
                      maxDuration={maxDuration}
                      setMinDuration={setMinDuration}
                      setMaxDuration={setMaxDuration}
                      minPrice={minPrice}
                      maxPrice={maxPrice}
                      setMinPrice={setMinPrice}
                      setMaxPrice={setMaxPrice}
                      clearFilters={clearFilters}
                      activeFilterCount={activeFilterCount}
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Trek grid */}
            <div className="flex-1">
              {loading ? (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }, (_, i) => (
                    <SkeletonCard key={i} index={i} />
                  ))}
                </div>
              ) : treks.length === 0 ? (
                <div className="flex flex-col items-center py-24 text-center">
                  <MountainSnow size={64} className="mb-6 text-navy-300" strokeWidth={1} />
                  <p
                    className="text-2xl font-bold text-navy-700"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    No expeditions match your criteria
                  </p>
                  <p className="mt-2 text-navy-500">
                    Try adjusting your filters or search terms
                  </p>
                  <button
                    onClick={clearFilters}
                    className="mt-6 text-sm font-semibold text-gold-500 transition-colors hover:text-gold-400"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {treks.map((trek, i) => (
                    <TrekCard key={trek.slug} trek={trek} index={i} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

/* ─── Skeleton Card ─── */
function SkeletonCard({ index }: { index: number }) {
  return (
    <div
      className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-navy-100"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 animate-pulse bg-gradient-to-t from-navy-200 via-navy-100 to-navy-50" />
      {/* Shimmer */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
          animation: "shimmer 1.5s ease-in-out infinite",
          animationDelay: `${index * 150}ms`,
        }}
      />
      <div className="absolute inset-x-0 bottom-0 space-y-2 p-5">
        <div className="h-3 w-20 rounded-full bg-navy-200" />
        <div className="h-6 w-3/4 rounded bg-navy-200" />
        <div className="h-4 w-1/2 rounded bg-navy-200" />
      </div>
    </div>
  );
}

/* ─── Filter Panel ─── */
interface FilterPanelProps {
  selectedRegion: string | null;
  toggleRegion: (r: string) => void;
  selectedDifficulty: string | null;
  toggleDifficulty: (d: string) => void;
  minDuration: string;
  maxDuration: string;
  setMinDuration: (v: string) => void;
  setMaxDuration: (v: string) => void;
  minPrice: string;
  maxPrice: string;
  setMinPrice: (v: string) => void;
  setMaxPrice: (v: string) => void;
  clearFilters: () => void;
  activeFilterCount: number;
}

function FilterPanel({
  selectedRegion,
  toggleRegion,
  selectedDifficulty,
  toggleDifficulty,
  minDuration,
  maxDuration,
  setMinDuration,
  setMaxDuration,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  clearFilters,
  activeFilterCount,
}: FilterPanelProps) {
  return (
    <div className="space-y-7">
      {/* Region */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-500">
          Region
        </h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {regions.map((r) => (
            <button
              key={r}
              onClick={() => toggleRegion(r)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                selectedRegion === r
                  ? "bg-gold-500 text-navy-900"
                  : "border border-navy-600 text-navy-300 hover:border-navy-400 hover:text-white"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-500">
          Difficulty
        </h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => toggleDifficulty(d)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                selectedDifficulty === d
                  ? difficultyActiveColors[d]
                  : "border border-navy-600 text-navy-300 hover:border-navy-400 hover:text-white"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-500">
          Duration (days)
        </h4>
        <div className="mt-3 flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minDuration}
            onChange={(e) => setMinDuration(e.target.value)}
            className="w-full rounded-lg border border-navy-600 bg-navy-800 px-3 py-2 text-sm text-white placeholder-navy-500 outline-none transition-colors focus:border-gold-500"
          />
          <span className="text-navy-500">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxDuration}
            onChange={(e) => setMaxDuration(e.target.value)}
            className="w-full rounded-lg border border-navy-600 bg-navy-800 px-3 py-2 text-sm text-white placeholder-navy-500 outline-none transition-colors focus:border-gold-500"
          />
        </div>
      </div>

      {/* Price */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-500">
          Price (USD)
        </h4>
        <div className="mt-3 flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded-lg border border-navy-600 bg-navy-800 px-3 py-2 text-sm text-white placeholder-navy-500 outline-none transition-colors focus:border-gold-500"
          />
          <span className="text-navy-500">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-lg border border-navy-600 bg-navy-800 px-3 py-2 text-sm text-white placeholder-navy-500 outline-none transition-colors focus:border-gold-500"
          />
        </div>
      </div>

      {/* Clear */}
      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="text-sm font-medium text-gold-500 transition-colors hover:text-gold-400"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}

export default function TreksPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gold-500 border-t-transparent" />
        </div>
      }
    >
      <TreksContent />
    </Suspense>
  );
}
