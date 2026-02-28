"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  Compass,
  CreditCard,
  Mountain,
  ShieldCheck,
  Backpack,
  MessageCircle,
  Mail,
} from "lucide-react";
import Container from "@/components/ui/Container";

/* ------------------------------------------------------------------ */
/*  FAQ Data                                                          */
/* ------------------------------------------------------------------ */

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategory {
  name: string;
  icon: React.ReactNode;
  items: FaqItem[];
}

const FAQ_DATA: FaqCategory[] = [
  {
    name: "General",
    icon: <HelpCircle size={20} />,
    items: [
      {
        question:
          "What makes Himalayan Utopia different from other trekking companies?",
        answer:
          "We specialize exclusively in Himalayan treks with over 15 years of experience. Our team consists of certified local guides, we maintain small group sizes (max 12-14), and we are deeply committed to sustainable tourism. Every trek includes comprehensive support, quality teahouse accommodations, and genuine cultural immersion.",
      },
      {
        question: "Do I need prior trekking experience?",
        answer:
          "It depends on the trek. Moderate treks like Annapurna Base Camp and Langtang Valley are suitable for fit beginners with some hiking experience. Hard treks like Everest Base Camp and Manaslu Circuit require previous multi-day hiking experience and good cardiovascular fitness. We are happy to help you choose the right trek for your experience level.",
      },
      {
        question: "What is the best time of year to trek in Nepal?",
        answer:
          "The two primary trekking seasons are spring (March to May) and autumn (September to November). Autumn offers the clearest skies and most stable weather, making it the most popular season. Spring brings beautiful rhododendron blooms and warming temperatures. Some treks like Upper Mustang are best during the monsoon season (June to August) as the region lies in a rain shadow.",
      },
      {
        question: "How do I get to Nepal?",
        answer:
          "Most international travelers fly into Tribhuvan International Airport (KTM) in Kathmandu. Many major airlines offer direct or connecting flights. We can assist with airport pickup and help you arrange your travel to the trek starting point. Some treks also begin from Pokhara, which has a domestic airport.",
      },
    ],
  },
  {
    name: "Booking",
    icon: <CreditCard size={20} />,
    items: [
      {
        question: "How do I book a trek?",
        answer:
          "Select your desired trek from our Treks page, choose a departure date and group size, fill in your traveler details, and confirm your booking. You will receive an email confirmation with all the details. You can also contact us directly if you have special requirements.",
      },
      {
        question: "What is your cancellation policy?",
        answer:
          "We offer a full refund for cancellations made 30 or more days before the departure date. Cancellations between 15 and 29 days before departure receive a 50% refund. Unfortunately, cancellations within 14 days of departure are non-refundable. We strongly recommend purchasing travel insurance that covers trip cancellation.",
      },
      {
        question:
          "Can I customize a trek or request a private departure?",
        answer:
          "Absolutely! We offer private treks for individuals, families, or groups. Contact us with your preferred dates, group size, and any special requirements. Private treks can be customized in terms of pace, itinerary, and accommodation level.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept major credit and debit cards (Visa, Mastercard, American Express), bank transfers, and PayPal. A 25% deposit is required at the time of booking, with the balance due 30 days before departure.",
      },
    ],
  },
  {
    name: "Trekking",
    icon: <Compass size={20} />,
    items: [
      {
        question: "What is a typical day like on the trek?",
        answer:
          "A typical trekking day starts with an early breakfast around 7 AM. You will trek for 5 to 7 hours with breaks for lunch and snacks along the way. Most days involve 10 to 16 km of walking. You arrive at your teahouse by mid-afternoon, giving you time to rest, explore the surroundings, and enjoy dinner with the group. Evenings are spent socializing and getting an early night.",
      },
      {
        question: "What are teahouses like?",
        answer:
          "Teahouses are basic but comfortable mountain lodges found along the trekking routes. They offer private or shared rooms with beds and blankets, communal dining areas, and basic toilet facilities. At higher altitudes, amenities become more basic. Hot showers and charging stations are available at most teahouses for a small fee.",
      },
      {
        question: "How do I prepare physically for a trek?",
        answer:
          "We recommend starting your training at least 8 to 12 weeks before the trek. Focus on cardiovascular fitness (hiking, running, cycling), leg strength (squats, lunges, stair climbing), and core stability. Practice hiking with a loaded backpack on varied terrain. The most important preparation is long walks on hilly terrain to build endurance.",
      },
      {
        question:
          "Will there be Wi-Fi or phone signal on the trek?",
        answer:
          "Wi-Fi is available at most teahouses in popular trekking regions, though it can be slow and unreliable, especially at higher altitudes. Some lodges charge a small fee for access. Mobile signal (Ncell or NTC) is available in many areas but becomes spotty above 4,000 meters. We recommend purchasing a local SIM card in Kathmandu.",
      },
    ],
  },
  {
    name: "Safety",
    icon: <ShieldCheck size={20} />,
    items: [
      {
        question: "How do you handle altitude sickness?",
        answer:
          "All our guides are trained in recognizing and managing altitude sickness. We follow carefully designed itineraries with proper acclimatization days. Guides carry pulse oximeters to monitor blood oxygen levels. If symptoms become severe, we arrange immediate descent and, if necessary, helicopter evacuation. We also recommend the medication Diamox as a preventive measure (consult your doctor beforehand).",
      },
      {
        question: "Is travel insurance required?",
        answer:
          "Yes, comprehensive travel insurance is mandatory for all our treks. Your policy must cover trekking at altitude (up to the maximum altitude of your chosen trek), helicopter rescue and evacuation, and trip cancellation. We offer a travel insurance add-on during booking, or you can arrange your own policy.",
      },
      {
        question:
          "What happens in case of an emergency on the trail?",
        answer:
          "Our guides carry satellite phones, first aid kits, and emergency communication devices. In case of a medical emergency, we coordinate helicopter evacuation to the nearest hospital. Our Kathmandu office provides 24/7 support. All guides are certified in wilderness first aid and CPR.",
      },
    ],
  },
  {
    name: "Equipment",
    icon: <Backpack size={20} />,
    items: [
      {
        question: "What gear do I need to bring?",
        answer:
          "Essential items include sturdy trekking boots (broken in beforehand), layered clothing (base layer, insulating layer, waterproof shell), a warm sleeping bag (rated to -10 degrees Celsius for high-altitude treks), trekking poles, sunglasses with UV protection, sunscreen, a headlamp, and a daypack. We provide a detailed packing list after booking.",
      },
      {
        question:
          "Can I rent equipment in Kathmandu or on the trail?",
        answer:
          "Yes, Kathmandu's Thamel district has many shops offering quality rental gear at reasonable prices. We also offer an equipment rental add-on that includes a sleeping bag, trekking poles, and a down jacket. However, we strongly recommend bringing your own well-fitted trekking boots, as rental boots may not provide proper support.",
      },
      {
        question: "How much weight will I need to carry?",
        answer:
          "You will carry a daypack weighing approximately 5 to 8 kg with essentials like water, snacks, rain gear, camera, and personal items. Your main luggage (up to 15 kg) is carried by porters. Each porter carries two trekkers' bags. If you prefer to carry less during the day, you can add an extra porter through our add-ons.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState(FAQ_DATA[0].name);
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggleItem = (q: string) =>
    setOpenItem((prev) => (prev === q ? null : q));

  const currentCategory = FAQ_DATA.find((c) => c.name === activeCategory)!;

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Hero — 40vh */}
      <section className="relative flex h-[40vh] min-h-[320px] items-end overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1920&q=60')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 to-navy-950" />
        <Container className="relative z-10 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
              <Mountain size={16} />
              Help Center
            </span>
            <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <div className="mx-auto mt-4 h-[2px] w-20 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
            <p className="mx-auto mt-5 max-w-xl text-lg text-navy-300">
              Everything you need to know about trekking in the Himalayas with
              us. Can&apos;t find your answer? Contact our team.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Content */}
      <Container className="py-16">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Category sidebar */}
          <div className="shrink-0 lg:w-64">
            <div className="sticky top-28 space-y-2">
              {FAQ_DATA.map((cat) => {
                const active = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setActiveCategory(cat.name);
                      setOpenItem(null);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-all ${
                      active
                        ? "border border-gold-500/30 bg-navy-800 text-gold-500 shadow-md"
                        : "border border-transparent text-navy-400 hover:bg-navy-800/50 hover:text-navy-200"
                    }`}
                  >
                    {/* Gold active indicator */}
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                        active
                          ? "bg-gold-500/10 text-gold-500"
                          : "bg-navy-800 text-navy-500"
                      }`}
                    >
                      {cat.icon}
                    </span>
                    {cat.name}
                    {active && (
                      <div className="ml-auto h-2 w-2 rounded-full bg-gold-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Questions */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-3"
              >
                {currentCategory.items.map((item) => {
                  const isOpen = openItem === item.question;
                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-2xl border border-white/5 bg-navy-900 shadow-sm"
                    >
                      <button
                        onClick={() => toggleItem(item.question)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
                      >
                        <span className="font-semibold text-white">
                          {item.question}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`shrink-0 text-gold-500 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-white/5 px-5 py-4 text-sm leading-relaxed text-navy-300">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Still have questions? CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-2xl border border-white/5 bg-navy-900 p-8 text-center sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10">
            <MessageCircle size={28} className="text-gold-500" />
          </div>
          <h2 className="font-display mt-6 text-2xl font-bold text-white sm:text-3xl">
            Still have questions?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-navy-300">
            Our team is here to help you plan the perfect Himalayan adventure.
            Reach out and we will get back to you within 24 hours.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 font-semibold text-navy-900 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400"
            >
              Contact Us
            </Link>
            <a
              href="mailto:hello@himalayanutopia.com"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-3.5 font-semibold text-white transition-all hover:bg-white/10"
            >
              <Mail size={16} />
              Email Us
            </a>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
