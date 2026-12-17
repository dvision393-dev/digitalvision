import { motion } from "framer-motion";
import { BRAND, waLink, useI18n } from "../i18n";

export function WaIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2zm5.8 14.14c-.24.68-1.42 1.3-1.96 1.35-.5.05-1.13.24-3.8-.79-3.21-1.27-5.24-4.56-5.4-4.77-.15-.21-1.27-1.7-1.27-3.24 0-1.54.8-2.3 1.09-2.61.29-.3.63-.38.84-.38.21 0 .42 0 .6.01.2.01.46-.07.71.55.26.63.88 2.17.96 2.33.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.19-.33.42-.47.56-.16.16-.32.33-.14.64.18.31.8 1.31 1.71 2.12 1.17 1.04 2.15 1.37 2.46 1.52.31.16.49.13.67-.08.18-.21.77-.89.98-1.2.21-.31.42-.26.7-.15.29.1 1.82.86 2.13 1.01.31.16.52.24.6.37.08.14.08.78-.16 1.51z" />
    </svg>
  );
}

export function FbIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M24 12.07C24 5.44 18.63.05 12 .05S0 5.44 0 12.07c0 5.99 4.39 10.96 10.13 11.88v-8.4H7.08v-3.48h3.04V9.44c0-3.02 1.8-4.69 4.54-4.69 1.32 0 2.7.24 2.7.24v2.97h-1.52c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.48h-2.8v8.4C19.61 23.03 24 18.06 24 12.07z" />
    </svg>
  );
}

export function TikTokIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.39-1.11 1-1.36 1.71-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export function WaButton({
  message,
  label,
  variant = "solid",
  className = "",
  productName,
}: {
  message: string;
  label?: string;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  productName?: string;
}) {
  const { t } = useI18n();
  const styles =
    variant === "solid"
      ? "bg-[#25D366] text-[#062e14] hover:bg-[#1fbe5b]"
      : variant === "outline"
        ? "border border-[#25D366]/60 text-[#25D366] hover:bg-[#25D366]/10"
        : "text-[#25D366] hover:text-white";
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(37,211,102,0.5)] ${styles} ${className}`}
    >
      <WaIcon />
      <span>{label ?? (productName ? t("hero.cta_wa") : t("contact.wa_btn"))}</span>
    </a>
  );
}

export const orderMessage = (fields: Record<string, string>) => {
  const lines = [
    "مرحباً Digital Vision 👋",
    "",
    "أرغب في طلب منتج جديد.",
    "",
    `اسم العميل: ${fields.name || "-"}`,
    `رقم الهاتف: ${fields.phone || "-"}`,
    `نوع الخدمة: ${fields.service || "-"}`,
    `تفاصيل الطلب: ${fields.desc || "-"}`,
    `المقاس: ${fields.size || "-"}`,
    `الكمية: ${fields.qty || "-"}`,
    `الخامة / اللون: ${fields.material || "-"}`,
  ];
  if (fields.fileName) lines.push(`ملف مرجعي: ${fields.fileName} (سيتم إرساله عبر المحادثة)`);
  if (fields.notes) lines.push(`ملاحظات: ${fields.notes}`);
  lines.push("", "برجاء التواصل معي لتأكيد تفاصيل الطلب والسعر وموعد التنفيذ.");
  return lines.join("\n");
};

export const quickOrderMsg = (service: string) =>
  orderMessage({ service, desc: service });

export function FloatingWhatsApp() {
  const { t } = useI18n();
  return (
    <motion.a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("wa.float_label")}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 left-6 z-50 group flex items-center gap-3"
    >
      <span className="hidden sm:block rounded-full bg-ink-3/90 backdrop-blur px-4 py-2 text-sm font-bold text-cream border border-white/10 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
        {t("wa.float_label")}
      </span>
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-[#062e14] shadow-[0_10px_35px_-5px_rgba(37,211,102,0.6)]">
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        <WaIcon className="w-7 h-7" />
      </span>
    </motion.a>
  );
}
