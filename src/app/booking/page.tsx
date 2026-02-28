"use client";

import { Suspense, useState, useEffect, useMemo, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Users,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  Mountain,
  Minus,
  Plus,
  PackagePlus,
  UserCheck,
  ClipboardCheck,
  AlertCircle,
  Backpack,
  ShieldCheck,
  Car,
  Compass,
  HardHat,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import Container from "@/components/ui/Container";

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

interface DepartureDate {
  id: string;
  date: string;
  availableSpots: number;
  status: string;
}

interface TrekDetail {
  id: string;
  slug: string;
  name: string;
  heroImage: string;
  price: number;
  duration: number;
  difficulty: string;
  region: string;
  groupSizeMin: number;
  groupSizeMax: number;
  departureDates: DepartureDate[];
}

interface AddOn {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
  icon: React.ReactNode;
}

const COUNTRIES = [
  "Australia",
  "Brazil",
  "Canada",
  "China",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Mexico",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "South Korea",
  "Spain",
  "Thailand",
  "United Kingdom",
  "United States",
  "Other",
];

const ADD_ONS: AddOn[] = [
  {
    id: "extra-porter",
    name: "Extra Porter",
    price: 15,
    unit: "/day",
    description:
      "An additional porter to carry your gear so you can trek lighter.",
    icon: <Backpack size={22} />,
  },
  {
    id: "private-guide",
    name: "Private Guide",
    price: 50,
    unit: "/day",
    description:
      "A dedicated personal guide for a more tailored trekking experience.",
    icon: <Compass size={22} />,
  },
  {
    id: "equipment-rental",
    name: "Equipment Rental",
    price: 30,
    unit: "",
    description:
      "Full trekking gear including sleeping bag, poles, and down jacket.",
    icon: <HardHat size={22} />,
  },
  {
    id: "airport-pickup",
    name: "Airport Pickup",
    price: 25,
    unit: "",
    description:
      "Comfortable private transfer from Tribhuvan International Airport.",
    icon: <Car size={22} />,
  },
  {
    id: "travel-insurance",
    name: "Travel Insurance",
    price: 45,
    unit: "",
    description:
      "Comprehensive coverage including helicopter rescue and medical evacuation.",
    icon: <ShieldCheck size={22} />,
  },
];

const STEPS = [
  { label: "Date & Group", icon: CalendarDays },
  { label: "Traveler Info", icon: UserCheck },
  { label: "Add-ons", icon: PackagePlus },
  { label: "Review", icon: ClipboardCheck },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function BookingPage() {
  return (
    <Suspense>
      <BookingPageInner />
    </Suspense>
  );
}

function BookingPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const trekSlug = searchParams.get("trek");

  const [trek, setTrek] = useState<TrekDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  // Step 1
  const [selectedDate, setSelectedDate] = useState<DepartureDate | null>(null);
  const [groupSize, setGroupSize] = useState(2);

  // Step 2
  const [travelerName, setTravelerName] = useState("");
  const [travelerEmail, setTravelerEmail] = useState("");
  const [nationality, setNationality] = useState("");
  const [passportNo, setPassportNo] = useState("");
  const [phone, setPhone] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Step 3
  const [selectedAddOns, setSelectedAddOns] = useState<Set<string>>(new Set());

  // Step 4
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  /* Fetch trek data */
  useEffect(() => {
    if (!trekSlug) {
      setError("No trek specified. Please select a trek first.");
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const res = await fetch(`/api/treks/${trekSlug}`);
        if (!res.ok) throw new Error("Trek not found");
        const data = await res.json();
        setTrek(data);
        setGroupSize(data.groupSizeMin);
      } catch {
        setError("Could not load trek details. Please try again.");
      } finally {
        setLoading(false);
      }
    })();
  }, [trekSlug]);

  /* Pre-fill from user */
  useEffect(() => {
    if (user) {
      setTravelerName(user.name || "");
      setTravelerEmail(user.email || "");
      setNationality(user.nationality || "");
      setPhone(user.phone || "");
    }
  }, [user]);

  /* Guest booking allowed — no auth redirect needed */

  /* Price calculations */
  const addOnTotal = useMemo(() => {
    if (!trek) return 0;
    let total = 0;
    selectedAddOns.forEach((id) => {
      const addon = ADD_ONS.find((a) => a.id === id);
      if (addon) {
        total += addon.unit === "/day" ? addon.price * trek.duration : addon.price;
      }
    });
    return total;
  }, [selectedAddOns, trek]);

  const baseTotal = trek ? trek.price * groupSize : 0;
  const grandTotal = baseTotal + addOnTotal;

  /* Navigation */
  const goNext = () => {
    if (step === 0 && !selectedDate) return;
    if (step === 1 && !validateStep2()) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, 3));
  };
  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!travelerName.trim()) errs.travelerName = "Full name is required.";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(travelerEmail))
      errs.travelerEmail = "Valid email is required.";
    if (!nationality) errs.nationality = "Please select a nationality.";
    if (!phone.trim()) errs.phone = "Phone number is required.";
    if (!emergencyName.trim())
      errs.emergencyName = "Emergency contact name is required.";
    if (!emergencyPhone.trim())
      errs.emergencyPhone = "Emergency contact phone is required.";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!agreedTerms || !trek || !selectedDate || !user) return;
    setSubmitting(true);
    setSubmitError("");

    const addOnsPayload = ADD_ONS.filter((a) => selectedAddOns.has(a.id)).map(
      (a) => ({
        name: a.name,
        price: a.unit === "/day" ? a.price * trek.duration : a.price,
      })
    );

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trekId: trek.id,
          departureDateId: selectedDate.id,
          groupSize,
          travelerName,
          travelerEmail,
          nationality,
          passportNo,
          emergencyContact: `${emergencyName} - ${emergencyPhone}`,
          addOns: addOnsPayload.length > 0 ? addOnsPayload : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Booking failed");
      router.push(
        `/booking/confirmation?ref=${data.id}&trek=${trek.slug}`
      );
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------------------------------------------------------- */
  /*  Render                                                          */
  /* ---------------------------------------------------------------- */

  if (authLoading || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 pt-20">
        <Loader2 size={36} className="animate-spin text-gold-500" />
      </div>
    );
  }

  if (error || !trek) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-navy-950 pt-20">
        <AlertCircle size={48} className="text-red-500" />
        <p className="text-lg text-navy-300">{error || "Trek not found."}</p>
        <Link
          href="/treks"
          className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-navy-900 transition hover:bg-gold-400"
        >
          Browse Treks
        </Link>
      </div>
    );
  }

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <div className="min-h-screen bg-cream-50 pt-24 pb-16">
      <Container>
        {/* Progress bar — gold numbered circles with gold connecting lines */}
        <div className="mx-auto mb-12 max-w-2xl">
          <div className="flex items-center justify-between">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const done = i < step;
              const active = i === step;
              return (
                <div key={s.label} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        done
                          ? "border-gold-500 bg-gold-500 text-navy-900"
                          : active
                          ? "border-gold-500 bg-navy-900 text-gold-500 shadow-lg shadow-gold-500/20"
                          : "border-navy-200 bg-white text-navy-400"
                      }`}
                    >
                      {done ? <Check size={18} /> : <Icon size={18} />}
                    </div>
                    <span
                      className={`hidden text-xs font-medium sm:block ${
                        done || active ? "text-gold-500" : "text-navy-400"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      className={`mx-2 h-0.5 flex-1 rounded-full transition-colors duration-300 ${
                        i < step ? "bg-gold-500" : "bg-navy-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main layout */}
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left: steps */}
          <div className="flex-1 lg:max-w-[70%]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                {step === 0 && (
                  <Step1DateGroup
                    trek={trek}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                    groupSize={groupSize}
                    setGroupSize={setGroupSize}
                    formatDate={formatDate}
                  />
                )}
                {step === 1 && (
                  <Step2TravelerDetails
                    travelerName={travelerName}
                    setTravelerName={setTravelerName}
                    travelerEmail={travelerEmail}
                    setTravelerEmail={setTravelerEmail}
                    nationality={nationality}
                    setNationality={setNationality}
                    passportNo={passportNo}
                    setPassportNo={setPassportNo}
                    phone={phone}
                    setPhone={setPhone}
                    emergencyName={emergencyName}
                    setEmergencyName={setEmergencyName}
                    emergencyPhone={emergencyPhone}
                    setEmergencyPhone={setEmergencyPhone}
                    errors={formErrors}
                  />
                )}
                {step === 2 && (
                  <Step3AddOns
                    trek={trek}
                    addOns={ADD_ONS}
                    selected={selectedAddOns}
                    toggle={toggleAddOn}
                  />
                )}
                {step === 3 && (
                  <Step4Review
                    trek={trek}
                    selectedDate={selectedDate!}
                    groupSize={groupSize}
                    travelerName={travelerName}
                    travelerEmail={travelerEmail}
                    nationality={nationality}
                    passportNo={passportNo}
                    phone={phone}
                    emergencyName={emergencyName}
                    emergencyPhone={emergencyPhone}
                    selectedAddOns={selectedAddOns}
                    addOns={ADD_ONS}
                    baseTotal={baseTotal}
                    addOnTotal={addOnTotal}
                    grandTotal={grandTotal}
                    agreedTerms={agreedTerms}
                    setAgreedTerms={setAgreedTerms}
                    submitting={submitting}
                    submitError={submitError}
                    formatDate={formatDate}
                    onSubmit={handleSubmit}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Nav buttons */}
            {step < 3 && (
              <div className="mt-8 flex items-center justify-between">
                <button
                  onClick={goBack}
                  disabled={step === 0}
                  className="flex cursor-pointer items-center gap-2 rounded-full border border-navy-200 bg-white px-6 py-3 text-sm font-medium text-navy-700 transition-all hover:bg-navy-50 disabled:pointer-events-none disabled:opacity-0"
                >
                  <ChevronLeft size={16} /> Back
                </button>
                <button
                  onClick={goNext}
                  disabled={step === 0 && !selectedDate}
                  className="flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400 hover:shadow-gold-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Right: Summary card — dark navy-900 with gold accents */}
          <div className="lg:w-[30%]">
            <div className="sticky top-28 rounded-2xl border border-white/5 bg-navy-900 p-6 shadow-xl">
              <div className="relative mb-4 h-40 overflow-hidden rounded-xl">
                <Image
                  src={trek.heroImage}
                  alt={trek.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {trek.name}
              </h3>
              <p className="mt-1 text-sm text-navy-300">
                {trek.duration} days &middot; {trek.difficulty} &middot;{" "}
                {trek.region}
              </p>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-5">
                <div className="flex justify-between text-sm">
                  <span className="text-navy-400">
                    Base price ({groupSize}{" "}
                    {groupSize === 1 ? "person" : "people"})
                  </span>
                  <span className="font-medium text-navy-200">
                    ${baseTotal.toLocaleString()}
                  </span>
                </div>
                {addOnTotal > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-navy-400">Add-ons</span>
                    <span className="font-medium text-navy-200">
                      ${addOnTotal.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-white/10 pt-3 text-base">
                  <span className="font-semibold text-white">Total</span>
                  <span className="font-bold text-gold-500">
                    ${grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {selectedDate && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-gold-500/20 bg-gold-500/10 px-4 py-3 text-sm text-gold-400">
                  <CalendarDays size={16} />
                  {formatDate(selectedDate.date)}
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

/* ================================================================== */
/*  Step 1: Date & Group                                              */
/* ================================================================== */

function Step1DateGroup({
  trek,
  selectedDate,
  setSelectedDate,
  groupSize,
  setGroupSize,
  formatDate,
}: {
  trek: TrekDetail;
  selectedDate: DepartureDate | null;
  setSelectedDate: (d: DepartureDate) => void;
  groupSize: number;
  setGroupSize: (n: number) => void;
  formatDate: (d: string) => string;
}) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-md sm:p-8">
      <h2 className="font-display text-2xl font-bold text-navy-900">
        Select departure date
      </h2>
      <p className="mt-1 text-navy-500">
        Choose your preferred date and group size.
      </p>

      {/* Date cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {trek.departureDates.map((dd) => {
          const selected = selectedDate?.id === dd.id;
          return (
            <button
              key={dd.id}
              onClick={() => setSelectedDate(dd)}
              className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 text-left transition-all ${
                selected
                  ? "border-gold-500 bg-gold-500/5 ring-2 ring-gold-500/20"
                  : "border-navy-100 bg-white hover:border-gold-300"
              }`}
            >
              <div>
                <p className="font-semibold text-navy-900">
                  {formatDate(dd.date)}
                </p>
                <p className="mt-0.5 text-sm text-navy-500">
                  {dd.availableSpots} spots left
                </p>
              </div>
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all ${
                  selected
                    ? "border-gold-500 bg-gold-500 text-navy-900"
                    : "border-navy-300"
                }`}
              >
                {selected && <Check size={14} />}
              </div>
            </button>
          );
        })}
      </div>

      {trek.departureDates.length === 0 && (
        <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-700">
          No departure dates available at the moment. Please check back later.
        </div>
      )}

      {/* Group size */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-navy-900">Group size</h3>
        <p className="text-sm text-navy-500">
          Min {trek.groupSizeMin} &ndash; Max {trek.groupSizeMax} travelers
        </p>
        <div className="mt-4 flex items-center gap-4">
          <button
            onClick={() =>
              setGroupSize(Math.max(trek.groupSizeMin, groupSize - 1))
            }
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-navy-200 text-navy-600 transition hover:border-gold-500 hover:bg-gold-500/5 hover:text-gold-500"
          >
            <Minus size={18} />
          </button>
          <div className="flex items-center gap-2">
            <Users size={20} className="text-gold-500" />
            <span className="text-2xl font-bold text-navy-900">
              {groupSize}
            </span>
          </div>
          <button
            onClick={() =>
              setGroupSize(Math.min(trek.groupSizeMax, groupSize + 1))
            }
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-navy-200 text-navy-600 transition hover:border-gold-500 hover:bg-gold-500/5 hover:text-gold-500"
          >
            <Plus size={18} />
          </button>
        </div>
        <p className="mt-3 text-sm text-navy-500">
          ${trek.price.toLocaleString()} &times; {groupSize} ={" "}
          <span className="font-semibold text-gold-500">
            ${(trek.price * groupSize).toLocaleString()}
          </span>
        </p>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Step 2: Traveler Details                                          */
/* ================================================================== */

function Step2TravelerDetails({
  travelerName,
  setTravelerName,
  travelerEmail,
  setTravelerEmail,
  nationality,
  setNationality,
  passportNo,
  setPassportNo,
  phone,
  setPhone,
  emergencyName,
  setEmergencyName,
  emergencyPhone,
  setEmergencyPhone,
  errors,
}: {
  travelerName: string;
  setTravelerName: (v: string) => void;
  travelerEmail: string;
  setTravelerEmail: (v: string) => void;
  nationality: string;
  setNationality: (v: string) => void;
  passportNo: string;
  setPassportNo: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  emergencyName: string;
  setEmergencyName: (v: string) => void;
  emergencyPhone: string;
  setEmergencyPhone: (v: string) => void;
  errors: Record<string, string>;
}) {
  const inputClass = (field: string) =>
    `w-full rounded-xl border bg-white py-3 px-4 text-navy-900 placeholder:text-navy-300 transition-all focus:ring-2 focus:outline-none ${
      errors[field]
        ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
        : "border-navy-200 focus:border-gold-500 focus:ring-gold-500/20"
    }`;

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-md sm:p-8">
      <h2 className="font-display text-2xl font-bold text-navy-900">
        Traveler details
      </h2>
      <p className="mt-1 text-navy-500">
        Enter the primary traveler&apos;s information.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            value={travelerName}
            onChange={(e) => setTravelerName(e.target.value)}
            placeholder="John Doe"
            className={inputClass("travelerName")}
          />
          {errors.travelerName && (
            <p className="mt-1 text-xs text-red-600">{errors.travelerName}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={travelerEmail}
            onChange={(e) => setTravelerEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass("travelerEmail")}
          />
          {errors.travelerEmail && (
            <p className="mt-1 text-xs text-red-600">{errors.travelerEmail}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Nationality <span className="text-red-500">*</span>
          </label>
          <select
            value={nationality}
            onChange={(e) => setNationality(e.target.value)}
            className={inputClass("nationality")}
          >
            <option value="">Select country</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.nationality && (
            <p className="mt-1 text-xs text-red-600">{errors.nationality}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Passport number
          </label>
          <input
            value={passportNo}
            onChange={(e) => setPassportNo(e.target.value)}
            placeholder="AB1234567"
            className={inputClass("passportNo")}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 234 567 8900"
            className={inputClass("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-navy-900">
          Emergency contact
        </h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              Contact name <span className="text-red-500">*</span>
            </label>
            <input
              value={emergencyName}
              onChange={(e) => setEmergencyName(e.target.value)}
              placeholder="Jane Doe"
              className={inputClass("emergencyName")}
            />
            {errors.emergencyName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.emergencyName}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-navy-700">
              Contact phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={emergencyPhone}
              onChange={(e) => setEmergencyPhone(e.target.value)}
              placeholder="+1 234 567 8900"
              className={inputClass("emergencyPhone")}
            />
            {errors.emergencyPhone && (
              <p className="mt-1 text-xs text-red-600">
                {errors.emergencyPhone}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Step 3: Add-ons                                                   */
/* ================================================================== */

function Step3AddOns({
  trek,
  addOns,
  selected,
  toggle,
}: {
  trek: TrekDetail;
  addOns: AddOn[];
  selected: Set<string>;
  toggle: (id: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-md sm:p-8">
      <h2 className="font-display text-2xl font-bold text-navy-900">
        Enhance your experience
      </h2>
      <p className="mt-1 text-navy-500">
        Optional add-ons to make your trek even better.
      </p>

      <div className="mt-6 space-y-3">
        {addOns.map((addon) => {
          const isSelected = selected.has(addon.id);
          const totalPrice =
            addon.unit === "/day" ? addon.price * trek.duration : addon.price;
          return (
            <button
              key={addon.id}
              onClick={() => toggle(addon.id)}
              className={`flex w-full cursor-pointer items-center gap-4 rounded-xl border-2 p-4 text-left transition-all ${
                isSelected
                  ? "border-gold-500 bg-navy-900 ring-2 ring-gold-500/20"
                  : "border-navy-100 bg-white hover:border-gold-300"
              }`}
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                  isSelected
                    ? "bg-gold-500 text-navy-900"
                    : "bg-navy-100 text-navy-500"
                }`}
              >
                {addon.icon}
              </div>
              <div className="flex-1">
                <p
                  className={`font-semibold ${
                    isSelected ? "text-white" : "text-navy-900"
                  }`}
                >
                  {addon.name}
                </p>
                <p
                  className={`mt-0.5 text-sm ${
                    isSelected ? "text-navy-300" : "text-navy-500"
                  }`}
                >
                  {addon.description}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p
                  className={`font-bold ${
                    isSelected ? "text-gold-500" : "text-navy-900"
                  }`}
                >
                  ${addon.price}
                  {addon.unit}
                </p>
                {addon.unit === "/day" && (
                  <p
                    className={`text-xs ${
                      isSelected ? "text-navy-400" : "text-navy-400"
                    }`}
                  >
                    ${totalPrice} total
                  </p>
                )}
              </div>
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                  isSelected
                    ? "border-gold-500 bg-gold-500 text-navy-900"
                    : "border-navy-300"
                }`}
              >
                {isSelected && <Check size={14} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Step 4: Review & Confirm                                          */
/* ================================================================== */

function Step4Review({
  trek,
  selectedDate,
  groupSize,
  travelerName,
  travelerEmail,
  nationality,
  passportNo,
  phone,
  emergencyName,
  emergencyPhone,
  selectedAddOns,
  addOns,
  baseTotal,
  addOnTotal,
  grandTotal,
  agreedTerms,
  setAgreedTerms,
  submitting,
  submitError,
  formatDate,
  onSubmit,
}: {
  trek: TrekDetail;
  selectedDate: DepartureDate;
  groupSize: number;
  travelerName: string;
  travelerEmail: string;
  nationality: string;
  passportNo: string;
  phone: string;
  emergencyName: string;
  emergencyPhone: string;
  selectedAddOns: Set<string>;
  addOns: AddOn[];
  baseTotal: number;
  addOnTotal: number;
  grandTotal: number;
  agreedTerms: boolean;
  setAgreedTerms: (v: boolean) => void;
  submitting: boolean;
  submitError: string;
  formatDate: (d: string) => string;
  onSubmit: (e: FormEvent) => void;
}) {
  const chosenAddOns = addOns.filter((a) => selectedAddOns.has(a.id));

  return (
    <form onSubmit={onSubmit}>
      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-md sm:p-8">
        <h2 className="font-display text-2xl font-bold text-navy-900">
          Review your booking
        </h2>
        <p className="mt-1 text-navy-500">
          Please review all details before confirming.
        </p>

        {/* Trek info */}
        <div className="mt-6 rounded-xl border border-white/5 bg-navy-900 p-4">
          <h3 className="font-semibold text-white">{trek.name}</h3>
          <div className="mt-2 grid gap-2 text-sm text-navy-300 sm:grid-cols-2">
            <p>
              <span className="font-medium text-gold-400">Date:</span>{" "}
              {formatDate(selectedDate.date)}
            </p>
            <p>
              <span className="font-medium text-gold-400">Duration:</span>{" "}
              {trek.duration} days
            </p>
            <p>
              <span className="font-medium text-gold-400">Group size:</span>{" "}
              {groupSize}
            </p>
            <p>
              <span className="font-medium text-gold-400">Difficulty:</span>{" "}
              {trek.difficulty}
            </p>
          </div>
        </div>

        {/* Traveler info */}
        <div className="mt-5 rounded-xl border border-white/5 bg-navy-900 p-4">
          <h3 className="font-semibold text-white">Primary traveler</h3>
          <div className="mt-2 grid gap-2 text-sm text-navy-300 sm:grid-cols-2">
            <p>
              <span className="font-medium text-gold-400">Name:</span>{" "}
              {travelerName}
            </p>
            <p>
              <span className="font-medium text-gold-400">Email:</span>{" "}
              {travelerEmail}
            </p>
            <p>
              <span className="font-medium text-gold-400">Nationality:</span>{" "}
              {nationality}
            </p>
            <p>
              <span className="font-medium text-gold-400">Phone:</span> {phone}
            </p>
            {passportNo && (
              <p>
                <span className="font-medium text-gold-400">Passport:</span>{" "}
                {passportNo}
              </p>
            )}
            <p>
              <span className="font-medium text-gold-400">Emergency:</span>{" "}
              {emergencyName} ({emergencyPhone})
            </p>
          </div>
        </div>

        {/* Add-ons */}
        {chosenAddOns.length > 0 && (
          <div className="mt-5 rounded-xl border border-white/5 bg-navy-900 p-4">
            <h3 className="font-semibold text-white">Add-ons</h3>
            <ul className="mt-2 space-y-1 text-sm text-navy-300">
              {chosenAddOns.map((a) => (
                <li key={a.id} className="flex justify-between">
                  <span>{a.name}</span>
                  <span className="font-medium text-gold-400">
                    $
                    {(
                      a.unit === "/day" ? a.price * trek.duration : a.price
                    ).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Price breakdown */}
        <div className="mt-5 space-y-2 border-t border-navy-100 pt-5 text-sm">
          <div className="flex justify-between">
            <span className="text-navy-500">
              Base price (${trek.price.toLocaleString()} &times; {groupSize})
            </span>
            <span className="font-medium text-navy-800">
              ${baseTotal.toLocaleString()}
            </span>
          </div>
          {addOnTotal > 0 && (
            <div className="flex justify-between">
              <span className="text-navy-500">Add-ons</span>
              <span className="font-medium text-navy-800">
                ${addOnTotal.toLocaleString()}
              </span>
            </div>
          )}
          <div className="flex justify-between border-t border-navy-100 pt-3 text-lg">
            <span className="font-bold text-navy-900">Total</span>
            <span className="font-bold text-gold-500">
              ${grandTotal.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Terms */}
        <label className="mt-6 flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={agreedTerms}
            onChange={(e) => setAgreedTerms(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-navy-300 text-gold-500 focus:ring-gold-500"
          />
          <span className="text-sm text-navy-600">
            I agree to the{" "}
            <span className="font-medium text-gold-500">
              Terms & Conditions
            </span>{" "}
            and{" "}
            <span className="font-medium text-gold-500">
              Cancellation Policy
            </span>
            .
          </span>
        </label>

        {submitError && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={!agreedTerms || submitting}
          className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gold-500 py-4 text-base font-bold text-navy-900 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400 hover:shadow-gold-500/30 disabled:cursor-not-allowed disabled:opacity-50 animate-pulse-glow"
        >
          {submitting ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Check size={20} />
              Confirm Booking &mdash; ${grandTotal.toLocaleString()}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
