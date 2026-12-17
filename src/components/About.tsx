import { motion } from "framer-motion";
import { useI18n } from "../i18n";

export function About() {
  const { t, lang } = useI18n();
  const values = [
    ["about.v1", "about.v1d"],
    ["about.v2", "about.v2d"],
    ["about.v3", "about.v3d"],
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
        {/* left: kicker + values */}
        <div>
          <motion.p
            initial={{ opacity: 0, x: lang === "ar" ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7 }}
            className="font-grotesk text-xs tracking-[0.4em] uppercase text-ember mb-4"
          >
            — {t("about.kicker")}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-black text-4xl md:text-5xl leading-tight mb-10"
          >
            {t("about.h")}
          </motion.h2>

          <div className="space-y-4">
            {values.map(([k, d], idx) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ x: lang === "ar" ? -6 : 6 }}
                className="group relative rounded-2xl border border-white/8 bg-ink-2/60 p-5 md:p-6 overflow-hidden"
              >
                <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-ember-light to-ember-deep opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-start gap-4">
                  <span className="font-grotesk font-bold text-ember/40 text-lg pt-0.5">0{idx + 1}</span>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-1 group-hover:text-ember-light transition-colors">{t(k)}</h3>
                    <p className="text-sm text-cream/55 leading-relaxed">{t(d)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* right: text + image */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-lg md:text-xl leading-relaxed text-cream/75 mb-6"
          >
            {t("about.p1")}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg leading-relaxed text-cream/55 mb-10"
          >
            {t("about.p2")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="grid grid-cols-[1.2fr_0.8fr] gap-4 items-stretch">
              <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] group">
                <img
                  src="/photos/935607416_122182376270682919_4238787482247369206_n.jpg"
                  alt="Digital Vision workshop"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[3/4] group mt-8">
                <img
                  src="/photos/872142465_122179092356682919_2689372871679176959_n.jpg"
                  alt="Digital Vision acrylic work"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="absolute -top-4 left-0 font-grotesk text-[10rem] leading-none font-bold text-white/[0.04] select-none pointer-events-none">
              DV
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
