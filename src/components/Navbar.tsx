import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, useI18n } from "../i18n";
import { FbIcon, TikTokIcon, WaIcon } from "./WhatsApp";

const links = [
  ["nav.home", "#home"],
  ["nav.about", "#about"],
  ["nav.services", "#services"],
  ["nav.portfolio", "#portfolio"],
  ["nav.why", "#why"],
  ["nav.contact", "#contact"],
];

export function Navbar() {
  const { t, lang, toggle } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-ink/85 backdrop-blur-xl border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <span className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-ember-light via-ember to-ember-deep font-display font-black text-xl text-ink group-hover:rotate-6 transition-transform duration-300">
              DV
            </span>
            <span className="leading-tight">
              <span className="block font-grotesk font-bold tracking-wide text-sm text-cream">
                DIGITAL VISION
              </span>
              <span className="block text-[11px] text-cream/50 font-sans">
                {lang === "ar" ? "الرؤية الرقمية للدعاية والإعلان" : "Advertising & Production"}
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {links.map(([key, href]) => (
              <a
                key={key}
                href={href}
                className="relative text-sm font-semibold text-cream/70 hover:text-cream transition-colors after:absolute after:-bottom-1 after:right-0 after:h-px after:w-0 after:bg-ember after:transition-all hover:after:w-full"
              >
                {t(key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            {/* socials */}
            <div className="hidden md:flex items-center gap-1.5">
              <SocialIcon href={BRAND.facebook} label="Facebook"><FbIcon className="w-4 h-4" /></SocialIcon>
              <SocialIcon href={BRAND.tiktok} label="TikTok"><TikTokIcon className="w-4 h-4" /></SocialIcon>
              <SocialIcon href={BRAND.whatsappUrl} label="WhatsApp"><WaIcon className="w-4 h-4" /></SocialIcon>
            </div>
            <button
              onClick={toggle}
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-bold text-cream/80 hover:border-ember hover:text-ember transition-colors"
            >
              {t("nav.lang")}
            </button>
            <a
              href="#order"
              className="hidden sm:inline-flex rounded-full bg-gradient-to-r from-ember to-ember-deep px-5 py-2 text-sm font-bold text-white hover:shadow-[0_8px_28px_-6px_rgba(249,122,43,0.7)] hover:-translate-y-0.5 transition-all"
            >
              {t("nav.order")}
            </a>
            {/* burger */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15"
            >
              <span className={`h-0.5 w-5 bg-cream transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`h-0.5 w-5 bg-cream transition-all ${open ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-5 bg-cream transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-[64px] inset-x-4 z-30 lg:hidden rounded-2xl bg-ink-2/95 backdrop-blur-xl border border-white/10 p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {links.map(([key, href]) => (
                <a
                  key={key}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-base font-bold text-cream/80 hover:bg-white/5 hover:text-ember transition-colors"
                >
                  {t(key)}
                </a>
              ))}
              <a
                href="#order"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-gradient-to-r from-ember to-ember-deep px-4 py-3 text-center text-sm font-bold text-white"
              >
                {t("nav.order")}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center w-9 h-9 rounded-full text-cream/60 hover:text-ember hover:bg-white/5 transition-all"
    >
      {children}
    </a>
  );
}
