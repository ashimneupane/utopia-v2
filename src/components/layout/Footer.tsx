"use client";

import Link from "next/link";
import {
  Mountain,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/ui/Container";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/treks", label: "All Treks" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

const popularTreks = [
  { href: "/treks/everest-base-camp", label: "Everest Base Camp" },
  { href: "/treks/annapurna-base-camp", label: "Annapurna Base Camp" },
  { href: "/treks/mardi-himal", label: "Mardi Himal" },
  { href: "/treks/ghorepani-poon-hill", label: "Poon Hill" },
  { href: "/treks/langtang-valley", label: "Langtang Valley" },
];

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-400">
      {/* Top section with logo */}
      <div className="border-b border-navy-800/50">
        <Container className="flex flex-col items-center py-12 text-center">
          <Link href="/" className="group inline-flex items-center gap-3">
            <Mountain
              size={28}
              className="text-gold-500 transition-colors group-hover:text-gold-400"
            />
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold tracking-wide text-white">
                HIMALAYAN
              </span>
              <span className="font-body text-sm font-light uppercase tracking-[0.25em] text-white/50">
                Utopia
              </span>
            </div>
          </Link>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-navy-400">
            Curated Himalayan expeditions for the modern explorer. Crafted with
            decades of mountain expertise and a deep respect for the peaks.
          </p>
        </Container>
      </div>

      {/* Main footer grid */}
      <Container className="py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm transition-colors hover:text-gold-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Treks */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
              Popular Treks
            </h4>
            <ul className="mt-5 space-y-3">
              {popularTreks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm transition-colors hover:text-gold-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
              Contact
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={15}
                  className="mt-0.5 shrink-0 text-gold-500/60"
                />
                Thamel, Kathmandu, Nepal
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0 text-gold-500/60" />
                +977-1-4123456
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 text-gold-500/60" />
                info@himalayanutopia.com
              </li>
            </ul>

            {/* Social Icons */}
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/20 text-gold-500/60 transition-all hover:border-gold-500 hover:bg-gold-500/10 hover:text-gold-500"
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
              Newsletter
            </h4>
            <p className="mt-5 text-sm leading-relaxed">
              Receive trail dispatches, expedition updates, and exclusive offers
              from the Himalayas.
            </p>
            <form
              className="mt-4 flex"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-l-lg border border-navy-700 bg-navy-800/50 px-4 py-2.5 text-sm text-white placeholder-navy-500 outline-none transition-colors focus:border-gold-500"
              />
              <button
                type="submit"
                className="flex items-center rounded-r-lg bg-gold-500 px-4 font-medium text-navy-950 transition-colors hover:bg-gold-400 cursor-pointer"
                aria-label="Subscribe"
              >
                <span className="mr-1.5 hidden text-xs font-semibold uppercase tracking-wider sm:inline lg:hidden xl:inline">
                  Subscribe
                </span>
                <ArrowRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-navy-800/50">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-navy-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Himalayan Utopia. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="transition-colors hover:text-gold-500"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="transition-colors hover:text-gold-500"
            >
              Terms of Service
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
