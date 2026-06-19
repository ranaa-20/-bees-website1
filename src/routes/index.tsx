import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Leaf,
  Sprout,
  Heart,
  Shield,
  Zap,
  Brain,
  Flower2,
  Droplets,
  ArrowUp,
  ChevronLeft,
} from "lucide-react";

import heroImg from "@/assets/hero-bees.jpg";
import honeyImg from "@/assets/product-honey.jpg";
import beeswaxImg from "@/assets/product-beeswax.jpg";
import royalImg from "@/assets/product-royal-jelly.jpg";
import propolisImg from "@/assets/product-propolis.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "الخلية الذهبية — عسل نقي ومنتجات النحل وفوائدها" },
      {
        name: "description",
        content:
          "اكتشف عالم النحل وسحر العسل النقي وشمع العسل والغذاء الملكي والعكبر، وتعرّف على دور النحل في حماية كوكبنا.",
      },
      { property: "og:title", content: "الخلية الذهبية — عسل نقي ومنتجات النحل" },
      {
        property: "og:description",
        content:
          "احتفاء بالنحل وعطاياه الذهبية: العسل، شمع العسل، الغذاء الملكي والعكبر.",
      },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "عن النحل", href: "#about" },
  { label: "المنتجات", href: "#products" },
  { label: "الفوائد", href: "#benefits" },
  { label: "البيئة", href: "#environment" },
  { label: "المعرض", href: "#gallery" },
];

const PRODUCTS = [
  {
    name: "عسل خام",
    img: honeyImg,
    desc: "عسل غير مُرشَّح يُجمع ببطء، غني بالإنزيمات الطبيعية وحبوب اللقاح ورائحة الزهور العميقة.",
    tag: "الأكثر مبيعًا",
  },
  {
    name: "شمع عسل نقي",
    img: beeswaxImg,
    desc: "قوالب وشموع شمع عسل مصنوعة يدويًا — احتراق نظيف ورائحة طبيعية، مثالية للحرف والعناية بالبشرة.",
    tag: "حرفي",
  },
  {
    name: "غذاء ملكات النحل",
    img: royalImg,
    desc: "غذاء الملكة الخارق. غني بالبروتينات وفيتامينات (B) والأحماض الأمينية التي تغذّي البشرة والحيوية.",
    tag: "سوبر فود",
  },
  {
    name: "خلاصة العكبر (البروبوليس)",
    img: propolisImg,
    desc: "مضاد حيوي طبيعي. مركّز راتنجي مشهور بدعم المناعة والعناية بالحلق.",
    tag: "للمناعة",
  },
];

const BENEFITS = [
  { icon: Heart, title: "صحة القلب", text: "مضادات الأكسدة في العسل الخام تدعم الكوليسترول الصحي والدورة الدموية." },
  { icon: Shield, title: "تعزيز المناعة", text: "العكبر والعسل الخام يقوّيان دفاعات الجسم الطبيعية." },
  { icon: Zap, title: "طاقة طبيعية", text: "الجلوكوز والفركتوز النقي يمنحان وقودًا نظيفًا ومستدامًا للجسم والعقل." },
  { icon: Brain, title: "صفاء ذهني", text: "عناصر غذاء الملكات تدعم التركيز والمزاج المتوازن." },
  { icon: Droplets, title: "بشرة متألقة", text: "شمع العسل والعسل يرطّبان ويعالجان ويحميان — طقس جمال منذ قرون." },
  { icon: Sprout, title: "صحة الأمعاء", text: "مركبات بريبيوتيك تغذّي البكتيريا النافعة وتدعم الهضم الصحي." },
];

const PRODUCT_BENEFITS = [
  {
    product: "عسل خام",
    benefits: [
      "يعزز صحة الجهاز المناعي ويقاوم العدوى",
      "مصدر طبيعي للطاقة السريعة والمستدامة",
      "يساعد على التئام الجروح والحروق البسيطة",
      "يحسن جودة النوم ويهدئ الأعصاب",
      "غني بمضادات الأكسدة التي تحمي الخلايا",
    ],
  },
  {
    product: "شمع عسل نقي",
    benefits: [
      "يرطب البشرة بعمق ويحميها من الجفاف",
      "يُستخدم في صناعة الشموع الطبيعية النظيفة",
      "يحمي الشفاه من التشقق والجفاف",
      "يساعد في تثبيت العطور والزيوت الطبيعية",
      "خالي من المواد الكيميائية الضارة والبارافين",
    ],
  },
  {
    product: "غذاء ملكات النحل",
    benefits: [
      "يزود الجسم بالبروتينات والأحماض الأمينية الأساسية",
      "يساعد في إبطاء علامات الشيخوخة المبكرة",
      "يعزز النشاط والحيوية اليومية",
      "يدعم صحة الجهاز العصبي والوظائف الإدراكية",
      "يُحسّن من وظائف الجهاز الهضمي والتمثيل الغذائي",
    ],
  },
  {
    product: "خلاصة العكبر (البروبوليس)",
    benefits: [
      "مضاد حيوي طبيعي قوي ضد البكتيريا والفطريات",
      "يدعم صحة الفم والأسنان ويحمي من التسوس",
      "يعزز جهاز المناعة ويقاوم الالتهابات",
      "يُسرّع التئام الجروح وإصلاح الأنسجة",
      "يحمي من الالتهابات الفيروسية الموسمية",
    ],
  },
];

const GALLERY = [g1, g2, g3, g4, g5, g6];

function Index() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-lg shadow-soft border-b border-border/60"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-honey shadow-honey">
              <span className="text-lg">🐝</span>
            </span>
            <span className="font-display text-xl font-bold tracking-tight">
              الخلية الذهبية
            </span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="relative text-sm font-medium text-foreground/80 transition-colors hover:text-accent after:absolute after:-bottom-1 after:right-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#products"
            className="hidden rounded-full bg-gradient-honey px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-honey transition-transform hover:scale-105 md:inline-block"
          >
            تسوّق العسل
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 md:hidden"
            aria-label="القائمة"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
        {open && (
          <div className="border-t border-border bg-background/95 backdrop-blur md:hidden">
            <ul className="flex flex-col px-6 py-4">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-base font-medium text-foreground/80"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative min-h-screen overflow-hidden">
        <img
          src={heroImg}
          alt="نحل على قرص عسل يقطر عند الغروب"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brown-deep/70 via-brown-deep/45 to-brown-deep/85" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-6 pt-24">
          <span className="animate-fade-up rounded-full border border-honey/40 bg-honey/15 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-honey backdrop-blur">
            نقي · خام · دفعات صغيرة
          </span>
          <h1
            className="mt-6 max-w-4xl animate-fade-up font-display text-5xl font-black leading-[1.15] text-cream sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ animationDelay: "0.1s" }}
          >
            ذهبٌ سائل،{" "}
            <span className="bg-gradient-to-r from-honey to-amber-deep bg-clip-text text-transparent">
              مباشرةً من الخلية
            </span>
            .
          </h1>
          <p
            className="mt-6 max-w-2xl animate-fade-up text-base text-cream/85 sm:text-lg"
            style={{ animationDelay: "0.2s" }}
          >
            منذ آلاف السنين والنحل يصنع أعظم غذاء على وجه الأرض. اكتشف العسل وشمع العسل والغذاء
            الملكي والعكبر — يُجمع بعناية ويصلك كما هو في الطبيعة.
          </p>
          <div
            className="mt-10 flex animate-fade-up flex-wrap gap-4"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-honey px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-honey transition-transform hover:scale-105"
            >
              استكشف المنتجات <ChevronLeft size={18} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-cream/40 bg-cream/10 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur transition-colors hover:bg-cream/20"
            >
              لماذا النحل مهم؟
            </a>
          </div>

          <dl className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["100%", "خام وغير مُرشَّح"],
              ["+12", "نوعًا زهريًا"],
              ["80%", "من المحاصيل يلقّحها النحل"],
              ["20 سنة", "حرفة تربية النحل"],
            ].map(([n, l]) => (
              <div key={l} className="border-r-2 border-honey/60 pr-4">
                <dt className="font-display text-3xl font-bold text-cream">{n}</dt>
                <dd className="text-xs tracking-wider text-cream/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              عن النحل
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              مهندسون صغار لكوكب حيّ.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              النحل من أهم الكائنات على وجه الأرض. وهو ينتقل من زهرة إلى أخرى بحثًا عن الرحيق،
              يلقّح النباتات التي تُغذّي كل نظام بيئي تقريبًا — بما في ذلك نحن.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              ثلث ما نأكله موجود بفضل الملقّحات. النحل يدعم بساتيننا وزهورنا البرية وغاباتنا
              ومزارعنا. حمايته ليست عاطفة — بل بقاء.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { i: Flower2, t: "التلقيح", d: "70% من النباتات المزهرة تعتمد على النحل." },
                { i: Leaf, t: "التنوع البيولوجي", d: "النحل يحافظ على موائل آلاف الأنواع." },
              ].map(({ i: Icon, t, d }) => (
                <div
                  key={t}
                  className="rounded-2xl border border-border bg-card p-5 shadow-soft"
                >
                  <Icon className="text-accent" size={26} />
                  <h3 className="mt-3 font-display text-lg font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-honey">
              <img
                src={g1}
                alt="نحلة تجمع حبوب اللقاح على عبّاد الشمس"
                width={900}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-card p-5 shadow-soft sm:block">
              <p className="font-display text-3xl font-bold text-accent">+200 مليون</p>
              <p className="text-xs tracking-wider text-muted-foreground">
                زهرة تزورها خلية واحدة يوميًا
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="bg-gradient-warm py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              منتجات النحل
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              أربع هدايا ذهبية من الخلية.
            </h2>
            <p className="mt-4 text-muted-foreground">
              كل عبوة شراكة مع النحل — يُجمع برفق ويُعبّأ خامًا ولا يُخلط أبدًا.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p) => (
              <article
                key={p.name}
                className="group overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-honey"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute right-4 top-4 rounded-full bg-gradient-honey px-3 py-1 text-xs font-bold text-primary-foreground shadow-honey">
                    {p.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-all hover:gap-2"
                  >
                    اعرف المزيد <ChevronLeft size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              الفوائد الصحية
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              عافية بطعمٍ طبيعيٍّ حلو.
            </h2>
            <p className="mt-4 text-muted-foreground">
              العسل الخام ومنتجات النحل تُغذّي وتُشفي منذ آلاف السنين، والعلم الحديث يُثبت
              يوميًا ما يعرفه النحّالون منذ القدم.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-honey"
              >
                <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-gradient-honey opacity-10 transition-opacity group-hover:opacity-20" />
                <div className="relative">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-honey text-primary-foreground shadow-honey">
                    <Icon size={26} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENVIRONMENT */}
      <section
        id="environment"
        className="relative overflow-hidden bg-brown-deep py-24 text-cream sm:py-32"
      >
        <img
          src={g2}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-brown-deep via-brown-deep/85 to-brown-deep/40" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] text-honey">
              الأهمية البيئية
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              بلا نحل، لا حصاد. <br />
              بلا حصاد، لا نحن.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              يلقّح النحل نحو 80% من النباتات المزهرة في العالم وثلث ما نأكله. التفاح واللوز
              والتوت والقهوة والكاكاو — كلها تختفي بدونه. ومع ذلك أعداد النحل في تراجع خطير
              بسبب فقدان الموائل والمبيدات وتغيّر المناخ.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "ازرع زهورًا صديقة للملقّحات وأشرطة من الزهور البرية.",
                "تجنّب المبيدات واختر المنتجات العضوية والمحلية.",
                "ادعم النحّالين الصغار وحافظ على الموائل البرية.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-honey/20 text-honey">
                    ✓
                  </span>
                  <span className="text-cream/90">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["80%", "من المحاصيل يلقّحها النحل"],
              ["1/3", "من كل وجبة نأكلها"],
              ["+20 ألف", "نوع نحل معروف عالميًا"],
              ["235 مليار $", "القيمة العالمية للتلقيح"],
            ].map(([n, l]) => (
              <div
                key={l}
                className="rounded-3xl border border-honey/20 bg-cream/5 p-6 backdrop-blur"
              >
                <p className="font-display text-4xl font-black text-honey">{n}</p>
                <p className="mt-2 text-sm text-cream/80">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              المعرض
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              عالمٌ يستحق الحماية.
            </h2>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3">
            {GALLERY.map((src, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-3xl shadow-soft ${
                  i === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <img
                  src={src}
                  alt="نحل وأقراص عسل وزهور"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ aspectRatio: "1 / 1" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT BENEFITS */}
      <section id="product-benefits" className="bg-gradient-warm py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-[0.25em] text-accent">
              فوائد المنتجات
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              كل منتج يحمل كنزًا من الفوائد.
            </h2>
            <p className="mt-4 text-muted-foreground">
              تعرّف على ما يقدّمه كل منتج من منتجات النحل لصحتك وجمالك وطاقتك.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {PRODUCT_BENEFITS.map((pb) => (
              <div
                key={pb.product}
                className="rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-honey"
              >
                <h3 className="font-display text-2xl font-bold text-accent">{pb.product}</h3>
                <ul className="mt-6 space-y-3">
                  {pb.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-honey text-xs font-bold text-primary-foreground">
                        ✓
                      </span>
                      <span className="text-foreground/85">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-brown-deep text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-honey text-lg">
                🐝
              </span>
              <span className="font-display text-xl font-bold">الخلية الذهبية</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-cream/70">
              عسل ومنتجات نحل من مناحل عائلية بدفعات صغيرة — تُصنع باحترام للنحل وللأرض التي
              يرعاها.
            </p>
          </div>
          <div>
            <h4 className="font-display text-base font-semibold text-honey">روابط سريعة</h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/70">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-honey">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-cream/60 sm:flex-row">
            <p>© {new Date().getFullYear()} منحل الخلية الذهبية. جميع الحقوق محفوظة.</p>
            <p>صُنع بحبٍّ للنحل.</p>
          </div>
        </div>
      </footer>

      {/* BACK TO TOP */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="العودة للأعلى"
        className={`fixed bottom-6 left-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-gradient-honey text-primary-foreground shadow-honey transition-all duration-300 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}

