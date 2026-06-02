import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Instagram } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import Navbar from "@/components/navbar";

const featuredServices = [
  {
    id: "massage",
    img: "/massage.png",
    color: "from-stone-900/70",
  },
  {
    id: "skincare",
    img: "/skincare.png",
    color: "from-stone-900/60",
  },
  {
    id: "naturopathic",
    img: "/interior.png",
    color: "from-stone-900/65",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

export default function Home() {
  const { locale, t } = useLanguage();
  const ph = t.pages.home;

  const featuredData = featuredServices.map((f) => ({
    ...f,
    service: t.services.find((s) => s.id === f.id)!,
  }));

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative h-screen flex flex-col justify-end pb-20 md:pb-28 px-6 md:px-12">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.png"
            alt="Be Well with Inas spa interior"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/5" />
        </div>

        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={locale + "-eyebrow"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xs uppercase tracking-widest text-white/95 mb-5 font-semibold drop-shadow-md"
              >
                Be Well with Inas Medi-Spa
              </motion.p>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.h1
                key={locale + "-hero-h"}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45 }}
                className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] mb-7 text-foreground"
              >
                {t.hero.heading1}{" "}
                <em className="text-primary not-italic">{t.hero.heading2}</em>
              </motion.h1>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p
                key={locale + "-hero-sub"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="text-lg md:text-xl max-w-lg text-foreground/70 mb-10 leading-relaxed font-light"
              >
                {t.hero.sub}
              </motion.p>
            </AnimatePresence>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/book"
                data-testid="link-hero-book"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-widest font-medium hover:bg-primary/90 hover:scale-105 transition-all duration-200 shadow-lg"
              >
                {t.hero.ctaPrimary} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                data-testid="link-hero-services"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-foreground/30 text-foreground text-sm uppercase tracking-widest font-medium hover:border-primary hover:text-primary transition-all duration-200"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Welcome + Stats ──────────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
          >
            <AnimatePresence mode="wait">
              <motion.div key={locale + "-welcome"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <motion.p variants={itemVariants} className="text-xs uppercase tracking-widest text-primary mb-4">
                  {ph.welcomeEyebrow}
                </motion.p>
                <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl mb-7 leading-[1.15]">
                  {ph.welcomeHeading}
                </motion.h2>
                <motion.p variants={itemVariants} className="text-foreground/65 text-lg leading-relaxed font-light max-w-md">
                  {ph.welcomeBody}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="grid grid-cols-3 gap-6"
          >
            {([ph.stat1, ph.stat2, ph.stat3] as { value: string; label: string }[]).map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="text-center p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-sm transition-all duration-300"
              >
                <p className="font-serif text-4xl md:text-5xl text-primary mb-2">{stat.value}</p>
                <p className="text-xs uppercase tracking-widest text-foreground/50 leading-snug">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Featured Services ────────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-card rounded-t-[3rem] md:rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mb-16"
          >
            <AnimatePresence mode="wait">
              <motion.div key={locale + "-feat-head"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <motion.p variants={itemVariants} className="text-xs uppercase tracking-widest text-primary mb-4">
                  {ph.featuredEyebrow}
                </motion.p>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                  <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-6xl">
                    {ph.featuredHeading}
                  </motion.h2>
                  <motion.div variants={itemVariants}>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary font-medium hover:text-foreground transition-colors group"
                    >
                      {ph.viewAllServices}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                </div>
                <motion.p variants={itemVariants} className="text-foreground/55 text-lg font-light mt-4 max-w-xl">
                  {ph.featuredSub}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* 3-card grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {featuredData.map((item, i) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`relative overflow-hidden rounded-3xl group cursor-pointer ${i === 0 ? "md:row-span-2 md:h-full min-h-[340px]" : "min-h-[280px]"}`}
                style={i === 0 ? { minHeight: "560px" } : {}}
              >
                <Link href="/services">
                  <img
                    src={item.img}
                    alt={item.service.title}
                    className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${item.color} to-transparent`} />
                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <p className="font-serif text-white text-2xl mb-1">{item.service.title}</p>
                    <p className="text-white/70 text-sm font-light line-clamp-2">{item.service.description}</p>
                    <div className="flex items-center gap-2 mt-4 text-white/80 text-xs uppercase tracking-widest group-hover:text-white transition-colors">
                      {t.servicesSection.from} {item.service.startingFrom}
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Inas Teaser ──────────────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="aspect-[3/4] rounded-3xl overflow-hidden order-2 md:order-1"
          >
            <img
              src="/massage.png"
              alt="Inas performing treatment"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="order-1 md:order-2"
          >
            <AnimatePresence mode="wait">
              <motion.div key={locale + "-inas"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <motion.p variants={itemVariants} className="text-xs uppercase tracking-widest text-primary mb-4">
                  {ph.inasTeaserEyebrow}
                </motion.p>
                <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl mb-7">
                  {ph.inasTeaserHeading}
                </motion.h2>
                <motion.p variants={itemVariants} className="text-foreground/65 text-lg leading-relaxed font-light mb-8 max-w-md">
                  {ph.inasTeaserBody}
                </motion.p>
                <motion.div variants={itemVariants} className="flex flex-col gap-4">
                  <Link
                    href="/about"
                    data-testid="link-meet-inas"
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-medium text-primary hover:text-foreground transition-colors group"
                  >
                    {ph.inasTeaserCta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a
                    href="https://www.instagram.com/inas_alshanaa"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-home-instagram"
                    className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-primary transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    @inas_alshanaa
                  </a>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── Gallery Strip ────────────────────────────────────────── */}
      <section className="px-6 md:px-12 pb-0 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="mb-8"
          >
            <AnimatePresence mode="wait">
              <motion.p key={locale + "-gal"} variants={itemVariants} className="text-xs uppercase tracking-widest text-primary">
                {ph.galleryEyebrow}
              </motion.p>
            </AnimatePresence>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-48 md:h-64">
            {["/hero.png", "/skincare.png", "/interior.png", "/massage.png"].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="rounded-2xl overflow-hidden group"
              >
                <img
                  src={src}
                  alt="Spa atmosphere"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="mt-0 py-28 px-6 md:px-12 bg-primary text-primary-foreground text-center rounded-t-[3rem] md:rounded-t-[4rem]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
        >
          <AnimatePresence mode="wait">
            <motion.div key={locale + "-cta"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <h2 className="font-serif text-5xl md:text-7xl mb-7">{t.cta.heading}</h2>
              <p className="text-primary-foreground/75 text-lg md:text-xl font-light mb-12 max-w-xl mx-auto leading-relaxed">
                {t.cta.sub}
              </p>
              <Link
                href="/book"
                data-testid="button-schedule-visit"
                className="inline-flex items-center gap-3 bg-background text-primary px-10 py-5 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 font-medium shadow-xl"
              >
                {t.cta.button} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      <footer className="bg-primary pt-10 pb-8 text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light border-t border-primary-foreground/10">
        <p>&copy; {new Date().getFullYear()} Be Well with Inas Medi-Spa. {t.footer}</p>
      </footer>
    </div>
  );
}
