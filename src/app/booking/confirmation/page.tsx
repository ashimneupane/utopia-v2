"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Mountain, Loader2, Download } from "lucide-react";
import Container from "@/components/ui/Container";

export default function BookingConfirmationPage() {
  return (
    <Suspense>
      <ConfirmationPageInner />
    </Suspense>
  );
}

interface SessionData {
  customerEmail: string;
  trekName: string;
  amount: number;
  bookingRef: string;
}

function ConfirmationPageInner() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const trekSlug = searchParams.get("trek");
  const ref = searchParams.get("ref");

  const [loading, setLoading] = useState(!!sessionId);
  const [sessionData, setSessionData] = useState<SessionData | null>(null);

  useEffect(() => {
    if (!sessionId) return;

    fetch(`/api/checkout/verify?session_id=${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "paid") {
          setSessionData({
            customerEmail: data.customerEmail,
            trekName: data.trekName,
            amount: data.amount,
            bookingRef: data.bookingRef,
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [sessionId]);

  const bookingRef = sessionData?.bookingRef || ref || "HU-XXXXXX";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream-50 pt-20">
        <div className="text-center">
          <Loader2 size={36} className="mx-auto animate-spin text-gold-500" />
          <p className="mt-4 text-navy-500">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-cream-50 pt-24 pb-16">
      {/* Confetti dots */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-2 w-2 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              backgroundColor: [
                "#059669",
                "#f59e0b",
                "#d97706",
                "#0f172a",
                "#34d399",
                "#fbbf24",
              ][i % 6],
            }}
            initial={{ top: "-5%", opacity: 1, scale: 1 }}
            animate={{
              top: `${60 + Math.random() * 40}%`,
              opacity: 0,
              scale: 0,
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 1.5,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      <Container>
        <div className="mx-auto max-w-lg text-center">
          {/* Success icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
            >
              <CheckCircle size={48} className="text-emerald-600" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <h1 className="mt-8 text-3xl font-bold text-navy-900 sm:text-4xl">
              {sessionId ? "Payment Successful!" : "Booking Confirmed!"}
            </h1>
            <p className="mt-3 text-lg text-navy-500">
              Your Himalayan adventure is officially booked. We&apos;re thrilled
              to have you join us!
            </p>
          </motion.div>

          {/* Booking reference card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-8 rounded-2xl border border-navy-100 bg-white p-6 shadow-md"
          >
            <div className="flex items-center justify-center gap-2 text-sm text-navy-500">
              <Mountain size={16} className="text-emerald-600" />
              Booking Reference
            </div>
            <p className="mt-2 text-2xl font-bold tracking-wider text-navy-900">
              {bookingRef.slice(0, 8).toUpperCase()}
            </p>
            {sessionData && (
              <div className="mt-4 space-y-1 border-t border-navy-100 pt-4 text-sm text-navy-500">
                {sessionData.trekName && (
                  <p>
                    Trek: <span className="font-medium text-navy-700">{sessionData.trekName}</span>
                  </p>
                )}
                {sessionData.amount > 0 && (
                  <p>
                    Amount paid: <span className="font-medium text-emerald-600">${(sessionData.amount / 100).toLocaleString()}</span>
                  </p>
                )}
              </div>
            )}
            <p className="mt-3 text-sm text-navy-400">
              A confirmation email has been sent to{" "}
              {sessionData?.customerEmail ? (
                <span className="font-medium text-navy-600">{sessionData.customerEmail}</span>
              ) : (
                "your registered email address"
              )}
              . Please save your booking reference for future inquiries.
            </p>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
          >
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-700"
            >
              View My Bookings
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/treks"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-200 bg-white px-6 py-3 font-semibold text-navy-700 transition-all hover:bg-navy-50"
            >
              Browse More Treks
            </Link>
            {sessionId && (
              <a
                href={`/api/invoice?session_id=${sessionId}`}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-6 py-3 font-semibold text-gold-500 transition-all hover:bg-gold-500/20"
              >
                <Download size={16} />
                Download Invoice
              </a>
            )}
          </motion.div>

          {/* Extra info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-10 rounded-2xl bg-amber-50 p-6 text-left"
          >
            <h3 className="font-semibold text-amber-800">What happens next?</h3>
            <ul className="mt-3 space-y-2 text-sm text-amber-700">
              <li className="flex gap-2">
                <span className="font-bold text-amber-600">1.</span>
                You will receive a detailed confirmation email within 24 hours.
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-amber-600">2.</span>
                Our team will contact you 2 weeks before departure with a
                preparation guide.
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-amber-600">3.</span>
                Join our pre-trek briefing call to meet your guide and fellow
                trekkers.
              </li>
            </ul>
          </motion.div>

          {trekSlug && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="mt-6"
            >
              <Link
                href={`/treks/${trekSlug}`}
                className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                View trek details
              </Link>
            </motion.div>
          )}
        </div>
      </Container>
    </div>
  );
}
