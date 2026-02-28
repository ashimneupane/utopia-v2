"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Users,
  Loader2,
  ChevronDown,
  MapPin,
  Heart,
  User,
  Save,
  Compass,
  Clock,
  Mountain,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import Container from "@/components/ui/Container";
import TrekCard from "@/components/ui/TrekCard";
import { treksData } from "@/lib/treks-data";

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

interface BookingTrek {
  name: string;
  slug: string;
  heroImage: string;
  duration: number;
  difficulty: string;
  region: string;
}

interface Booking {
  id: string;
  departureDate: string;
  groupSize: number;
  totalPrice: number;
  status: string;
  travelerName: string;
  travelerEmail: string;
  nationality: string;
  passportNo?: string | null;
  emergencyContact?: string | null;
  addOns?: { name: string; price: number }[] | null;
  createdAt: string;
  trek: BookingTrek;
}

const TABS = [
  { key: "bookings", label: "My Bookings", icon: CalendarDays },
  { key: "saved", label: "Saved Treks", icon: Heart },
  { key: "profile", label: "Profile", icon: User },
] as const;

type TabKey = (typeof TABS)[number]["key"];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const [activeTab, setActiveTab] = useState<TabKey>("bookings");

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/login?redirect=/dashboard");
    }
  }, [authLoading, isAuthenticated, router]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream-50 pt-20">
        <Loader2 size={36} className="animate-spin text-emerald-600" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-cream-50 pt-24 pb-16">
      <Container>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy-900">
            Welcome back, {user.name?.split(" ")[0]}
          </h1>
          <p className="mt-1 text-navy-500">
            Manage your bookings, saved treks, and profile.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-1 rounded-xl bg-white p-1.5 shadow-sm border border-navy-100 w-fit">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white shadow-md"
                    : "text-navy-500 hover:bg-navy-50 hover:text-navy-700"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === "bookings" && <BookingsTab userId={user.id} />}
            {activeTab === "saved" && <SavedTreksTab />}
            {activeTab === "profile" && <ProfileTab user={user} />}
          </motion.div>
        </AnimatePresence>
      </Container>
    </div>
  );
}

/* ================================================================== */
/*  Bookings Tab                                                      */
/* ================================================================== */

function BookingsTab({ userId }: { userId: string }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/bookings?userId=${userId}`);
        if (res.ok) {
          const data = await res.json();
          setBookings(data.bookings || []);
        }
      } catch {
        /* silently fail */
      } finally {
        setLoading(false);
      }
    })();
  }, [userId]);

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 size={28} className="animate-spin text-emerald-600" />
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="rounded-2xl border border-navy-100 bg-white p-12 text-center shadow-sm">
        <Compass size={48} className="mx-auto text-navy-300" />
        <h3 className="mt-4 text-lg font-semibold text-navy-900">
          No bookings yet
        </h3>
        <p className="mt-2 text-navy-500">
          Your adventure awaits! Browse our treks and book your first
          expedition.
        </p>
        <Link
          href="/treks"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          Explore Treks
        </Link>
      </div>
    );
  }

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const statusColors: Record<string, string> = {
    confirmed: "bg-emerald-100 text-emerald-700",
    completed: "bg-blue-100 text-blue-700",
    cancelled: "bg-red-100 text-red-700",
    pending: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="space-y-4">
      {bookings.map((booking) => {
        const isExpanded = expanded === booking.id;
        const status = booking.status || "confirmed";
        return (
          <div
            key={booking.id}
            className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <button
              onClick={() => setExpanded(isExpanded ? null : booking.id)}
              className="flex w-full cursor-pointer items-center gap-4 p-5 text-left"
            >
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={booking.trek.heroImage}
                  alt={booking.trek.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-navy-900 truncate">
                  {booking.trek.name}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-navy-500">
                  <span className="flex items-center gap-1">
                    <CalendarDays size={14} />
                    {formatDate(booking.departureDate)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {booking.groupSize}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {booking.trek.region}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    statusColors[status] || statusColors.confirmed
                  }`}
                >
                  {status}
                </span>
                <span className="font-bold text-emerald-600">
                  ${booking.totalPrice.toLocaleString()}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-navy-400 transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </div>
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-navy-100 px-5 py-4">
                    <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <p className="font-medium text-navy-400">Traveler</p>
                        <p className="text-navy-800">
                          {booking.travelerName}
                        </p>
                      </div>
                      <div>
                        <p className="font-medium text-navy-400">Email</p>
                        <p className="text-navy-800">
                          {booking.travelerEmail}
                        </p>
                      </div>
                      <div>
                        <p className="font-medium text-navy-400">
                          Nationality
                        </p>
                        <p className="text-navy-800">{booking.nationality}</p>
                      </div>
                      {booking.passportNo && (
                        <div>
                          <p className="font-medium text-navy-400">Passport</p>
                          <p className="text-navy-800">
                            {booking.passportNo}
                          </p>
                        </div>
                      )}
                      {booking.emergencyContact && (
                        <div>
                          <p className="font-medium text-navy-400">
                            Emergency Contact
                          </p>
                          <p className="text-navy-800">
                            {booking.emergencyContact}
                          </p>
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-navy-400">Duration</p>
                        <p className="text-navy-800">
                          {booking.trek.duration} days
                        </p>
                      </div>
                      <div>
                        <p className="font-medium text-navy-400">Difficulty</p>
                        <p className="text-navy-800">
                          {booking.trek.difficulty}
                        </p>
                      </div>
                      <div>
                        <p className="font-medium text-navy-400">Booked on</p>
                        <p className="text-navy-800">
                          {formatDate(booking.createdAt)}
                        </p>
                      </div>
                    </div>
                    {booking.addOns && booking.addOns.length > 0 && (
                      <div className="mt-4 border-t border-navy-100 pt-4">
                        <p className="mb-2 font-medium text-navy-400 text-sm">
                          Add-ons
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {booking.addOns.map((a, i) => (
                            <span
                              key={i}
                              className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700"
                            >
                              {a.name} &mdash; ${a.price}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="mt-4 flex justify-end">
                      <Link
                        href={`/treks/${booking.trek.slug}`}
                        className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
                      >
                        View trek details
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ================================================================== */
/*  Saved Treks Tab                                                   */
/* ================================================================== */

function SavedTreksTab() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("hu-saved-treks");
      if (stored) setSavedSlugs(JSON.parse(stored));
    } catch {
      /* ignore */
    }
  }, []);

  const savedTreks = treksData.filter((t) => savedSlugs.includes(t.slug));

  if (savedTreks.length === 0) {
    return (
      <div className="rounded-2xl border border-navy-100 bg-white p-12 text-center shadow-sm">
        <Heart size={48} className="mx-auto text-navy-300" />
        <h3 className="mt-4 text-lg font-semibold text-navy-900">
          No saved treks yet
        </h3>
        <p className="mt-2 text-navy-500">
          Start exploring and save treks you love to plan your next adventure!
        </p>
        <Link
          href="/treks"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          Explore Treks
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {savedTreks.map((trek, i) => (
        <TrekCard key={trek.slug} trek={trek} index={i} />
      ))}
    </div>
  );
}

/* ================================================================== */
/*  Profile Tab                                                       */
/* ================================================================== */

function ProfileTab({
  user,
}: {
  user: { id: string; name: string; email: string; nationality?: string | null; phone?: string | null };
}) {
  const [name, setName] = useState(user.name);
  const [email] = useState(user.email);
  const [nationality, setNationality] = useState(user.nationality || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const COUNTRIES = [
    "Australia", "Brazil", "Canada", "China", "France", "Germany",
    "India", "Indonesia", "Italy", "Japan", "Mexico", "Nepal",
    "Netherlands", "New Zealand", "South Korea", "Spain",
    "Thailand", "United Kingdom", "United States", "Other",
  ];

  const handleSave = useCallback(async () => {
    setSaving(true);
    setSaved(false);
    // In a real app, this would call an API endpoint
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }, []);

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-navy-900 placeholder:text-navy-300 transition-all focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none";

  return (
    <div className="space-y-8">
      {/* Personal info */}
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-navy-900">
          Personal Information
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              Full name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              Email
            </label>
            <input
              value={email}
              disabled
              className={`${inputClass} bg-navy-50 text-navy-400 cursor-not-allowed`}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              Nationality
            </label>
            <select
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              className={inputClass}
            >
              <option value="">Select country</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              Phone
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
          >
            {saving ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            Save Changes
          </button>
          {saved && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm font-medium text-emerald-600"
            >
              Changes saved!
            </motion.span>
          )}
        </div>
      </div>

      {/* Change password */}
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-navy-900">Change Password</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              Current password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              New password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              Confirm new password
            </label>
            <input
              type="password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              placeholder="Re-enter new password"
              className={inputClass}
            />
          </div>
        </div>
        <button className="mt-6 rounded-full border border-navy-200 bg-white px-6 py-2.5 text-sm font-semibold text-navy-700 transition-all hover:bg-navy-50 cursor-pointer">
          Update Password
        </button>
      </div>
    </div>
  );
}
