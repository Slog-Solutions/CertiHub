"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import EnquiryForm from "@/components/EnquiryForm";
import {
  ArrowUpRight,
  ArrowRight,
  Bike,
  Car,
  CheckCircle2,
  MapPin,
  Navigation,
  QrCode,
  Radio,
  Search,
  Sparkles,
  Wallet,
} from "lucide-react";

export const PYV_URL = "https://parking.slogsolutions.com/";
export const PYV_RED = "#E01E42";

const highlights = [
  {
    icon: Radio,
    title: "Live availability",
    desc: "Real-time bay status, so drivers stop circling.",
  },
  {
    icon: QrCode,
    title: "Instant gate pass",
    desc: "Pay by UPI and get a digital entry pass right away.",
  },
  {
    icon: Car,
    title: "Cars & two-wheelers",
    desc: "Dedicated bays and pricing for every vehicle.",
  },
  {
    icon: Wallet,
    title: "Earn from empty space",
    desc: "Owners list their space and get paid out.",
  },
];

/* ───────────────────────── Phone mockup (pure CSS) ───────────────────────── */
function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[270px] sm:w-[300px]">
      {/* Glow behind phone */}
      <div className="absolute inset-6 rounded-[48px] bg-[#E01E42]/40 blur-3xl" aria-hidden="true" />

      <div className="relative rounded-[46px] bg-slate-950 p-[10px] shadow-2xl shadow-black/50 ring-1 ring-white/10">
        {/* Notch */}
        <div className="absolute left-1/2 top-[18px] z-20 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-slate-950" />

        <div className="relative overflow-hidden rounded-[37px] bg-white">
          {/* Status / app bar */}
          <div className="flex items-center justify-between px-5 pt-11 pb-3">
            <div className="flex items-center gap-2">
              <div
                className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-black text-white"
                style={{ backgroundColor: PYV_RED }}
              >
                P
              </div>
              <span className="text-[13px] font-black tracking-tight text-slate-900">ParkYourVehicles</span>
            </div>
            <div className="h-7 w-7 rounded-full bg-slate-100" />
          </div>

          {/* Search */}
          <div className="px-4">
            <div className="flex items-center gap-2 rounded-2xl border-2 border-slate-200 px-3 py-2.5">
              <Search className="h-4 w-4 shrink-0" style={{ color: PYV_RED }} />
              <span className="truncate text-[12px] font-bold text-slate-800">Near Clock Tower, Dehradun</span>
            </div>
            <div className="mt-2.5 flex gap-2">
              <span
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] font-black text-white"
                style={{ backgroundColor: PYV_RED }}
              >
                <Car className="h-3 w-3" /> Car
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-600">
                <Bike className="h-3 w-3" /> Two-wheeler
              </span>
              <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-600">
                Today · 2h
              </span>
            </div>
          </div>

          {/* Map */}
          <div className="relative mx-4 mt-3 h-[210px] overflow-hidden rounded-2xl bg-[#ECEEEB]">
            <div className="absolute inset-2 grid grid-cols-3 grid-rows-3 gap-2 opacity-90">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className={`rounded-lg ${i === 4 ? "bg-[#CCD7CC]" : "bg-[#DDDFDB]"}`} />
              ))}
            </div>
            {/* Pins */}
            <div
              className="absolute left-[30%] top-[18%] flex h-9 w-9 items-center justify-center rounded-xl text-base font-black text-white shadow-lg"
              style={{ backgroundColor: PYV_RED, boxShadow: "0 10px 20px -6px rgba(224,30,66,.55)" }}
            >
              P
            </div>
            <div
              className="absolute right-[18%] top-[52%] flex h-8 w-8 items-center justify-center rounded-lg border-2 border-slate-200 bg-white text-sm font-black"
              style={{ color: PYV_RED }}
            >
              P
            </div>
            <div
              className="absolute left-[12%] top-[60%] flex h-8 w-8 items-center justify-center rounded-lg border-2 border-slate-200 bg-white text-sm font-black"
              style={{ color: PYV_RED }}
            >
              P
            </div>
            {/* Destination pulse */}
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className="absolute h-14 w-14 animate-ping rounded-full bg-[#E01E42]/20" />
              <span className="relative h-4 w-4 rounded-full border-[3px] border-white shadow" style={{ backgroundColor: PYV_RED }} />
            </div>
          </div>

          {/* Bottom booking sheet */}
          <div className="mx-4 my-4 rounded-2xl border-2 border-slate-200 p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: PYV_RED }}>
                  Covered parking
                </p>
                <p className="truncate text-[14px] font-black text-slate-900">Rajpur Road · Bay B2</p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Navigation className="h-3 w-3" /> 3 min walk to destination
                </p>
              </div>
              <span className="shrink-0 rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-black text-emerald-700">
                Available
              </span>
            </div>
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-[12px] font-black text-white"
              style={{ backgroundColor: PYV_RED }}
            >
              Book this spot <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating card: gate pass */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-16 top-[36%] hidden items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xl sm:flex"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <QrCode className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-black text-slate-900">Gate pass ready</p>
          <p className="text-[10px] font-semibold text-slate-500">Show it at the gate</p>
        </div>
      </motion.div>

      {/* Floating card: live bays */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-14 top-[56%] hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xl sm:flex"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
        </span>
        <p className="text-[11px] font-black text-slate-900">
          7 bays free <span className="font-semibold text-slate-400">· Live</span>
        </p>
      </motion.div>

      {/* Floating card: payment */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="absolute -right-12 top-14 hidden items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xl sm:flex"
      >
        <CheckCircle2 className="h-5 w-5 text-[#E01E42]" />
        <p className="text-[11px] font-black text-slate-900">Paid via UPI</p>
      </motion.div>
    </div>
  );
}

/* ───────────────────────── Spotlight section ───────────────────────── */
type Props = {
  /** Show the "Learn more" link to /launching-soon (hide it when already there). */
  showDetailsLink?: boolean;
  id?: string;
  /** Extra classes, e.g. top padding when used as a page hero under the fixed header. */
  className?: string;
};

export default function ParkYourVehicleSpotlight({ showDetailsLink = true, id = "products", className = "" }: Props) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 py-20 text-white sm:py-28 ${className}`}
    >
      {/* Ambient glows: Slog teal meets ParkYourVehicles crimson */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-teal-500/20 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-48 -right-32 h-[560px] w-[560px] rounded-full bg-[#E01E42]/20 blur-[130px]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* ── Copy ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-300 backdrop-blur-md">
                <Sparkles className="h-4 w-4" /> Slog Products
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E01E42]/40 bg-[#E01E42]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B84]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B84] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6B84]" />
                </span>
                Launching soon
              </span>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl font-black text-white shadow-lg"
                  style={{ backgroundColor: PYV_RED, boxShadow: "0 12px 28px -8px rgba(224,30,66,.6)" }}
                >
                  P
                </div>
                <span className="text-2xl font-black tracking-tight sm:text-3xl">ParkYourVehicles</span>
              </div>
              <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Parking, solved.
                <br />
                <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-[#FF6B84] bg-clip-text text-transparent">
                  From search to gate.
                </span>
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
                Our own smart-parking platform. Drivers find, compare and book parking near their destination in
                seconds. Space owners turn empty bays into steady income. Operators run every gate from one
                dashboard. Designed, engineered and operated by Slog Solutions.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <motion.div
                    key={h.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                    viewport={{ once: true }}
                    className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors hover:border-teal-400/40 hover:bg-white/[0.07]"
                  >
                    <div className="rounded-xl bg-teal-500/15 p-2.5 text-teal-300 transition-colors group-hover:bg-teal-500 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{h.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-blue-100/70">{h.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PYV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ backgroundColor: PYV_RED, boxShadow: "0 14px 30px -10px rgba(224,30,66,.7)" }}
              >
                Explore ParkYourVehicles <ArrowUpRight className="h-4 w-4" />
              </a>
              <EnquiryForm
                courseInterested="ParkYourVehicles (Launch updates / Partnership)"
                triggerButton={
                  <button className="rounded-full border-2 border-white/25 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10">
                    Partner with us
                  </button>
                }
              />
              {showDetailsLink && (
                <Link
                  href="/launching-soon"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-300 transition-colors hover:text-teal-200"
                >
                  See full product details <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            <p className="flex items-center gap-2 text-xs font-semibold text-blue-100/60">
              <MapPin className="h-4 w-4 text-teal-400" />
              Web, Android & iOS · Built in Dehradun, made for India
            </p>
          </motion.div>

          {/* ── Phone ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
