"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Mountain,
  UserCircle,
  LayoutDashboard,
  CalendarDays,
  LogOut,
  ChevronDown,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { useAuth } from "@/lib/AuthContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/treks", label: "Treks" },
  { href: "/about", label: "About" },
  { href: "/permits", label: "Permits" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = async () => {
    await logout();
    setDropdownOpen(false);
    router.push("/");
  };

  /* Determine visual state:
     - Homepage, not scrolled: fully transparent
     - Homepage, scrolled: glass-morphism dark tint
     - Other pages: solid dark
  */
  const transparent = isHome && !scrolled;
  const glass = isHome && scrolled;
  // const solid = !isHome;

  const headerBg = transparent
    ? "bg-transparent"
    : glass
      ? "bg-navy-950/70 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-navy-950/20"
      : "bg-navy-950 border-b border-navy-800";

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}
      >
        <Container>
          <nav className="flex h-18 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-2.5">
              <Mountain
                size={24}
                className="text-gold-500 transition-colors duration-300 group-hover:text-gold-400"
              />
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-lg font-semibold tracking-wide text-white">
                  HIMALAYAN
                </span>
                <span className="font-body text-sm font-light uppercase tracking-[0.2em] text-white/60">
                  Utopia
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                      active
                        ? "text-gold-500"
                        : "text-white/60 hover:text-gold-400"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[1px] bg-gold-500"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Auth + Mobile toggle */}
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-3 md:flex">
                {isLoading ? (
                  <div className="h-9 w-20 animate-pulse rounded-full bg-white/10" />
                ) : isAuthenticated && user ? (
                  /* Logged-in dropdown */
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="flex items-center gap-2 rounded-full px-3 py-1.5 text-white/70 transition-all hover:bg-white/10 cursor-pointer"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-950">
                        {userInitial}
                      </div>
                      <span className="max-w-[100px] truncate text-sm font-medium text-white/80">
                        {user.name?.split(" ")[0]}
                      </span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-navy-700 bg-navy-800 py-2 shadow-2xl"
                        >
                          <div className="border-b border-navy-700 px-4 py-2">
                            <p className="truncate text-sm font-semibold text-white">
                              {user.name}
                            </p>
                            <p className="truncate text-xs text-navy-400">
                              {user.email}
                            </p>
                          </div>
                          <Link
                            href="/dashboard"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-navy-300 transition-colors hover:bg-navy-700 hover:text-white"
                          >
                            <LayoutDashboard size={16} />
                            My Dashboard
                          </Link>
                          <Link
                            href="/dashboard"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-navy-300 transition-colors hover:bg-navy-700 hover:text-white"
                          >
                            <CalendarDays size={16} />
                            My Bookings
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 border-t border-navy-700 px-4 py-2.5 text-sm text-red-400 transition-colors hover:bg-red-500/10 cursor-pointer"
                          >
                            <LogOut size={16} />
                            Logout
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  /* Logged-out buttons */
                  <>
                    <Link
                      href="/auth/login"
                      className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white/60 transition-colors hover:text-white"
                    >
                      <UserCircle size={16} />
                      Sign In
                    </Link>
                    <Link
                      href="/auth/register"
                      className="rounded-full border border-gold-500 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.15em] text-gold-500 transition-all hover:bg-gold-500 hover:text-navy-950"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="rounded-lg p-2 text-white/70 transition-colors hover:bg-white/10 md:hidden"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>
        </Container>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 bg-navy-900 shadow-2xl md:hidden"
            >
              <div className="flex h-18 items-center justify-between px-6">
                <span className="font-display text-lg font-semibold text-white">
                  Menu
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-2 text-navy-400 hover:bg-navy-800"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Mobile user info */}
              {isAuthenticated && user && (
                <div className="mx-6 mb-4 flex items-center gap-3 rounded-xl bg-navy-800 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-950">
                    {userInitial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-navy-400">
                      {user.email}
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-1 px-6 py-4">
                {navLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-wider transition-colors ${
                        active
                          ? "bg-gold-500/10 text-gold-500"
                          : "text-navy-300 hover:bg-navy-800 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4 space-y-3 border-t border-navy-800 px-6 pt-6">
                {isAuthenticated && user ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-red-500/30 px-6 py-3 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 cursor-pointer"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/auth/login"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-navy-700 px-6 py-3 text-sm font-medium text-navy-300 transition-colors hover:bg-navy-800 hover:text-white"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/auth/register"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-gold-500 px-6 py-3 text-sm font-medium text-gold-500 transition-colors hover:bg-gold-500 hover:text-navy-950"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
