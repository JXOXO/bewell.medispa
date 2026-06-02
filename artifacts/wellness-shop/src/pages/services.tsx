import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Leaf, Sparkles, Droplets, Sun, Zap, Eye, Hand, Instagram } from "lucide-react";
import Navbar from "@/components/navbar";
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
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  const { locale, t } = useLanguage();
  const [activeServiceId, setActiveServiceId] = useState(t.services[0].id);
  const activeService = t.services.find((s) => s.id === activeServiceId) ?? t.services[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <AnimatePresence mode="wait">
              <motion.div key={locale} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <p className="text-xs uppercase tracking-widest text-primary mb-4">Be Well with Inas</p>
                <h1 className="font-serif text-5xl md:text-7xl mb-5">{t.pages.services.hero}</h1>
                <p className="text-foreground/60 text-lg font-light max-w-xl">{t.pages.services.heroSub}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Service Cards Grid */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {t.services.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Sparkles;
              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  data-testid={`card-service-${service.id}`}
                  className="group p-8 rounded-3xl bg-card hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-md cursor-pointer"
                  onClick={() => {
                    setActiveServiceId(service.id);
                    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-7 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-2xl mb-3">{service.title}</h3>
                  <p className="text-foreground/60 font-light leading-relaxed mb-6 text-sm">{service.description}</p>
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
      <section id="pricing" className="py-20 px-6 md:px-12 bg-card rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div key={locale} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <h2 className="font-serif text-4xl md:text-5xl mb-3">{t.pricingSection.heading}</h2>
                <p className="text-foreground/55 font-light">{t.pricingSection.sub}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-3 mb-12">
            {t.services.map((service) => (
              <button
                key={service.id}
                data-testid={`tab-service-${service.id}`}
                onClick={() => setActiveServiceId(service.id)}
                className={`px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
                  activeServiceId === service.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-background text-foreground/60 hover:text-foreground"
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeServiceId + locale}
              initial={{ opacity: 0, y: 14 }}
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
                        <p className="text-foreground/55 font-light text-sm max-w-xl leading-relaxed">{activeService.description}</p>
                      </div>
                    </div>

                    {"bio" in activeService && activeService.bio && (
                      <div className="mb-10 p-6 rounded-2xl bg-primary/5 border border-primary/10">
                        <p className="text-foreground/70 text-sm leading-relaxed mb-4 font-light">{activeService.bio.text}</p>
                        <a
                          href={`https://www.instagram.com/${activeService.bio.instagram}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors font-medium"
                        >
                          <Instagram className="w-4 h-4" />
                          @{activeService.bio.instagram}
                        </a>
                      </div>
                    )}

                    <div className="space-y-10">
                      {activeService.menuGroups.map((group, gi) => (
                        <div key={gi}>
                          {group.label && (
                            <p className="text-xs uppercase tracking-widest text-primary mb-5 pb-2 border-b border-primary/20">
                              {group.label}
                            </p>
                          )}
                          <div className="space-y-0.5">
                            {group.items.map((item, ii) => (
                              <div
                                key={ii}
                                data-testid={`item-menu-${activeService.id}-${ii}`}
                                className={`flex items-baseline justify-between py-3.5 border-b border-foreground/[0.06] -mx-4 px-4 rounded-xl hover:bg-primary/[0.03] transition-colors ${item.highlight ? "bg-primary/5" : ""}`}
                              >
                                <div>
                                  <span className={`font-light text-sm ${item.highlight ? "font-medium" : "text-foreground/80"}`}>
                                    {item.name}
                                  </span>
                                  {item.note && <span className="ml-3 text-xs text-foreground/40 italic">{item.note}</span>}
                                </div>
                                <span className={`text-sm tabular-nums ml-6 shrink-0 ${item.highlight ? "text-primary font-semibold" : item.price ? "text-foreground/70" : "text-foreground/30 italic"}`}>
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

      {/* CTA */}
      <section className="py-24 px-6 md:px-12 bg-primary text-primary-foreground text-center rounded-t-[3rem]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <h2 className="font-serif text-4xl md:text-6xl mb-6">{t.cta.heading}</h2>
          <p className="text-primary-foreground/80 font-light mb-10 max-w-md mx-auto">{t.cta.sub}</p>
          <Link href="/book" className="inline-flex items-center gap-2 bg-background text-primary px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 font-medium shadow-xl">
            {t.cta.button} <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      <footer className="bg-primary pt-10 pb-8 text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Be Well with Inas Medi-Spa. {t.footer}</p>
      </footer>
    </div>
  );
}
