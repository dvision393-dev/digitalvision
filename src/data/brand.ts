export const BRAND = {
  nameAr: "الرؤية الرقمية",
  nameEn: "Digital Vision",
  whatsappUrl: "https://iwtsp.com/201558982539",
  waNumber: "201558982539",
  facebook:
    "https://www.facebook.com/photo.php?fbid=122093236160682919&set=pb.61570487570687.-2207520000&type=3",
  tiktok: "https://www.tiktok.com/@digital_vision7?_t=ZS-8yOq0YqMV0y&_r=1",
  phonePlaceholder: "+20 155 898 2539",
  mapPlaceholder: "https://maps.google.com/?q=Digital+Vision",
} as const;

export const waLink = (msg: string) =>
  `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(msg)}`;

// فهرس الصور الحقيقية — تصنيفها مبني على تحليل محتوى كل صورة فعلياً
const P = (n: string) => `/photos/${n}`;

export type CategoryId =
  | "signage"
  | "acrylic"
  | "awards"
  | "laser"
  | "print"
  | "sublimation"
  | "wood";

export interface Project {
  img: string;
  cat: CategoryId;
  tall?: boolean;
}

export const CATEGORIES: Record<CategoryId, { ar: string; en: string }> = {
  signage: { ar: "واجهات وحروف بارزة", en: "Signage & 3D Letters" },
  acrylic: { ar: "لافتات وأعمال أكريليك", en: "Acrylic Works" },
  awards: { ar: "دروع وجوائز تكريم", en: "Awards & Trophies" },
  laser: { ar: "أعمال الليزر والراوتر", en: "Laser & CNC" },
  print: { ar: "مطبوعات دعائية", en: "Print & Stationery" },
  sublimation: { ar: "هدايا ومنتجات سبليميشن", en: "Sublimation Gifts" },
  wood: { ar: "ديكورات خشبية", en: "Wooden Decor" },
};

export const PROJECTS: Project[] = [
  { img: P("469549715_122093553680682919_2536562100534061833_n.jpg"), cat: "awards", tall: true },
  { img: P("472532358_122128500182562033_7879785165586281476_n.jpg"), cat: "awards" },
  { img: P("495241829_122126737658682919_1890157413674308458_n.jpg"), cat: "awards" },
  { img: P("495448183_122126582078682919_7487007852200027108_n.jpg"), cat: "awards", tall: true },
  { img: P("510975204_122134983452682919_6204151125987116920_n.jpg"), cat: "acrylic" },
  { img: P("512658831_122134983638682919_7494738479852270524_n.jpg"), cat: "acrylic" },
  { img: P("514159636_122135660042682919_9083540730077731521_n.jpg"), cat: "signage" },
  { img: P("516239161_122136388292682919_3053341674384202433_n.jpg"), cat: "laser", tall: true },
  { img: P("529323953_122139536822682919_5828766543565696884_n.jpg"), cat: "print" },
  { img: P("533526926_122140457234682919_891728923351413586_n.jpg"), cat: "awards" },
  { img: P("534552560_122140457480682919_6218746672902163905_n.jpg"), cat: "acrylic" },
  { img: P("550525942_122144084804682919_7168473770297637188_n.jpg"), cat: "awards" },
  { img: P("555125568_122144315246682919_2150112673987565640_n.jpg"), cat: "print" },
  { img: P("579633275_122148531416682919_242440630009657642_n.jpg"), cat: "awards" },
  { img: P("585868732_122149761146682919_2247262243586247644_n.jpg"), cat: "awards", tall: true },
  { img: P("628184276_122156420996682919_1682428312569473242_n.jpg"), cat: "acrylic" },
  { img: P("711466770_122165851724682919_5732938698341440068_n.jpg"), cat: "acrylic" },
  { img: P("711802842_122165851820682919_5614867856685585641_n.jpg"), cat: "wood" },
  { img: P("820016957_122175036536682919_5355384078459441113_n.jpg"), cat: "signage" },
  { img: P("863186838_122178142682682919_1240033454119589178_n.jpg"), cat: "awards" },
  { img: P("865652965_122179000964682919_5260956108639123888_n.jpg"), cat: "awards" },
  { img: P("872142465_122179092356682919_2689372871679176959_n.jpg"), cat: "wood", tall: true },
  { img: P("903579994_122180095904682919_464190501995773935_n.jpg"), cat: "awards" },
  { img: P("904863968_122180074964682919_454325664426308194_n.jpg"), cat: "print" },
  { img: P("933529285_122182175678682919_4950783354926019386_n.jpg"), cat: "awards" },
  { img: P("935607416_122182376270682919_4238787482247369206_n.jpg"), cat: "signage", tall: true },
];

export const HERO_IMAGES = [
  P("469549715_122093553680682919_2536562100534061833_n.jpg"),
  P("872142465_122179092356682919_2689372871679176959_n.jpg"),
  P("935607416_122182376270682919_4238787482247369206_n.jpg"),
  P("495448183_122126582078682919_7487007852200027108_n.jpg"),
  P("516239161_122136388292682919_3053341674384202433_n.jpg"),
  P("820016957_122175036536682919_5355384078459441113_n.jpg"),
];

export const SERVICES = [
  {
    id: "laser",
    num: "01",
    ar: { title: "ليزر و CNC راوتر", desc: "قص وحفر بالليزر بدقة ميكرونية، تشكيل الأكريليك والخشب، وتنفيذ المجسمات والتصميمات المخصصة على أحدث ماكينات CNC Router لكل الخامات.", items: ["قص وحفر بالليزر", "تشكيل الأكريليك والخشب", "CNC Router للأخشاب والخامات", "مجسمات وتصميمات مخصصة"] },
    en: { title: "Laser & CNC Router", desc: "Micro-precision laser cutting and engraving, acrylic and wood shaping, and fully custom 3D builds on modern CNC routers for every material.", items: ["Laser cutting & engraving", "Acrylic & wood shaping", "CNC Router for wood & materials", "Custom builds & prototypes"] },
    imgs: [P("516239161_122136388292682919_3053341674384202433_n.jpg"), P("872142465_122179092356682919_2689372871679176959_n.jpg")],
  },
  {
    id: "printing",
    num: "02",
    ar: { title: "حلول الطباعة", desc: "طباعة داخلية وخارجية بجودة عالية: بنرات وفليكس، استيكرات وملصقات، كروت وبروشورات وكل المطبوعات الدعائية التي تعبّر عن علامتك.", items: ["طباعة داخلية وخارجية", "بنرات وفليكس", "استيكرات وملصقات", "كروت وبروشورات ومطبوعات"] },
    en: { title: "Printing Solutions", desc: "High-quality indoor and outdoor printing: banners, flex, stickers, labels, cards, brochures and every promotional print your brand needs.", items: ["Indoor & outdoor printing", "Banners & flex", "Stickers & labels", "Cards, brochures & prints"] },
    imgs: [P("529323953_122139536822682919_5828766543565696884_n.jpg"), P("904863968_122180074964682919_454325664426308194_n.jpg")],
  },
  {
    id: "awards",
    num: "03",
    ar: { title: "الدروع والجوائز", desc: "دروع تكريم من الأكريليك والكريستال، أوسكار الجوائز، ودروع الشركات والمؤسسات وحفلات التخرج — تنفيذ يليق بأهم لحظات التكريم.", items: ["دروع تكريم", "دروع أكريليك وكريستال", "أوسكار الجوائز", "دروع شركات وحفلات تخرج"] },
    en: { title: "Awards & Recognition", desc: "Acrylic and crystal trophies, award Oscars, and corporate, institutional and graduation plaques — crafted to honour the moment.", items: ["Recognition plaques", "Acrylic & crystal shields", "Award Oscars", "Corporate & graduation awards"] },
    imgs: [P("469549715_122093553680682919_2536562100534061833_n.jpg"), P("495448183_122126582078682919_7487007852200027108_n.jpg")],
  },
  {
    id: "sublimation",
    num: "04",
    ar: { title: "الطباعة الحرارية وسبليميشن", desc: "طباعة حرارية على المنتجات المخصصة والهدايا الدعائية — حلول متكاملة للمنتجات والخامات المناسبة لأفكار الهدايا الذكية.", items: ["الطباعة الحرارية", "هدايا دعائية", "منتجات مخصصة", "طباعة على منتجات وخامات متنوعة"] },
    en: { title: "Sublimation Printing", desc: "Heat-transfer printing on custom products and promotional gifts — complete solutions for the right materials and products.", items: ["Heat-transfer printing", "Promotional gifts", "Custom products", "Multi-material printing"] },
    imgs: [P("555125568_122144315246682919_2150112673987565640_n.jpg"), P("529323953_122139536822682919_5828766543565696884_n.jpg")],
  },
  {
    id: "decor",
    num: "05",
    ar: { title: "ديكورات خشب وأكريليك", desc: "ديكورات خشبية، حروف بارزة مضيئة، واجهات محلات ولافتات أكريليك — حلول ديكور إعلاني كامل من التصميم حتى التركيب.", items: ["ديكورات خشبية", "حروف بارزة", "واجهات المحلات", "لافتات وأعمال أكريليك"] },
    en: { title: "Decorative Wood & Acrylic", desc: "Wooden decor, illuminated 3D letters, storefront facades and acrylic signage — complete advertising decor from design to installation.", items: ["Wooden decor", "3D letters", "Storefront facades", "Acrylic signs & displays"] },
    imgs: [P("872142465_122179092356682919_2689372871679176959_n.jpg"), P("935607416_122182376270682919_4238787482247369206_n.jpg")],
  },
  {
    id: "office",
    num: "06",
    ar: { title: "الدفاتر والمطبوعات المكتبية", desc: "طباعة الدفاتر والكشاكيل، الأجندات السنوية، دفاتر الفواتير والروشتات، وكل المطبوعات المكتبية المخصصة لشغلك.", items: ["دفاتر وكشاكيل", "أجندات سنوية", "دفاتر فواتير وروشتات", "مطبوعات مكتبية مخصصة"] },
    en: { title: "Notebooks & Office Printing", desc: "Notebook and pad printing, yearly agendas, invoice books and prescription pads — every custom office print for your business.", items: ["Notebooks & pads", "Yearly agendas", "Invoice books & prescriptions", "Custom office prints"] },
    imgs: [P("534552560_122140457480682919_6218746672902163905_n.jpg"), P("904863968_122180074964682919_454325664426308194_n.jpg")],
  },
] as const;
