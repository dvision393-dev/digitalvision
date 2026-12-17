import { BRAND, useI18n } from "../i18n";
import { FbIcon, TikTokIcon, WaIcon } from "./WhatsApp";

export function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="relative border-t border-white/8 py-14">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid md:grid-cols-3 gap-10 items-start">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-ember-light via-ember to-ember-deep font-display font-black text-xl text-ink">
              DV
            </span>
            <span>
              <span className="block font-grotesk font-bold text-sm tracking-wide">DIGITAL VISION</span>
              <span className="block text-[11px] text-cream/50">{lang === "ar" ? "الرؤية الرقمية للدعاية والإعلان" : "Advertising & Production"}</span>
            </span>
          </div>
          <p className="text-sm text-cream/50 leading-relaxed">{t("footer.tag")}</p>
        </div>

        <div className="md:justify-self-center">
          <p className="font-display font-bold mb-4">{t("footer.follow")}</p>
          <div className="flex gap-3">
            <FootIcon href={BRAND.facebook} label="Facebook" hover="#1877F2"><FbIcon /></FootIcon>
            <FootIcon href={BRAND.tiktok} label="TikTok" hover="#ffffff"><TikTokIcon /></FootIcon>
            <FootIcon href={BRAND.whatsappUrl} label="WhatsApp" hover="#25D366"><WaIcon /></FootIcon>
          </div>
        </div>

        <div className="md:justify-self-end text-sm text-cream/40">
          <p className="font-grotesk tracking-widest text-cream/30 text-xs mb-2 uppercase">Digital Vision © {new Date().getFullYear()}</p>
          <p>{t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}

function FootIcon({ href, label, hover, children }: { href: string; label: string; hover: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{ ["--h" as string]: hover }}
      className="flex items-center justify-center w-11 h-11 rounded-full border border-white/12 text-cream/60 hover:text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--h)] hover:border-transparent hover:shadow-[0_10px_25px_-8px_var(--h)]"
    >
      {children}
    </a>
  );
}
