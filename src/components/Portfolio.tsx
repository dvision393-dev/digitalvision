import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, PROJECTS, type CategoryId, type Project } from "../data/brand";
import { useI18n, waLink } from "../i18n";
import { quickOrderMsg } from "./WhatsApp";

type Filter = CategoryId | "all";

export function Portfolio() {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);

  const cats = useMemo(
    () => Object.entries(CATEGORIES).filter(([id]) => PROJECTS.some((p) => p.cat === id)) as [CategoryId, { ar: string; en: string }][],
    []
  );
  const shown = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <section id="portfolio" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="font-grotesk text-xs tracking-[0.4em] uppercase text-ember mb-4">— {t("pf.kicker")}</motion.p>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-black text-4xl md:text-6xl leading-tight max-w-2xl">
            {t("pf.h")}
          </motion.h2>
          <p className="text-xs text-cream/40 max-w-xs leading-relaxed">{t("pf.note")}</p>
        </div>

        {/* filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-12"
        >
          <FilterBtn active={filter === "all"} onClick={() => setFilter("all")}>{t("pf.all")}</FilterBtn>
          {cats.map(([id, label]) => (
            <FilterBtn key={id} active={filter === id} onClick={() => setFilter(id)}>
              {lang === "ar" ? label.ar : label.en}
            </FilterBtn>
          ))}
        </motion.div>

        {/* masonry grid */}
        <motion.div layout className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:balance]">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.figure
                key={p.img}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.55, delay: Math.min(i * 0.04, 0.4), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActive(p)}
                className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl border border-white/8 cursor-pointer"
              >
                <img
                  src={p.img}
                  alt={lang === "ar" ? CATEGORIES[p.cat].ar : CATEGORIES[p.cat].en}
                  loading="lazy"
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${p.tall ? "aspect-[3/4]" : "aspect-square"}`}
                />
                <figcaption className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-4">
                  <span className="text-[11px] font-grotesk tracking-widest text-ember-light mb-1 uppercase">
                    {lang === "ar" ? CATEGORIES[p.cat].ar : CATEGORIES[p.cat].en}
                  </span>
                  <span className="text-sm font-bold text-cream flex items-center gap-2">
                    {t("pf.view")} <span className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">→</span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
        {shown.length === 0 && <p className="text-cream/40 text-center py-16">{t("pf.empty")}</p>}
      </div>

      {/* fullscreen preview */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              className="relative max-w-4xl w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.img}
                alt=""
                className="max-h-[75vh] w-full object-contain rounded-2xl border border-white/10"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
                <div>
                  <span className="text-xs font-grotesk tracking-widest text-ember-light uppercase">
                    {lang === "ar" ? CATEGORIES[active.cat].ar : CATEGORIES[active.cat].en}
                  </span>
                  <p className="text-sm text-cream/50 mt-1">{t("pf.note")}</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={waLink(quickOrderMsg(lang === "ar" ? `طلب عمل مشابه: ${CATEGORIES[active.cat].ar}` : `Order similar: ${CATEGORIES[active.cat].en}`))}
                    target="_blank" rel="noopener noreferrer"
                    className="rounded-full bg-gradient-to-r from-ember to-ember-deep px-6 py-2.5 text-sm font-bold text-white hover:-translate-y-0.5 transition-transform"
                  >
                    {t("pf.order")}
                  </a>
                  <button
                    onClick={() => setActive(null)}
                    className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-bold text-cream/70 hover:text-cream hover:border-cream/50 transition-colors"
                  >
                    {t("common.close")}
                  </button>
                </div>
              </div>
              <button
                onClick={() => setActive(null)}
                aria-label={t("common.close")}
                className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-ember text-white font-bold shadow-lg hover:rotate-90 transition-transform"
              >✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function FilterBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 ${
        active
          ? "bg-gradient-to-r from-ember to-ember-deep text-white shadow-[0_8px_24px_-8px_rgba(249,122,43,0.7)]"
          : "border border-white/12 text-cream/60 hover:border-ember/50 hover:text-ember-light"
      }`}
    >
      {children}
    </button>
  );
}
