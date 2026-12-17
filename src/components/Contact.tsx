import { useState } from "react";
import { motion } from "framer-motion";
import { BRAND, waLink } from "../i18n";
import { useI18n } from "../i18n";
import { FbIcon, TikTokIcon, WaIcon, orderMessage } from "./WhatsApp";

const FIELD =
  "w-full rounded-xl bg-ink/70 border border-white/10 px-4 py-3 text-sm text-cream placeholder:text-cream/30 focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/25 transition-all";

export function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    desc: "",
    size: "",
    qty: "",
    material: "",
    notes: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const phoneOk = /^[+\d][\d\s-]{6,}$/.test(form.phone.trim());
    if (!form.name.trim() || !phoneOk || !form.desc.trim()) {
      setError(!phoneOk && form.phone.trim() ? t("form.err_phone") : t("form.required"));
      return;
    }
    const url = waLink(orderMessage({ ...form, fileName: file ? file.name : "" }));
    setSentUrl(url);
    setSuccess(true);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => setSuccess(false), 6000);
  };

  const serviceOptions = [
    t("nav.services"),
    "ليزر و CNC راوتر / Laser & CNC",
    "حلول الطباعة / Printing",
    "دروع وجوائز / Awards",
    "سبليميشن / Sublimation",
    "ديكورات خشب وأكريليك / Decor",
    "دفاتر ومطبوعات مكتبية / Office printing",
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-ink-2/40 overflow-hidden grain">
      <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full bg-ember/10 blur-[140px]" />
      <div id="order" className="absolute -top-24" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="font-grotesk text-xs tracking-[0.4em] uppercase text-ember mb-4">— {t("contact.kicker")}</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-4xl md:text-6xl leading-tight mb-6">
          {t("contact.h")}
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="text-cream/55 text-lg mb-6 max-w-2xl">
          {t("contact.wa_msg")}
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
          href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-base font-black text-[#062e14] mb-16 hover:-translate-y-1 hover:shadow-[0_16px_40px_-10px_rgba(37,211,102,0.7)] transition-all"
        >
          <WaIcon className="w-5 h-5" /> {t("contact.wa_btn")}
        </motion.a>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
          {/* contact channels */}
          <div className="space-y-4">
            <InfoCard icon={<WaIcon className="w-5 h-5 text-[#25D366]" />} label={t("nav.contact")} value={BRAND.phonePlaceholder} href={BRAND.whatsappUrl} />
            <InfoCard icon={<FbIcon className="w-5 h-5 text-[#1877F2]" />} label="Facebook" value="Digital Vision" href={BRAND.facebook} />
            <InfoCard icon={<TikTokIcon className="w-5 h-5 text-cream" />} label="TikTok" value="@digital_vision7" href={BRAND.tiktok} />
            <InfoCard icon={<MapIcon />} label={t("contact.location")} value={t("contact.map_cta")} href={BRAND.mapPlaceholder} />
          </div>

          {/* order form */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={submit}
            className="rounded-3xl border border-white/10 bg-ink/70 p-6 md:p-9"
          >
            <h3 className="font-display font-black text-2xl mb-7">{t("contact.form")}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block sm:col-span-1">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.name")} *</span>
                <input required value={form.name} onChange={set("name")} className={FIELD} placeholder="—" />
              </label>
              <label className="block sm:col-span-1">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.phone")} *</span>
                <input required dir="ltr" inputMode="tel" value={form.phone} onChange={set("phone")} className={FIELD} placeholder="+20 1XX XXX XXXX" />
              </label>
              <label className="block sm:col-span-2">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.service")}</span>
                <select value={form.service} onChange={set("service")} className={FIELD}>
                  <option value="">—</option>
                  {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.desc")} *</span>
                <textarea required rows={3} value={form.desc} onChange={set("desc")} className={`${FIELD} resize-y`} placeholder="—" />
              </label>
              <label className="block sm:col-span-1">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.size")} <em className="not-italic text-cream/30">({t("form.optional")})</em></span>
                <input value={form.size} onChange={set("size")} className={FIELD} placeholder="30×40 cm" />
              </label>
              <label className="block sm:col-span-1">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.qty")} <em className="not-italic text-cream/30">({t("form.optional")})</em></span>
                <input type="number" min={1} value={form.qty} onChange={set("qty")} className={FIELD} placeholder="1" />
              </label>
              <label className="block sm:col-span-2">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.material")} <em className="not-italic text-cream/30">({t("form.optional")})</em></span>
                <input value={form.material} onChange={set("material")} className={FIELD} placeholder="—" />
              </label>
              <label className="block sm:col-span-2">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.file")} <em className="not-italic text-cream/30">({t("form.optional")})</em></span>
                <input
                  type="file" accept="image/*,.pdf"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="w-full rounded-xl bg-ink/70 border border-white/10 px-4 py-2.5 text-sm text-cream/60 file:mr-3 file:rounded-lg file:border-0 file:bg-ember/15 file:px-4 file:py-2 file:text-ember-light file:text-xs file:font-bold cursor-pointer"
                />
                <span className="block text-[11px] text-cream/35 mt-1.5">{t("form.file_hint")}</span>
              </label>
              <label className="block sm:col-span-2">
                <span className="block text-xs font-bold text-cream/60 mb-1.5">{t("form.notes")} <em className="not-italic text-cream/30">({t("form.optional")})</em></span>
                <textarea rows={2} value={form.notes} onChange={set("notes")} className={`${FIELD} resize-y`} placeholder="—" />
              </label>
            </div>

            {error && (
              <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>
            )}
            {success && (
              <motion.p
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3 text-sm text-[#7CEBA3]"
              >
                ✓ {t("form.success")}{" "}
                {sentUrl && <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="underline font-bold">WhatsApp ↗</a>}
              </motion.p>
            )}

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-base font-black text-[#062e14] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(37,211,102,0.6)] transition-all"
            >
              <WaIcon className="w-5 h-5" /> {t("form.submit")}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5 text-ember">
      <path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function InfoCard({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <motion.a
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      whileHover={{ x: 6 }}
      href={href}
      target="_blank" rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-ink/60 px-6 py-5 hover:border-ember/40 transition-colors"
    >
      <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 border border-white/10">{icon}</span>
      <span>
        <span className="block text-[11px] font-grotesk tracking-widest uppercase text-cream/40">{label}</span>
        <span dir="auto" className="block font-bold text-cream group-hover:text-ember-light transition-colors">{value}</span>
      </span>
      <span className="ms-auto text-cream/25 group-hover:text-ember transition-colors">↗</span>
    </motion.a>
  );
}
