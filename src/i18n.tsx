import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { BRAND, waLink } from "./data/brand";

export type Lang = "ar" | "en";

interface I18nCtx {
  lang: Lang;
  t: (key: string) => string;
  toggle: () => void;
}

const Ctx = createContext<I18nCtx>({ lang: "ar", t: (k) => k, toggle: () => {} });

const dict: Record<string, { ar: string; en: string }> = {
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.about": { ar: "من نحن", en: "About" },
  "nav.services": { ar: "خدماتنا", en: "Services" },
  "nav.portfolio": { ar: "أعمالنا", en: "Portfolio" },
  "nav.why": { ar: "لماذا نحن", en: "Why Us" },
  "nav.contact": { ar: "تواصل معنا", en: "Contact" },
  "nav.order": { ar: "اطلب مشروعك", en: "Order Now" },
  "nav.lang": { ar: "EN", en: "ع" },
  "hero.badge": { ar: "دعاية · طباعة · تصنيع · إبداع", en: "Advertising · Print · Fabrication · Craft" },
  "hero.h1a": { ar: "نحوّل أفكارك إلى", en: "We turn your ideas" },
  "hero.h1b": { ar: "واقع يلفت الأنظار", en: "into eye-catching reality" },
  "hero.sub_en": { ar: "WE TURN CREATIVE VISIONS INTO REALITY", en: "WE TURN CREATIVE VISIONS INTO REALITY" },
  "hero.p": { ar: "في Digital Vision، نجمع بين الإبداع والتكنولوجيا ودقة التنفيذ لنقدم حلولاً متكاملة في الدعاية والإعلان والطباعة والتصنيع، ونحوّل كل فكرة إلى تجربة بصرية استثنائية.", en: "At Digital Vision, we combine creativity, technology and execution precision to deliver integrated advertising, printing and fabrication solutions — turning every idea into an exceptional visual experience." },
  "hero.cta1": { ar: "اكتشف أعمالنا", en: "Explore Our Work" },
  "hero.cta2": { ar: "اطلب مشروعك الآن", en: "Start Your Project" },
  "hero.cta_wa": { ar: "اطلب الآن عبر واتساب", en: "Order via WhatsApp" },
  "hero.scroll": { ar: "اسحب للأسفل", en: "Scroll" },
  "about.kicker": { ar: "من نحن", en: "About Us" },
  "about.h": { ar: "وجهتك للإبداع والحلول الإعلانية المتكاملة", en: "Your destination for creativity & integrated ad solutions" },
  "about.p1": { ar: "الرؤية الرقمية Digital Vision هي وجهتك للإبداع والحلول الإعلانية المتكاملة. نقدم مجموعة متنوعة من خدمات التصميم والطباعة والتصنيع باستخدام أحدث التقنيات، مع اهتمام استثنائي بالتفاصيل وجودة الخامات ودقة التنفيذ.", en: "Digital Vision is your destination for creativity and integrated advertising solutions. We offer a wide range of design, printing and fabrication services using the latest technologies, with exceptional attention to detail, material quality and execution precision." },
  "about.p2": { ar: "نؤمن أن كل مشروع يحمل فرصة لصناعة شيء مختلف، لذلك نعمل على تحويل أفكار عملائنا إلى منتجات وهوية بصرية تعكس تميزهم وتترك انطباعاً لا يُنسى.", en: "We believe every project is a chance to make something different — so we turn our clients\' ideas into products and visual identities that reflect their uniqueness and leave an unforgettable impression." },
  "about.v1": { ar: "الإبداع والابتكار", en: "Creativity & Innovation" },
  "about.v1d": { ar: "أفكار جديدة وتنفيذ غير تقليدي في كل مشروع.", en: "Fresh ideas and unconventional execution in every project." },
  "about.v2": { ar: "الجودة ودقة التفاصيل", en: "Quality & Precision" },
  "about.v2d": { ar: "خامات مختارة بعناية وتنفيذ لا يعرف التهاون.", en: "Carefully selected materials and execution with zero compromise." },
  "about.v3": { ar: "الالتزام والتميز في التنفيذ", en: "Commitment & Excellence" },
  "about.v3d": { ar: "التزام بالمواعيد وجودة تليق بعلامتك التجارية.", en: "On-time delivery and quality worthy of your brand." },
  "services.kicker": { ar: "خدماتنا", en: "Our Services" },
  "services.h": { ar: "حلول متكاملة من الفكرة إلى التنفيذ", en: "Integrated solutions, from idea to execution" },
  "services.more": { ar: "استكشف المشاريع", en: "Explore projects" },
  "services.wa": { ar: "اطلب الآن عبر واتساب", en: "Order via WhatsApp" },
  "pf.kicker": { ar: "معرض أعمالنا", en: "Our Portfolio" },
  "pf.h": { ar: "أعمال حقيقية… حكاية صنعتها أيدينا", en: "Real work, crafted by our hands" },
  "pf.all": { ar: "الكل", en: "All" },
  "pf.view": { ar: "عرض المشروع", en: "View project" },
  "pf.order": { ar: "اطلب مثلك الآن", en: "Order similar" },
  "pf.empty": { ar: "لا توجد أعمال في هذا التصنيف بعد.", en: "No works in this category yet." },
  "pf.note": { ar: "جميع الأعمال المعروضة هي مشاريع حقيقية نُفذت في Digital Vision.", en: "All showcased works are real projects executed at Digital Vision." },
  "why.kicker": { ar: "لماذا Digital Vision؟", en: "Why Digital Vision?" },
  "why.h": { ar: "لأن علامتك تستحق أكثر من مجرد تنفيذ", en: "Because your brand deserves more than just execution" },
  "follow.kicker": { ar: "تابعنا", en: "Follow Us" },
  "follow.h": { ar: "تابع إبداعنا أينما كنا", en: "Follow our creativity wherever we are" },
  "follow.p": { ar: "اكتشف أحدث أعمالنا ومشروعاتنا وتابع كل جديد من Digital Vision.", en: "Discover our latest works and projects, and follow everything new from Digital Vision." },
  "follow.fb": { ar: "فيسبوك", en: "Facebook" },
  "follow.tt": { ar: "تيك توك", en: "TikTok" },
  "follow.wa": { ar: "واتساب", en: "WhatsApp" },
  "contact.kicker": { ar: "تواصل معنا", en: "Contact Us" },
  "contact.h": { ar: "عندك فكرة؟ خلينا ننفذها مع بعض.", en: "Got an idea? Let\'s build it together." },
  "contact.phone": { ar: "رقم الهاتف", en: "Phone" },
  "contact.location": { ar: "موقعنا على الخريطة", en: "Find us on the map" },
  "contact.map_cta": { ar: "افتح الخريطة", en: "Open map" },
  "contact.wa_msg": { ar: "عندك مشروع أو فكرة جديدة؟ تواصل معانا وخلينا نحول فكرتك لواقع.", en: "Got a project or a new idea? Contact us and let\'s turn it into reality." },
  "contact.wa_btn": { ar: "تواصل معنا عبر واتساب", en: "Contact us on WhatsApp" },
  "contact.form": { ar: "نموذج طلب سريع", en: "Quick order form" },
  "form.name": { ar: "اسم العميل", en: "Customer name" },
  "form.phone": { ar: "رقم الهاتف", en: "Phone number" },
  "form.service": { ar: "اختيار الخدمة أو المنتج", en: "Service or product" },
  "form.desc": { ar: "وصف الطلب والتفاصيل", en: "Order description" },
  "form.size": { ar: "المقاس أو الأبعاد", en: "Size / dimensions" },
  "form.qty": { ar: "الكمية المطلوبة", en: "Quantity" },
  "form.material": { ar: "الخامة أو اللون (إن وجد)", en: "Material / color (if any)" },
  "form.file": { ar: "رفع صورة أو ملف مرجعي", en: "Upload a reference image or file" },
  "form.file_hint": { ar: "سيتم مشاركة الملف معك عبر واتساب بعد إرسال الطلب.", en: "The file will be shared with you on WhatsApp after sending the order." },
  "form.notes": { ar: "ملاحظات إضافية", en: "Additional notes" },
  "form.submit": { ar: "إرسال الطلب عبر واتساب", en: "Send order via WhatsApp" },
  "form.success": { ar: "تم تجهيز طلبك! جاري فتح واتساب…", en: "Your order is ready! Opening WhatsApp…" },
  "form.required": { ar: "برجاء إدخال الاسم ورقم الهاتف ووصف الطلب.", en: "Please enter your name, phone and order description." },
  "form.err_name": { ar: "الاسم مطلوب", en: "Name is required" },
  "form.err_phone": { ar: "رقم هاتف غير صالح", en: "Invalid phone number" },
  "form.err_desc": { ar: "الوصف مطلوب", en: "Description is required" },
  "form.optional": { ar: "اختياري", en: "optional" },
  "footer.rights": { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
  "footer.tag": { ar: "الدعاية والإعلان — من الفكرة إلى الواقع", en: "Advertising & production — from idea to reality" },
  "footer.follow": { ar: "تابعنا", en: "Follow us" },
  "common.close": { ar: "إغلاق", en: "Close" },
  "wa.float_label": { ar: "اطلب عبر واتساب", en: "Order on WhatsApp" },
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("dv-lang") as Lang) || "ar");

  useEffect(() => {
    localStorage.setItem("dv-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const t = useCallback((key: string) => dict[key]?.[lang] ?? key, [lang]);
  const toggle = useCallback(() => setLang((l) => (l === "ar" ? "en" : "ar")), []);

  return <Ctx.Provider value={{ lang, t, toggle }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
export { BRAND, waLink };
