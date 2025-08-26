import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowRight,
  Play,
  Film,
  Instagram,
  CheckCircle,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const OWNER = {
  name: "Kunal",
  role: "Video Editor",
  tagline: "Clean cuts. Bold pacing. Social-first storytelling.",
  location: "India",
  email: "kunalparmar7262@gmail.com",
  phone: "+916265123970",
  whatsapp: "https://wa.me/qr/2FRPML6JNLKTH1",
  instagram:
    "https://www.instagram.com/kunall.fx?igsh=ZXgzdXJhb3JmbTM=",
};

const ALL_WORK = [
  {
    id: 1,
    title: "Drift Thrift Promotion edit",
    tags: ["Promo", "Shorts"],
    thumb: "https://i.postimg.cc/G2ZCrv1n/photo-2025-08-24-14-57-07.jpg",
    url: "https://www.instagram.com/reel/DIEN94XTreB/?igsh=MWk1NzhsZW8zMjFndg==",
    blurb: "Punchy cuts, speed-ramping, mask tansitions, text animation.",
  },
  {
    id: 2,
    title: "RANORA promotion edit ",
    tags: ["Promo"],
    thumb: "https://i.postimg.cc/YCch8m4V/photo-2025-08-24-15-09-34.jpg",
    url: "https://drive.google.com/file/d/1lDMkDxXPrO7vKUH_0yoRwUzg3OIFqXaA/view?usp=drivesdk",
    blurb: "Color grading, licensed music, story-first.",
  },
];

const CATEGORIES = ["All", "Shorts", "Promo", "Corporate", "Gaming", "YouTube"];

export default function PortfolioSite() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const work = useMemo(
    () =>
      filter === "All"
        ? ALL_WORK
        : ALL_WORK.filter((w) => w.tags.includes(filter)),
    [filter]
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Topbar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl shadow-md grid place-items-center bg-slate-900 text-white">
              <Film className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold leading-tight">{OWNER.name}</p>
              <p className="text-xs text-slate-500">{OWNER.role}</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#work" className="hover:text-slate-900 text-slate-600">
              Work
            </a>
            <a href="#services" className="hover:text-slate-900 text-slate-600">
              Services
            </a>
            <a href="#process" className="hover:text-slate-900 text-slate-600">
              Process
            </a>
            <a href="#about" className="hover:text-slate-900 text-slate-600">
              About
            </a>
            <a href="#faq" className="hover:text-slate-900 text-slate-600">
              FAQ
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl border bg-white shadow-sm"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a
            href="#contact"
            className="hidden md:inline-flex group items-center gap-2 rounded-2xl px-4 py-2 shadow-sm bg-slate-900 text-white text-sm"
          >
            Contact
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
          </a>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
            <a href="#work" className="block text-slate-700 hover:text-slate-900">
              Work
            </a>
            <a href="#services" className="block text-slate-700 hover:text-slate-900">
              Services
            </a>
            <a href="#process" className="block text-slate-700 hover:text-slate-900">
              Process
            </a>
            <a href="#about" className="block text-slate-700 hover:text-slate-900">
              About
            </a>
            <a href="#faq" className="block text-slate-700 hover:text-slate-900">
              FAQ
            </a>
            <a
              href="#contact"
              className="block rounded-lg px-3 py-2 bg-slate-900 text-white text-center"
            >
              Contact
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        id="home"
        className="max-w-6xl mx-auto px-4 pt-12 pb-8 grid gap-8 md:grid-cols-2"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            {OWNER.name} — {OWNER.role}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            {OWNER.tagline}
          </p>
          <ul className="mt-6 space-y-2 text-slate-700 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 mt-0.5 shrink-0" /> Short-form:
              Reels/Shorts/YouTube edits
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 mt-0.5 shrink-0" /> Long-form:
              vlogs, weddings, promos, corporate
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 mt-0.5 shrink-0" /> Fast
              turnarounds, subtitles, color & SFX
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-2xl px-4 py-2 bg-slate-900 text-white shadow text-sm"
            >
              View work
            </a>
            <a
              href={OWNER.whatsapp}
              className="rounded-2xl px-4 py-2 bg-white border border-slate-200 shadow-sm text-sm"
            >
              WhatsApp
            </a>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-slate-600 text-sm">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {OWNER.location}
            </span>
            <a
              href={`mailto:${OWNER.email}`}
              className="inline-flex items-center gap-1 hover:underline"
            >
              <Mail className="h-4 w-4" />
              {OWNER.email}
            </a>
          </div>
          <div className="mt-4 flex gap-3">
            <a
              href={OWNER.instagram}
              aria-label="Instagram"
              className="p-2 rounded-xl shadow bg-white border"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Work */}
      <section id="work" className="max-w-6xl mx-auto px-4 pt-4 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Selected Work
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Curated projects with short breakdowns.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-2xl border shadow-sm text-xs sm:text-sm ${
                  filter === cat
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {work.map((item) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl overflow-hidden bg-white border border-slate-200 shadow hover:shadow-md transition"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={item.thumb}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition grid place-items-center">
                  <Play className="h-10 w-10 text-white opacity-0 group-hover:opacity-100 transition" />
                </div>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-1 text-xs text-slate-500">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full bg-slate-100 border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-semibold mt-2 text-sm sm:text-base">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {item.blurb}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 py-6 text-center text-xs sm:text-sm text-slate-600">
        © {new Date().getFullYear()} {OWNER.name}. All rights reserved.
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, price, children }) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 grid place-items-center rounded-xl bg-slate-100 border">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-sm sm:text-base">{title}</h3>
          <p className="text-xs sm:text-sm text-slate-500">{price}</p>
        </div>
      </div>
      <p className="text-xs sm:text-sm text-slate-700 mt-3">{children}</p>
    </div>
  );
}

function Testimonial({ quote, name }) {
  return (
    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
      <p className="text-slate-800 text-sm sm:text-base">“{quote}”</p>
      <p className="text-xs sm:text-sm text-slate-500 mt-2">— {name}</p>
    </div>
  );
}

function Accordion({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm mt-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left text-sm sm:text-base"
      >
        <span className="font-medium">{q}</span>
        <ChevronDown
          className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <p className="text-slate-700 mt-3 text-sm">{a}</p>}
    </div>
  );
}
