"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Mountain,
} from "lucide-react";
import Container from "@/components/ui/Container";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      {/* Hero — 40vh */}
      <section className="relative flex h-[40vh] min-h-[320px] items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=80"
          alt="Prayer flags in the Himalayas"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/50 to-transparent" />
        <Container className="relative z-10 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
              Get In Touch
            </span>
            <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
              Let&apos;s Plan Your Adventure
            </h1>
            <div className="mt-4 h-[2px] w-20 bg-gradient-to-r from-gold-500 to-transparent" />
          </motion.div>
        </Container>
      </section>

      <section className="bg-cream-50 py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact form — 65% */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-8"
            >
              <div className="rounded-2xl border border-white/5 bg-navy-900 p-8 shadow-xl sm:p-10">
                <h2 className="font-display text-2xl font-bold text-white">
                  Send Us a Message
                </h2>
                <p className="mt-2 text-navy-300">
                  Whether you have a question about a trek, need help planning, or
                  just want to say hello, fill out the form below.
                </p>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-emerald-400"
                  >
                    <CheckCircle2 size={20} />
                    <span className="font-medium">
                      Thank you! Your message has been sent. We will get back to
                      you shortly.
                    </span>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-semibold text-gold-500"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        className="w-full rounded-xl border border-navy-700 bg-navy-800 px-4 py-3 text-white placeholder-navy-400 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-gold-500"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        className="w-full rounded-xl border border-navy-700 bg-navy-800 px-4 py-3 text-white placeholder-navy-400 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-semibold text-gold-500"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, subject: e.target.value }))
                      }
                      className="w-full rounded-xl border border-navy-700 bg-navy-800 px-4 py-3 text-white placeholder-navy-400 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-semibold text-gold-500"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          message: e.target.value,
                        }))
                      }
                      className="w-full resize-none rounded-xl border border-navy-700 bg-navy-800 px-4 py-3 text-white placeholder-navy-400 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                      placeholder="Tell us about your dream trek or ask us anything..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 font-semibold text-navy-900 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400 hover:shadow-gold-500/30"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact info sidebar — 35% */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 lg:col-span-4"
            >
              {/* Contact cards */}
              <div className="rounded-2xl border border-white/5 bg-navy-900 p-6 shadow-lg">
                <h3 className="font-display text-lg font-bold text-white">
                  Contact Information
                </h3>
                <div className="mt-2 h-[1px] w-10 bg-gold-500/40" />
                <ul className="mt-6 space-y-6">
                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/10">
                      <MapPin size={18} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Our Office</p>
                      <p className="text-sm text-navy-300">
                        Thamel Marg, Kathmandu 44600, Nepal
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/10">
                      <Mail size={18} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Email</p>
                      <a
                        href="mailto:info@himalayanutopia.com"
                        className="text-sm text-gold-400 hover:underline"
                      >
                        info@himalayanutopia.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/10">
                      <Phone size={18} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Phone</p>
                      <a
                        href="tel:+97714123456"
                        className="text-sm text-gold-400 hover:underline"
                      >
                        +977-1-4123456
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Office hours */}
              <div className="rounded-2xl border border-white/5 bg-navy-900 p-6 shadow-lg">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                  <Clock size={18} className="text-gold-500" />
                  Office Hours
                </h3>
                <div className="mt-1 h-[1px] w-10 bg-gold-500/40" />
                <ul className="mt-5 space-y-3 text-sm">
                  <li className="flex justify-between text-navy-300">
                    <span>Sunday - Friday</span>
                    <span className="font-medium text-white">
                      9:00 AM - 6:00 PM
                    </span>
                  </li>
                  <li className="flex justify-between text-navy-300">
                    <span>Saturday</span>
                    <span className="font-medium text-white">
                      10:00 AM - 4:00 PM
                    </span>
                  </li>
                </ul>
                <p className="mt-4 text-xs text-navy-400">
                  Nepal Standard Time (UTC +5:45)
                </p>
              </div>

              {/* Map placeholder — dark navy card with MapPin */}
              <div className="overflow-hidden rounded-2xl border border-white/5 bg-navy-900 shadow-lg">
                <div className="flex h-48 flex-col items-center justify-center gap-3 bg-navy-800/50">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10">
                    <MapPin size={32} className="text-gold-500" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-white">
                      Thamel, Kathmandu
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-navy-400">
                      <Mountain size={12} />
                      Gateway to the Himalayas
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}
