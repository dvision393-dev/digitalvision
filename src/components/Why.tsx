import { motion } from "framer-motion";
import { useI18n } from "../i18n";

const POINTS = [
  ["why.p1", "M12 3l9 5-9 5-9-5 9-5zm0 10l9-5v8l-9 5-9-5V8l9 5z"],
  ["why.p2", "M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"],
  ["why.p3", "M12 2a10 10 0 100 20 10 10 0 000-20zm1 10.6l-4 2.4v-6l4 2.4 4-2.4v6l-4-2.4z"],
  ["why.p4", "M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8-6.1-3.4-6.1 3.4 1.4-6.8L2.2 9.1l6.9-.8L12 2z"],
  ["why.p5", "M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"],
  ["why.p6", "M12 2l9 4.5v5c0 5-3.8 9.3-9 10.5-5.2-1.2-9-5.5-9-10.5v-5L12 2zm-1.2 13.5l6-6-1.4-1.4-4.6 4.6-2.2-2.2-1.4 1.4 3.6 3.6z"],
];

const ANSWERS: Record<string, { ar: string; en: string }> = {
  "why.p1": { ar: "حلول إعلانية متكاملة في مكان واحد", en: "Complete advertising solutions in one place" },
  "why.p2": { ar: "معدات وتقنيات إنتاج متنوعة", en: "Diverse production equipment & technologies" },
  "why.p3": { ar: "دقة في التنفيذ والاهتمام بالتفاصيل", en: "Precise execution & attention to detail" },
  "why.p4": { ar: "تصميمات مخصصة لكل عميل", en: "Custom designs for every client" },
  "why.p5": { ar: "تنوع الخامات والمنتجات", en: "Wide variety of materials & products" },
  "why.p6": { ar: "جودة تليق بعلامتك التجارية", en: "Quality worthy of your brand" },
};

export function Why() {
  const { t, lang } = useI18n();
  return (
    <section id="why" className="relative py-24 md:py-32 bg-ink-2/40 overflow-hidden grain">
      <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] rounded-full bg-ember/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="font-grotesk text-xs tracking-[0.4em] uppercase text-ember mb-4">— {t("why.kicker")}</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-4xl md:text-6xl leading-tight mb-16 max-w-3xl">
          {t("why.h")}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {POINTS.map(([key, path], idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-white/8 bg-ink/70 p-7 overflow-hidden"
            >
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-ember/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ember/20 to-ember-deep/10 border border-ember/25 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ember">
                  <path d={path} />
                </svg>
              </div>
              <h3 className="font-display font-bold text-lg md:text-xl leading-snug">
                {lang === "ar" ? ANSWERS[key].ar : ANSWERS[key].en}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
