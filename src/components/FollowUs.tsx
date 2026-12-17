import { motion } from "framer-motion";
import { BRAND, useI18n } from "../i18n";
import { FbIcon, TikTokIcon, WaIcon } from "./WhatsApp";

export function FollowUs() {
  const { t } = useI18n();
  const cards = [
    {
      href: BRAND.facebook,
      icon: <FbIcon className="w-8 h-8" />,
      label: t("follow.fb"),
      handle: "Facebook",
      color: "#1877F2",
      external: true,
    },
    {
      href: BRAND.tiktok,
      icon: <TikTokIcon className="w-8 h-8" />,
      label: t("follow.tt"),
      handle: "@digital_vision7",
      color: "#ffffff",
      external: true,
    },
    {
      href: BRAND.whatsappUrl,
      icon: <WaIcon className="w-8 h-8" />,
      label: t("follow.wa"),
      handle: "+20 155 898 2539",
      color: "#25D366",
      external: true,
    },
  ];

  return (
    <section id="follow" className="relative py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8 text-center">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="font-grotesk text-xs tracking-[0.4em] uppercase text-ember mb-4">— {t("follow.kicker")}</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-4xl md:text-6xl leading-tight mb-5">
          {t("follow.h")}
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
          className="text-cream/55 text-lg max-w-xl mx-auto mb-14">
          {t("follow.p")}
        </motion.p>

        <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {cards.map((c, i) => (
            <motion.a
              key={c.handle}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative rounded-3xl border border-white/10 bg-ink-2/70 p-8 flex flex-col items-center gap-4 overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(60% 60% at 50% 0%, ${c.color}22, transparent)` }}
              />
              <span
                className="relative flex items-center justify-center w-16 h-16 rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                style={{ color: c.color, background: `${c.color}14` }}
              >
                {c.icon}
              </span>
              <div className="relative">
                <p className="font-display font-bold text-lg">{c.label}</p>
                <p dir="ltr" className="font-grotesk text-xs text-cream/45 mt-1">{c.handle}</p>
              </div>
              <span className="relative text-xs font-bold text-cream/40 group-hover:text-ember transition-colors flex items-center gap-1">
                {t("pf.view")} <span className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">↗</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
