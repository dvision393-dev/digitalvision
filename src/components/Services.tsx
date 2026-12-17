import { motion } from "framer-motion";
import { SERVICES } from "../data/brand";
import { useI18n, waLink } from "../i18n";
import { quickOrderMsg, WaIcon } from "./WhatsApp";

// كل خدمة تخضع إزاحة/ترتيب مختلف — شبكة تحريرية غير متماثلة
const layouts = [
  "lg:flex-row",
  "lg:flex-row-reverse lg:mt-10",
  "lg:flex-row lg:-mt-6",
  "lg:flex-row-reverse lg:mt-6",
  "lg:flex-row lg:mt-10",
  "lg:flex-row-reverse lg:-mt-6",
];

export function Services() {
  const { t, lang } = useI18n();
  return (
    <section id="services" className="relative py-24 md:py-32 bg-ink-2/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="font-grotesk text-xs tracking-[0.4em] uppercase text-ember mb-4">— {t("services.kicker")}</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-4xl md:text-6xl leading-tight mb-16 max-w-3xl">
          {t("services.h")}
        </motion.h2>

        <div className="space-y-20 md:space-y-28">
          {SERVICES.map((s, idx) => {
            const copy = lang === "ar" ? s.ar : s.en;
            const flip = layouts[idx % layouts.length];
            return (
              <motion.article
                key={s.id}
                id={`service-${s.id}`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col ${flip} gap-8 lg:gap-14 items-center`}
              >
                {/* images — تراكب غير متماثل */}
                <div className="relative w-full lg:w-1/2 shrink-0">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
                    <motion.img
                      src={s.imgs[0]}
                      alt={copy.title}
                      loading="lazy"
                      initial={{ scale: 1.15 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s]"
                    />
                  </div>
                  <div className="absolute -bottom-6 right-6 md:-right-6 w-1/2 aspect-[4/3] rounded-xl overflow-hidden border border-white/15 shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 hidden sm:block">
                    <img src={s.imgs[1]} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <span className="absolute -top-8 -left-2 font-grotesk font-bold text-7xl md:text-8xl text-white/[0.06] select-none pointer-events-none">
                    {s.num}
                  </span>
                </div>

                {/* text */}
                <div className="w-full lg:w-1/2">
                  <h3 className="font-display font-black text-3xl md:text-4xl mb-4 group-hover:text-ember-light transition-colors duration-300">
                    {copy.title}
                  </h3>
                  <p className="text-cream/60 leading-relaxed mb-6">{copy.desc}</p>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-8">
                    {copy.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-cream/75">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-ember shrink-0 group-hover:scale-125 transition-transform" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#portfolio"
                      className="relative inline-flex items-center gap-2 font-bold text-ember-light text-sm group/link"
                    >
                      <span className="border-b border-ember/40 group-hover/link:border-ember pb-0.5 transition-colors">{t("services.more")}</span>
                      <span className="group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1 transition-transform">←</span>
                    </a>
                    <a
                      href={waLink(quickOrderMsg(copy.title))}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 px-5 py-2.5 text-sm font-bold text-[#25D366] hover:bg-[#25D366]/10 hover:-translate-y-0.5 transition-all"
                    >
                      <WaIcon className="w-4 h-4" /> {t("services.wa")}
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
