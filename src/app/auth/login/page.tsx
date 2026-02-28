"use client";

import { Suspense, useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Mountain, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function LoginPage() {
  return (
    <Suspense>
      <LoginPageInner />
    </Suspense>
  );
}

function LoginPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = searchParams.get("redirect") || "/";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email, password);
      router.push(redirectTo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left - Image */}
      <div className="relative hidden w-1/2 lg:block">
        <Image
          src="https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=1200&q=80"
          alt="Himalayan mountains at sunrise"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 to-navy-900/50" />
        <div className="absolute inset-0 flex flex-col items-start justify-end p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h2 className="font-display text-4xl font-bold leading-tight text-white">
              Your next adventure
              <br />
              <span className="text-gold-500">starts here.</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-white/70">
              Sign in to manage your bookings, save your favorite treks, and
              access exclusive expedition updates.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex w-full items-center justify-center bg-cream-50 px-6 py-12 lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Logo/brand */}
          <Link href="/" className="mb-10 inline-flex items-center gap-2.5">
            <Mountain size={28} className="text-gold-500" />
            <span className="font-display text-xl font-bold text-navy-900">
              HIMALAYAN{" "}
              <span className="font-normal text-gold-500">Utopia</span>
            </span>
          </Link>

          <h1 className="font-display text-3xl font-bold text-navy-900">
            Welcome back
          </h1>
          <p className="mt-2 text-navy-500">
            Sign in to your account to continue your journey.
          </p>
          <div className="mt-3 h-[2px] w-12 bg-gradient-to-r from-gold-500 to-transparent" />

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-navy-700"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"
                />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-navy-200 bg-white py-3 pl-11 pr-4 text-navy-900 placeholder:text-navy-300 transition-all focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-navy-700"
                >
                  Password
                </label>
                <button
                  type="button"
                  className="text-sm font-medium text-gold-500 transition-colors hover:text-gold-400"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"
                />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-navy-200 bg-white py-3 pl-11 pr-12 text-navy-900 placeholder:text-navy-300 transition-all focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400 transition-colors hover:text-navy-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-700 hover:shadow-emerald-600/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-navy-200" />
            <span className="text-xs font-medium uppercase tracking-wider text-navy-400">
              or
            </span>
            <div className="h-[1px] flex-1 bg-navy-200" />
          </div>

          {/* Register link */}
          <p className="text-center text-sm text-navy-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/register"
              className="font-semibold text-gold-500 transition-colors hover:text-gold-400"
            >
              Create one
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
