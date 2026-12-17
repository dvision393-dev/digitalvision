import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { HERO_IMAGES } from "../data/brand";
import { useI18n } from "../i18n";
import { quickOrderMsg, WaIcon } from "./WhatsApp";
import { waLink } from "../i18n";

function HeroCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % HERO_IMAGES.length), 2800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="relative w-full h-full overflow-hidden rounded-[inherit]">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={i}
          src={HERO_IMAGES[i]}
          alt="Digital Vision project"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-l from-ember/25 via-transparent to-transparent mix-blend-overlay" />
    </div>
  );
}

export function Hero() {
  const { t, lang } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const reveal = {
    hidden: { opacity: 0, y: 40 },
    show: (d: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.15 + d * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section id="home" ref={ref} className="relative min-h-svh grain overflow-hidden">
      {/* ambient glows */}
      <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-ember/15 blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-ember-deep/10 blur-[120px]" />

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto max-w-7xl px-5 md:px-8 pt-32 md:pt-36 pb-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center min-h-svh"
      >
        {/* text column */}
        <div className="relative z-10">
          <motion.div variants={reveal} custom={0} initial="hidden" animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-4 py-1.5 text-xs md:text-sm font-bold text-ember-light mb-6">
            <span className="w-2 h-2 rounded-full bg-ember animate-pulse" />
            {t("hero.badge")}
          </motion.div>

          <motion.h1
            variants={reveal} custom={1} initial="hidden" animate="show"
            className="font-display font-black text-[13vw] sm:text-6xl md:text-7xl xl:text-[5.2rem] leading-[1.08] mb-2"
          >
            {t("hero.h1a")}
            <br />
            <span className="grad-text">{t("hero.h1b")}</span>
          </motion.h1>

          <motion.p
            variants={reveal} custom={2} initial="hidden" animate="show"
            className="font-grotesk tracking-[0.35em] text-[11px] sm:text-sm text-cream/50 mb-6"
            dir="ltr"
          >
            {t("hero.sub_en")}
          </motion.p>

          <motion.p
            variants={reveal} custom={3} initial="hidden" animate="show"
            className="max-w-xl text-base md:text-lg leading-relaxed text-cream/65 mb-9"
          >
            {t("hero.p")}
          </motion.p>

          <motion.div variants={reveal} custom={4} initial="hidden" animate="show"
            className="flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="rounded-full bg-gradient-to-r from-ember-light via-ember to-ember-deep px-8 py-3.5 text-sm md:text-base font-black text-white hover:-translate-y-1 hover:shadow-[0_16px_40px_-10px_rgba(249,122,43,0.8)] transition-all duration-300"
            >
              {t("hero.cta1")}
            </a>
            <a
              href="#order"
              className="rounded-full border-2 border-cream/20 px-8 py-3.5 text-sm md:text-base font-black text-cream hover:border-ember hover:text-ember transition-all duration-300"
            >
              {t("hero.cta2")}
            </a>
            <a
              href={waLink(quickOrderMsg(lang === "ar" ? "استفسار عام من الهيرو" : "General inquiry"))}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#25D366] hover:gap-3 transition-all"
            >
              <WaIcon /> {t("hero.cta_wa")}
            </a>
          </motion.div>
        </div>

        {/* image column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: lang === "ar" ? 3 : -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="relative z-10"
        >
          <div className="relative aspect-[4/5] max-h-[70vh] rounded-[2rem] overflow-hidden ember-glow border border-white/10">
            <HeroCarousel />
            {/* frame accents */}
            <div className="absolute top-4 right-4 rounded-full bg-ink/70 backdrop-blur px-4 py-1.5 text-xs font-grotesk tracking-widest text-ember-light border border-ember/30">
              DV · {String(2024).slice(2)}—{(new Date().getFullYear() + "").slice(2)}
            </div>
          </div>
          {/* floating mini card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -right-2 md:-right-6 rounded-2xl bg-ink-2/95 backdrop-blur border border-white/10 px-5 py-4 shadow-2xl"
          >
            <p className="font-display font-black text-2xl grad-text leading-none mb-1">6+</p>
            <p className="text-xs text-cream/60">{lang === "ar" ? "مسارات إنتاج متكاملة" : "Integrated production lines"}</p>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/40 hover:text-ember transition-colors"
      >
        <span className="text-[11px] font-grotesk tracking-[0.3em] uppercase">{t("hero.scroll")}</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="w-px h-8 bg-gradient-to-b from-ember to-transparent" />
      </motion.a>
    </section>
  );
}
