// يصلح ترميز ملف i18n.tsx — يعيد كتابة القسم المتلف من الترجمة بترميز UTF-8 سليم
import fs from "fs";

const dict = {
  "nav.home": "الرئيسية|Home",
  "nav.about": "من نحن|About",
  "nav.services": "خدماتنا|Services",
  "nav.portfolio": "أعمالنا|Portfolio",
  "nav.why": "لماذا نحن|Why Us",
  "nav.contact": "تواصل معنا|Contact",
  "nav.order": "اطلب مشروعك|Order Now",
  "nav.lang": "EN|ع",
  "hero.badge": "دعاية · طباعة · تصنيع · إبداع|Advertising · Print · Fabrication · Craft",
  "hero.h1a": "نحوّل أفكارك إلى|We turn your ideas",
  "hero.h1b": "واقع يلفت الأنظار|into eye-catching reality",
  "hero.sub_en": "WE TURN CREATIVE VISIONS INTO REALITY|WE TURN CREATIVE VISIONS INTO REALITY",
  "hero.p": "في Digital Vision، نجمع بين الإبداع والتكنولوجيا ودقة التنفيذ لنقدم حلولاً متكاملة في الدعاية والإعلان والطباعة والتصنيع، ونحوّل كل فكرة إلى تجربة بصرية استثنائية.|At Digital Vision, we combine creativity, technology and execution precision to deliver integrated advertising, printing and fabrication solutions — turning every idea into an exceptional visual experience.",
  "hero.cta1": "اكتشف أعمالنا|Explore Our Work",
  "hero.cta2": "اطلب مشروعك الآن|Start Your Project",
  "hero.cta_wa": "اطلب الآن عبر واتساب|Order via WhatsApp",
  "hero.scroll": "اسحب للأسفل|Scroll",
  "about.kicker": "من نحن|About Us",
  "about.h": "وجهتك للإبداع والحلول الإعلانية المتكاملة|Your destination for creativity & integrated ad solutions",
  "about.p1": "الرؤية الرقمية Digital Vision هي وجهتك للإبداع والحلول الإعلانية المتكاملة. نقدم مجموعة متنوعة من خدمات التصميم والطباعة والتصنيع باستخدام أحدث التقنيات، مع اهتمام استثنائي بالتفاصيل وجودة الخامات ودقة التنفيذ.|Digital Vision is your destination for creativity and integrated advertising solutions. We offer a wide range of design, printing and fabrication services using the latest technologies, with exceptional attention to detail, material quality and execution precision.",
  "about.p2": "نؤمن أن كل مشروع يحمل فرصة لصناعة شيء مختلف، لذلك نعمل على تحويل أفكار عملائنا إلى منتجات وهوية بصرية تعكس تميزهم وتترك انطباعاً لا يُنسى.|We believe every project is a chance to make something different — so we turn our clients' ideas into products and visual identities that reflect their uniqueness and leave an unforgettable impression.",
  "about.v1": "الإبداع والابتكار|Creativity & Innovation",
  "about.v1d": "أفكار جديدة وتنفيذ غير تقليدي في كل مشروع.|Fresh ideas and unconventional execution in every project.",
  "about.v2": "الجودة ودقة التفاصيل|Quality & Precision",
  "about.v2d": "خامات مختارة بعناية وتنفيذ لا يعرف التهاون.|Carefully selected materials and execution with zero compromise.",
  "about.v3": "الالتزام والتميز في التنفيذ|Commitment & Excellence",
  "about.v3d": "التزام بالمواعيد وجودة تليق بعلامتك التجارية.|On-time delivery and quality worthy of your brand.",
  "services.kicker": "خدماتنا|Our Services",
  "services.h": "حلول متكاملة من الفكرة إلى التنفيذ|Integrated solutions, from idea to execution",
  "services.more": "استكشف المشاريع|Explore projects",
  "services.wa": "اطلب الآن عبر واتساب|Order via WhatsApp",
  "pf.kicker": "معرض أعمالنا|Our Portfolio",
  "pf.h": "أعمال حقيقية… حكاية صنعتها أيدينا|Real work, crafted by our hands",
  "pf.all": "الكل|All",
  "pf.view": "عرض المشروع|View project",
  "pf.order": "اطلب مثلك الآن|Order similar",
  "pf.empty": "لا توجد أعمال في هذا التصنيف بعد.|No works in this category yet.",
  "pf.note": "جميع الأعمال المعروضة هي مشاريع حقيقية نُفذت في Digital Vision.|All showcased works are real projects executed at Digital Vision.",
  "why.kicker": "لماذا Digital Vision؟|Why Digital Vision?",
  "why.h": "لأن علامتك تستحق أكثر من مجرد تنفيذ|Because your brand deserves more than just execution",
  "follow.kicker": "تابعنا|Follow Us",
  "follow.h": "تابع إبداعنا أينما كنا|Follow our creativity wherever we are",
  "follow.p": "اكتشف أحدث أعمالنا ومشروعاتنا وتابع كل جديد من Digital Vision.|Discover our latest works and projects, and follow everything new from Digital Vision.",
  "follow.fb": "فيسبوك|Facebook",
  "follow.tt": "تيك توك|TikTok",
  "follow.wa": "واتساب|WhatsApp",
  "contact.kicker": "تواصل معنا|Contact Us",
  "contact.h": "عندك فكرة؟ خلينا ننفذها مع بعض.|Got an idea? Let's build it together.",
  "contact.phone": "رقم الهاتف|Phone",
  "contact.location": "موقعنا على الخريطة|Find us on the map",
  "contact.map_cta": "افتح الخريطة|Open map",
  "contact.wa_msg": "عندك مشروع أو فكرة جديدة؟ تواصل معانا وخلينا نحول فكرتك لواقع.|Got a project or a new idea? Contact us and let's turn it into reality.",
  "contact.wa_btn": "تواصل معنا عبر واتساب|Contact us on WhatsApp",
  "contact.form": "نموذج طلب سريع|Quick order form",
  "form.name": "اسم العميل|Customer name",
  "form.phone": "رقم الهاتف|Phone number",
  "form.service": "اختيار الخدمة أو المنتج|Service or product",
  "form.desc": "وصف الطلب والتفاصيل|Order description",
  "form.size": "المقاس أو الأبعاد|Size / dimensions",
  "form.qty": "الكمية المطلوبة|Quantity",
  "form.material": "الخامة أو اللون (إن وجد)|Material / color (if any)",
  "form.file": "رفع صورة أو ملف مرجعي|Upload a reference image or file",
  "form.file_hint": "سيتم مشاركة الملف معك عبر واتساب بعد إرسال الطلب.|The file will be shared with you on WhatsApp after sending the order.",
  "form.notes": "ملاحظات إضافية|Additional notes",
  "form.submit": "إرسال الطلب عبر واتساب|Send order via WhatsApp",
  "form.success": "تم تجهيز طلبك! جاري فتح واتساب…|Your order is ready! Opening WhatsApp…",
  "form.required": "برجاء إدخال الاسم ورقم الهاتف ووصف الطلب.|Please enter your name, phone and order description.",
  "form.err_name": "الاسم مطلوب|Name is required",
  "form.err_phone": "رقم هاتف غير صالح|Invalid phone number",
  "form.err_desc": "الوصف مطلوب|Description is required",
  "form.optional": "اختياري|optional",
  "footer.rights": "جميع الحقوق محفوظة|All rights reserved",
  "footer.tag": "الدعاية والإعلان — من الفكرة إلى الواقع|Advertising & production — from idea to reality",
  "footer.follow": "تابعنا|Follow us",
  "common.close": "إغلاق|Close",
  "wa.float_label": "اطلب عبر واتساب|Order on WhatsApp",
};

const dictSrc = Object.entries(dict)
  .map(([k, v]) => {
    const [ar, en] = v.split("|");
    const esc = (s) => s.replace(/'/g, "\\'");
    return `  "${k}": { ar: "${esc(ar)}", en: "${esc(en)}" },`;
  })
  .join("\n");

const head = `import {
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
`;

const tail = `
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
`;

fs.writeFileSync(new URL("../src/i18n.tsx", import.meta.url), head + dictSrc + tail, "utf8");
console.log("i18n.tsx rewritten OK");
