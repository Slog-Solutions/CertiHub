"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import EnquiryForm from "@/components/EnquiryForm";
import ParkYourVehicleSpotlight, { PYV_URL } from "@/components/products/ParkYourVehicleSpotlight";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Building2,
  CalendarClock,
  Car,
  CheckCircle2,
  CreditCard,
  Gauge,
  Globe2,
  Languages,
  LayoutDashboard,
  MapPin,
  QrCode,
  ScanLine,
  ShieldCheck,
  SlidersHorizontal,
  TicketCheck,
  UserCog,
  Wallet,
  Zap,
} from "lucide-react";

/* ─────────────────────────── Content ─────────────────────────── */

const audiences = [
  {
    icon: Car,
    tag: "FOR DRIVERS",
    title: "Find a spot before you leave",
    desc: "Search by area, landmark or city, compare price and distance, and book in a few taps.",
    points: [
      "Live bay availability near your destination",
      "Cars and two-wheelers, hourly to monthly",
      "UPI payment and an instant digital gate pass",
      "Directions to the entry gate",
    ],
  },
  {
    icon: Wallet,
    tag: "FOR SPACE OWNERS",
    title: "Turn empty bays into income",
    desc: "List a driveway, a building basement or a full parking lot, set your own prices, and get paid.",
    points: [
      "Simple listing with KYC-verified onboarding",
      "Your own pricing and availability",
      "Bookings and earnings in one dashboard",
      "Scheduled payouts to your bank account",
    ],
  },
  {
    icon: UserCog,
    tag: "FOR OPERATORS",
    title: "Run every gate from your phone",
    desc: "Parking attendants check vehicles in and out, verify passes and keep every bay status accurate.",
    points: [
      "OTP and pass-based check-in and check-out",
      "Live status for every parking space",
      "Overstay tracking and fines",
      "Team accounts with permissions and activity logs",
    ],
  },
  {
    icon: LayoutDashboard,
    tag: "FOR CITIES & ENTERPRISES",
    title: "See the whole network at once",
    desc: "Admin and partner consoles for campuses, municipal bodies and enterprises running many sites.",
    points: [
      "Multi-site analytics and parking insights",
      "Role-based access for teams",
      "Traffic-police enforcement dashboard",
      "Support desk with ticketing",
    ],
  },
];

const steps = [
  {
    num: "01",
    icon: MapPin,
    title: "Tell us where and when",
    desc: "Enter your destination and arrival time, and pick a car or a two-wheeler.",
  },
  {
    num: "02",
    icon: SlidersHorizontal,
    title: "Pick the spot that fits",
    desc: "Compare location, price and facilities. Every price is shown upfront, with no hidden fees.",
  },
  {
    num: "03",
    icon: TicketCheck,
    title: "Book. Arrive. Park.",
    desc: "Pay by UPI, get your digital gate pass, and follow directions to the entry gate.",
  },
];

const engineering = [
  { icon: Zap, title: "Real-time updates", desc: "Bay status and bookings sync live across every device." },
  { icon: CreditCard, title: "Secure payments", desc: "UPI, cards and wallets through a trusted payment gateway." },
  { icon: Bot, title: "AI support assistant", desc: "Answers booking and payment questions any time of day." },
  { icon: Languages, title: "English & हिंदी", desc: "The full experience in both languages." },
  { icon: BadgeCheck, title: "Verified listings", desc: "Space owners go through KYC before they can list." },
  { icon: ShieldCheck, title: "Tested before release", desc: "Automated tests run on every release before it ships." },
];

const facts = [
  { icon: Globe2, value: "Web + App", label: "Android, iOS & browser" },
  { icon: Gauge, value: "Real-time", label: "Live bay availability" },
  { icon: QrCode, value: "Instant", label: "Digital gate pass" },
  { icon: CalendarClock, value: "Hourly → Monthly", label: "Flexible bookings" },
];

/* ─────────────────────────── Page ─────────────────────────── */

export default function LaunchingSoonPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── 1. HERO / SPOTLIGHT ─────────────────────────────────────── */}
      <ParkYourVehicleSpotlight id="parkyourvehicles" showDetailsLink={false} className="pt-32 sm:pt-36" />

      {/* ── 2. QUICK FACTS STRIP ───────────────────────────────────── */}
      <section className="relative z-10 -mt-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:gap-4 sm:p-6 lg:grid-cols-4">
            {facts.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.label} className="flex items-center gap-3 rounded-xl p-2 sm:p-3">
                  <div className="shrink-0 rounded-xl bg-teal-50 p-2.5 text-teal-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold text-gray-900 sm:text-base">{f.value}</div>
                    <div className="truncate text-[11px] text-gray-500 sm:text-xs">{f.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. AUDIENCES ───────────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-3xl space-y-3 text-center"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">One platform</span>
            <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
              Built for everyone in the <span className="text-teal-600">parking journey</span>
            </h2>
            <p className="text-lg text-gray-600">
              Drivers, owners, gate operators and city partners each get an experience made for them, all running
              on one connected system.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {audiences.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.tag}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-7 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-[80px] bg-teal-50 transition-colors duration-300 group-hover:bg-[#E01E42]/10" />
                  <div className="relative space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-teal-100 p-3 text-teal-600 transition-colors duration-300 group-hover:bg-[#E01E42] group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-[11px] font-extrabold tracking-widest text-teal-700">{a.tag}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{a.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-600">{a.desc}</p>
                    <ul className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                      {a.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-xs text-gray-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. HOW IT WORKS ────────────────────────────────────────── */}
      <section className="border-y border-gray-200 bg-gradient-to-br from-teal-50 to-cyan-50 py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-3xl space-y-3 text-center"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">How it works</span>
            <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
              Three steps. <span className="text-teal-600">No more circling.</span>
            </h2>
          </motion.div>

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* connector line */}
            <div className="absolute left-[16%] right-[16%] top-12 hidden h-0.5 bg-gradient-to-r from-teal-200 via-teal-400 to-[#E01E42]/50 md:block" />
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  viewport={{ once: true }}
                  className="relative space-y-4 rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-md"
                >
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-lg">
                    <Icon className="h-7 w-7" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#E01E42] text-[11px] font-extrabold text-white ring-4 ring-white">
                      {s.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. ENGINEERING ─────────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="space-y-5 lg:sticky lg:top-28 lg:col-span-5"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">Under the hood</span>
              <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
                Engineered by a team that builds <span className="text-teal-600">smart-mobility systems</span>
              </h2>
              <p className="text-base leading-relaxed text-gray-600">
                ParkYourVehicles builds on what Slog Solutions has learned delivering real-time bus tracking (UBTMS)
                and AI number-plate recognition (VAMS) for government and defence clients. The same engineering
                standards now power a consumer product.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/development#portfolio"
                  className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-600"
                >
                  <ScanLine className="h-4 w-4" /> View our mobility projects
                </Link>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {engineering.map((e, i) => {
                const Icon = e.icon;
                return (
                  <motion.div
                    key={e.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    viewport={{ once: true }}
                    className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all hover:border-teal-200 hover:shadow-lg"
                  >
                    <div className="mb-4 inline-flex rounded-xl border border-teal-100 bg-teal-50 p-2.5 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900">{e.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">{e.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CTA BANNER ──────────────────────────────────────────── */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="container relative mx-auto overflow-hidden rounded-3xl bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-16 text-center text-white shadow-xl sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#E01E42]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl space-y-6">
            <Building2 className="mx-auto h-10 w-10 opacity-90" />
            <h2 className="text-3xl font-bold md:text-4xl">
              Bring ParkYourVehicles to your city, campus or property
            </h2>
            <p className="text-lg opacity-90">
              We are onboarding launch partners: parking owners, municipal bodies, malls, hospitals and enterprise
              campuses. Talk to our team about early access.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <EnquiryForm
                courseInterested="ParkYourVehicles (Launch partner)"
                triggerButton={
                  <button className="rounded-full bg-white px-8 py-3.5 font-bold text-teal-700 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
                    Become a launch partner
                  </button>
                }
              />
              <a
                href={PYV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-8 py-3.5 font-bold text-white transition-colors hover:bg-white/10"
              >
                Visit parking.slogsolutions.com <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. MORE FROM SLOG ──────────────────────────────────────── */}
      <section className="pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-teal-300 bg-teal-50/50 p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-gray-900">More Slog products are on the way</h3>
              <p className="text-sm text-gray-600">
                Need a custom platform instead? Our engineering team builds software for institutions, government and
                defence.
              </p>
            </div>
            <Link
              href="/development"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-700"
            >
              Explore development services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
