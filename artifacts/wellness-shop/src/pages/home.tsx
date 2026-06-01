import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight,
  Leaf,
  Sparkles,
  Droplets,
  Sun,
  Zap,
  Eye,
  Hand,
  Instagram,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const SERVICE_ICONS: Record<string, React.ElementType> = {
  naturopathic: Leaf,
  haircare: Sparkles,
  massage: Droplets,
  skincare: Sun,
  laser: Zap,
  eyebrows: Eye,
  nails: Hand,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  const { locale, setLocale, t } = useLanguage();
  const [activeServiceId, setActiveServiceId] = useState(t.services[0].id);

  const activeService = t.services.find((s) => s.id === activeServiceId) ?? t.services[0];

  function scrollToPricing(id: string) {
    setActiveServiceId(id);
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 md:px-12 flex justify-between items-center">
        <div className="font-serif text-2xl tracking-tight text-foreground drop-shadow-sm">
          Wellness Shop
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-foreground drop-shadow-sm">
            <Link href="#about" className="hover:text-primary transition-colors">{t.nav.about}</Link>
            <Link href="#services" className="hover:text-primary transition-colors">{t.nav.services}</Link>
            <Link href="#pricing" className="hover:text-primary transition-colors">{t.nav.pricing}</Link>
            <Link href="#contact" className="hover:text-primary transition-colors">{t.nav.contact}</Link>
          </div>

          {/* Language Toggle */}
          <div
            className="flex items-center rounded-full border border-foreground/20 overflow-hidden text-xs uppercase tracking-widest bg-background/60 backdrop-blur-sm"
            data-testid="language-toggle"
          >
            <button
              onClick={() => setLocale("en")}
              data-testid="button-lang-en"
              className={`px-3 py-1.5 transition-colors duration-200 ${
                locale === "en"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLocale("fr")}
              data-testid="button-lang-fr"
              className={`px-3 py-1.5 transition-colors duration-200 ${
                locale === "fr"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              FR
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-screen flex items-end pb-24 md:pb-32 px-6 md:px-12 pt-32">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.png"
            alt="Serene wellness spa interior"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.h1
                key={locale + "-hero"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-6 text-foreground"
              >
                {t.hero.heading1}{" "}
                <span className="italic text-primary">{t.hero.heading2}</span>
              </motion.h1>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p
                key={locale + "-hero-sub"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="text-lg md:text-xl max-w-xl text-foreground/80 mb-10 leading-relaxed font-light"
              >
                {t.hero.sub}
              </motion.p>
            </AnimatePresence>
            <a
              href="#services"
              data-testid="link-explore-services"
              className="group inline-flex items-center gap-3 border-b border-foreground pb-2 text-sm uppercase tracking-widest hover:text-primary hover:border-primary transition-colors duration-300"
            >
              {t.hero.cta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About / Inas */}
      <section id="about" className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={locale + "-about"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <motion.p variants={itemVariants} className="text-xs uppercase tracking-widest text-primary mb-4">
                    {t.about.eyebrow}
                  </motion.p>
                  <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl mb-6">
                    {t.about.name}
                  </motion.h2>
                  <motion.p variants={itemVariants} className="text-foreground/70 text-lg leading-relaxed max-w-md font-light mb-6">
                    {t.about.bio}
                  </motion.p>
                  <motion.a
                    variants={itemVariants}
                    href="https://www.instagram.com/inas_alshanaa"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-instagram"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors duration-300 font-medium"
                  >
                    <Instagram className="w-4 h-4" />
                    @inas_alshanaa
                  </motion.a>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
          <div className="flex-1 relative aspect-[3/4] w-full md:max-w-md ml-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="w-full h-full overflow-hidden rounded-2xl"
            >
              <img
                src="/massage.png"
                alt="Wellness therapy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-32 px-6 md:px-12 bg-card rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 md:mb-28 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={locale + "-services-heading"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-serif text-4xl md:text-6xl mb-6">{t.servicesSection.heading}</h2>
                <p className="text-foreground/70 text-lg font-light">{t.servicesSection.sub}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {t.services.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Sparkles;
              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  data-testid={`card-service-${service.id}`}
                  className="group p-8 rounded-3xl bg-background hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-md cursor-pointer"
                  onClick={() => scrollToPricing(service.id)}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-2xl mb-3">{service.title}</h3>
                  <p className="text-foreground/60 font-light leading-relaxed mb-6 text-sm">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-foreground/40 uppercase tracking-widest">
                      {t.servicesSection.from} {service.startingFrom}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      {t.servicesSection.viewMenu} <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Pricing Menu */}
      <section id="pricing" className="py-32 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={locale + "-pricing-heading"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-serif text-4xl md:text-6xl mb-4">{t.pricingSection.heading}</h2>
                <p className="text-foreground/60 text-lg font-light">{t.pricingSection.sub}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Service Tabs */}
          <div className="flex flex-wrap gap-3 mb-16">
            {t.services.map((service) => (
              <button
                key={service.id}
                data-testid={`tab-service-${service.id}`}
                onClick={() => setActiveServiceId(service.id)}
                className={`px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
                  activeServiceId === service.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-background text-foreground/60 hover:text-foreground hover:bg-background/80"
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Active Service Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeServiceId + locale}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-background rounded-3xl p-8 md:p-12 shadow-sm"
            >
              {(() => {
                const Icon = SERVICE_ICONS[activeService.id] ?? Sparkles;
                return (
                  <>
                    <div className="flex items-start gap-4 mb-10">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="font-serif text-3xl md:text-4xl mb-2">{activeService.title}</h3>
                        <p className="text-foreground/60 font-light text-sm max-w-xl leading-relaxed">
                          {activeService.description}
                        </p>
                      </div>
                    </div>

                    {/* Bio (Naturopathic only) */}
                    {"bio" in activeService && activeService.bio && (
                      <div className="mb-10 p-6 rounded-2xl bg-primary/5 border border-primary/10">
                        <p className="text-foreground/70 text-sm leading-relaxed mb-4 font-light">
                          {activeService.bio.text}
                        </p>
                        <a
                          href={`https://www.instagram.com/${activeService.bio.instagram}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="link-inas-instagram"
                          className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors font-medium"
                        >
                          <Instagram className="w-4 h-4" />
                          @{activeService.bio.instagram}
                        </a>
                      </div>
                    )}

                    {/* Menu Groups */}
                    <div className="space-y-10">
                      {activeService.menuGroups.map((group, gi) => (
                        <div key={gi}>
                          {group.label && (
                            <p className="text-xs uppercase tracking-widest text-primary mb-5 pb-2 border-b border-primary/20">
                              {group.label}
                            </p>
                          )}
                          <div className="space-y-1">
                            {group.items.map((item, ii) => (
                              <div
                                key={ii}
                                data-testid={`item-menu-${activeService.id}-${ii}`}
                                className={`flex items-baseline justify-between py-3.5 border-b border-foreground/[0.06] -mx-4 px-4 rounded-xl transition-colors hover:bg-primary/[0.03] ${
                                  item.highlight ? "bg-primary/5" : ""
                                }`}
                              >
                                <div>
                                  <span
                                    className={`font-light text-sm ${
                                      item.highlight ? "font-medium text-foreground" : "text-foreground/80"
                                    }`}
                                  >
                                    {item.name}
                                  </span>
                                  {item.note && (
                                    <span className="ml-3 text-xs text-foreground/40 italic">{item.note}</span>
                                  )}
                                </div>
                                <span
                                  className={`text-sm tabular-nums ml-6 shrink-0 ${
                                    item.highlight
                                      ? "text-primary font-semibold"
                                      : item.price
                                      ? "text-foreground/70"
                                      : "text-foreground/30 italic"
                                  }`}
                                >
                                  {item.price ?? t.pricingSection.onConsultation}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 md:py-24 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 md:gap-12 h-[60vh] md:h-[80vh]">
          <div className="flex-1 rounded-3xl overflow-hidden relative group">
            <img
              src="/skincare.png"
              alt="Botanical skincare"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700" />
          </div>
          <div className="flex-1 rounded-3xl overflow-hidden relative group hidden md:block">
            <img
              src="/interior.png"
              alt="Spa interior details"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="py-32 px-6 md:px-12 bg-primary text-primary-foreground text-center rounded-t-[3rem] md:rounded-t-[5rem]"
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={locale + "-cta"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-serif text-5xl md:text-7xl mb-8">{t.cta.heading}</h2>
                <p className="text-primary-foreground/80 text-lg md:text-xl font-light mb-12 max-w-xl mx-auto">
                  {t.cta.sub}
                </p>
                <button
                  data-testid="button-schedule-visit"
                  className="bg-background text-primary px-10 py-5 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 font-medium shadow-xl"
                >
                  {t.cta.button}
                </button>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <footer className="bg-primary pt-12 pb-8 text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Wellness Shop. {t.footer}</p>
      </footer>
    </div>
  );
}
