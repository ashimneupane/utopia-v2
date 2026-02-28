"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mountain,
  Heart,
  Shield,
  Leaf,
  Award,
  Users,
  Globe,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/ui/Container";

const values = [
  {
    title: "Passion for the Mountains",
    description:
      "Our love for the Himalayas drives everything we do. We share this passion with every trekker who joins us.",
  },
  {
    title: "Safety First",
    description:
      "Your safety is non-negotiable. Our guides carry first aid and communication equipment, and we follow strict altitude protocols.",
  },
  {
    title: "Environmental Stewardship",
    description:
      "We practice Leave No Trace, use eco-friendly supplies, and contribute to trail maintenance and reforestation.",
  },
];

const team = [
  {
    name: "Pemba Sherpa",
    role: "Founder & Lead Guide",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    bio: "Born in Namche Bazaar, Pemba has summited Everest 8 times and has over 20 years of guiding experience.",
  },
  {
    name: "Maya Gurung",
    role: "Client Relations",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    bio: "Maya is your first point of contact and ensures every detail of your trip is perfect.",
  },
  {
    name: "Dorje Lama",
    role: "Senior Trek Guide",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    bio: "A certified mountaineer and wilderness medic, Dorje specializes in high-altitude treks.",
  },
  {
    name: "Anita Tamang",
    role: "Operations Director",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    bio: "With a background in sustainable tourism, Anita ensures every trek meets our high standards.",
  },
];

const certifications = [
  { icon: Award, label: "Nepal Mountaineering Association" },
  { icon: Globe, label: "Trekking Agencies Association of Nepal" },
  { icon: Shield, label: "Nepal Tourism Board Licensed" },
  { icon: Leaf, label: "Sustainable Tourism Certified" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero — 50vh */}
      <section className="relative flex h-[50vh] min-h-[400px] items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=1920&q=80"
          alt="Mountain vista"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/50 to-transparent" />
        <Container className="relative z-10 pb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
              About Us
            </span>
            <h1 className="font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Our Story, Our Mountains
            </h1>
            <div className="mt-4 h-[2px] w-20 bg-gradient-to-r from-gold-500 to-transparent" />
          </motion.div>
        </Container>
      </section>

      {/* Story — asymmetric layout */}
      <section className="bg-cream-50 py-24">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-12">
            {/* Text left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
                Our Story
              </span>
              <h2 className="font-display mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
                Born in the Himalayas,{" "}
                <span className="text-gold-500">Built for Adventurers</span>
              </h2>
              <div className="mt-2 h-[2px] w-16 bg-gradient-to-r from-gold-500 to-transparent" />
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-navy-600">
                <p>
                  Himalayan Utopia was founded in 2010 by Pemba Sherpa, a
                  Khumbu-born mountaineer with a dream: to share the
                  transformative power of the Himalayas with the world while
                  protecting the mountains and uplifting the communities that
                  call them home.
                </p>
                <p>
                  What started as a two-person operation guiding treks to
                  Everest Base Camp has grown into Nepal&apos;s most trusted
                  trekking company. But our philosophy hasn&apos;t changed. Every
                  trek is still led by expert local guides, every itinerary is
                  crafted with care, and every trekker is treated like family.
                </p>
                <p>
                  We believe that travel at its best is a force for good — for
                  the people who experience it and the places they visit. That
                  belief is woven into everything we do.
                </p>
              </div>
            </motion.div>

            {/* Image right with gold decorative border accent */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="relative lg:col-span-6"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=800&q=80"
                  alt="Nepal trekking landscape"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Gold decorative border accent */}
              <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border-2 border-gold-500/40" />
              <div className="absolute -bottom-2 -right-2 -z-10 h-16 w-16 rounded-br-2xl border-b-2 border-r-2 border-gold-500" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Values — dark navy background, 3 cards with gold numbered circles */}
      <section className="bg-navy-900 py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
              What We Stand For
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
              Our Values
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
          </motion.div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="rounded-2xl border border-white/10 bg-navy-800/50 p-8 backdrop-blur-sm"
              >
                {/* Gold numbered circle */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold-500 bg-gold-500/10">
                  <span className="font-display text-xl font-bold text-gold-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-navy-300">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="bg-cream-50 py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
              The People Behind Your Adventure
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
              Meet Our Team
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
          </motion.div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-md"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-navy-900">{m.name}</h3>
                  <p className="text-sm font-semibold text-gold-500">
                    {m.role}
                  </p>
                  <div className="mt-2 h-[1px] w-8 bg-gold-500/40" />
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">
                    {m.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partnerships / Certifications */}
      <section className="border-t border-navy-100 bg-navy-950 py-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
              Trusted & Recognized
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
              Certifications & Partnerships
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {certifications.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-navy-800/50 p-6 text-center backdrop-blur-sm"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10">
                  <c.icon size={28} className="text-gold-500" />
                </div>
                <p className="text-sm font-semibold text-navy-200">
                  {c.label}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to Write Your{" "}
              <span className="text-gold-500">Own Story?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-navy-300">
              Join us on an unforgettable journey through the world&apos;s most
              majestic mountain range.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/treks"
                className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-4 font-semibold text-navy-900 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400 hover:shadow-gold-500/30"
              >
                Explore Our Treks
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:bg-white/10"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
