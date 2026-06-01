import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Leaf, Sparkles, Droplets, Sun, Zap, Eye, Hand, Instagram } from "lucide-react";

const services = [
  {
    id: "naturopathic",
    title: "Naturopathic Care",
    description: "Experience the holistic approach to wellness with our naturopathic services, where personalized care and natural remedies combine to promote your overall health and well-being.",
    icon: Leaf,
    startingFrom: "$75",
    bio: {
      text: "Inas, the passionate owner of Be Well with Inas Medi-Spa is a dedicated certified naturopath with three years of experience. She finds joy in assisting people on their wellness journey. Inas's love for naturopathy is evident in her heartfelt commitment to promoting holistic health and well-being.",
      instagram: "inas_alshanaa",
    },
    menuGroups: [
      {
        items: [
          { name: "Weight Loss Consultation", price: "$75" },
          { name: "Weight Loss Program", price: "From $130 / month", note: "More services available" },
        ],
      },
    ],
  },
  {
    id: "haircare",
    title: "Hair Care",
    description: "Elevate your style with our comprehensive range of hair services, where our talented hairstylist caters to your every haircare need, from cuts and colors to treatments and styling.",
    icon: Sparkles,
    startingFrom: "$35",
    menuGroups: [
      {
        label: "Cuts & Styling",
        items: [
          { name: "Hair Dresser", price: "$35" },
          { name: "Haircut", price: "From $35" },
          { name: "Brushing", price: null },
        ],
      },
      {
        label: "Hair Colors",
        items: [
          { name: "Roots", price: "From $55" },
          { name: "Full Head", price: "From $75" },
          { name: "Toner", price: "From $40" },
          { name: "Balayage", price: "From $125" },
          { name: "Botox Hair Treatment", price: "From $175" },
          { name: "Mèches", price: "From $225" },
          { name: "Kératine", price: "From $279" },
        ],
      },
    ],
  },
  {
    id: "massage",
    title: "Massage Therapy",
    description: "Experience pure bliss and rejuvenation with our selection of massages, tailored to provide you with ultimate relaxation and well-being.",
    icon: Droplets,
    startingFrom: "$60",
    menuGroups: [
      {
        items: [
          { name: "Relaxation Massage", price: "60 min $85  ·  45 min $75  ·  30 min $65" },
          { name: "Therapeutic Massage", price: "60 min $100" },
          { name: "Lymphatic Drainage Massage", price: "60 min $100" },
          { name: "Dry Cupping", price: "60 min $90" },
          { name: "Butt Lift", price: "30 min $60" },
        ],
      },
    ],
  },
  {
    id: "skincare",
    title: "Skin Care",
    description: "Reveal your skin's true potential with our skin care services, designed to nurture and refresh your complexion and leave you feeling refreshed and rejuvenated.",
    icon: Sun,
    startingFrom: "$70",
    menuGroups: [
      {
        items: [
          { name: "Basic Facial", price: "$85" },
          { name: "Microdermabrasion", price: "$90" },
          { name: "Hydrafacial", price: "$100" },
          { name: "Face Lift", price: "$70" },
          { name: "Microneedling", price: "$150" },
          { name: "Skin Rejuvenation", price: "$175" },
          { name: "Skin Glow Booster", price: "$350" },
        ],
      },
    ],
  },
  {
    id: "laser",
    title: "Laser Hair Removal",
    description: "Unveil the beauty and confidence of silky-smooth skin with our laser hair removal services, offering a lasting solution to unwanted hair growth.",
    icon: Zap,
    startingFrom: "$29",
    menuGroups: [
      {
        label: "Face",
        items: [
          { name: "Full Face", price: "$75" },
          { name: "Upper Lip", price: "$29" },
          { name: "Chin", price: "$29" },
        ],
      },
      {
        label: "Upper Body",
        items: [
          { name: "Underarms", price: "$30" },
          { name: "Half Arms", price: "$90" },
          { name: "Full Arms", price: "$120" },
          { name: "Abdomen", price: "$69" },
          { name: "Half Back", price: "$99" },
          { name: "Full Back", price: "$150" },
        ],
      },
      {
        label: "Lower Body",
        items: [
          { name: "Bikini Line", price: "$45" },
          { name: "Bikini Brazilian", price: "$75" },
          { name: "Half Legs", price: "$120" },
          { name: "Full Legs", price: "$150" },
        ],
      },
      {
        label: "Promotion",
        items: [
          { name: "Full Body", price: "$299 / session", highlight: true },
        ],
      },
    ],
  },
  {
    id: "eyebrows",
    title: "Eyebrows & Eyelashes",
    description: "Enhance your natural allure with our eyebrow and eyelash services, dedicated to shaping and enhancing your eyes.",
    icon: Eye,
    startingFrom: "$50",
    menuGroups: [
      {
        items: [
          { name: "Eyebrows Lamination", price: "$50" },
          { name: "Eyelashes Tint & Lamination", price: "$70" },
        ],
      },
    ],
  },
  {
    id: "nails",
    title: "Nail Care",
    description: "Revitalize your nails with our manicure services, promising a touch of elegance and perfection.",
    icon: Hand,
    startingFrom: "$30",
    menuGroups: [
      {
        items: [
          { name: "Gel Manicure", price: "$55" },
          { name: "Shellac Manicure", price: "$40" },
          { name: "Regular Manicure", price: "$30" },
          { name: "French Manicure", price: "+$5 extra" },
        ],
      },
    ],
  },
];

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
  const [activeService, setActiveService] = useState(services[0].id);

  const active = services.find((s) => s.id === activeService)!;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 flex justify-between items-center">
        <div className="font-serif text-2xl tracking-tight text-foreground drop-shadow-sm">Wellness Shop</div>
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-foreground drop-shadow-sm">
          <Link href="#about" className="hover:text-primary transition-colors">About</Link>
          <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-end pb-24 md:pb-32 px-6 md:px-12 pt-32">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.png"
            alt="Serene wellness spa interior"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-6 text-foreground">
              A sanctuary for your <span className="italic text-primary">well-being.</span>
            </h1>
            <p className="text-lg md:text-xl max-w-xl text-foreground/80 mb-10 leading-relaxed font-light">
              Step into a space where self-care is a lifestyle, not an afterthought. Unhurried, organic, and deeply restorative.
            </p>
            <a
              href="#services"
              data-testid="link-book-session"
              className="group inline-flex items-center gap-3 border-b border-foreground pb-2 text-sm uppercase tracking-widest hover:text-primary hover:border-primary transition-colors duration-300"
            >
              Explore services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About / Inas Section */}
      <section id="about" className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <motion.p variants={itemVariants} className="text-xs uppercase tracking-widest text-primary mb-4">Meet your practitioner</motion.p>
              <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl mb-6">
                Inas Alshanaa
              </motion.h2>
              <motion.p variants={itemVariants} className="text-foreground/70 text-lg leading-relaxed max-w-md font-light mb-6">
                Inas, the passionate owner of Be Well with Inas Medi-Spa, is a dedicated certified naturopath with three years of experience. She finds joy in assisting people on their wellness journey. Her heartfelt commitment to promoting holistic health and well-being is evident in every session.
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

      {/* Services Overview Section */}
      <section id="services" className="py-32 px-6 md:px-12 bg-card rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 md:mb-28 max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl mb-6">Our Services</h2>
            <p className="text-foreground/70 text-lg font-light">Curated experiences designed to nurture, restore, and elevate.</p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                data-testid={`card-service-${service.id}`}
                className="group p-8 rounded-3xl bg-background hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-md cursor-pointer"
                onClick={() => {
                  setActiveService(service.id);
                  document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl mb-3">{service.title}</h3>
                <p className="text-foreground/60 font-light leading-relaxed mb-6 text-sm">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-foreground/40 uppercase tracking-widest">From {service.startingFrom}</span>
                  <span className="text-xs uppercase tracking-widest text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    View menu <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Menu Section */}
      <section id="pricing" className="py-32 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl mb-4">Service Menu</h2>
            <p className="text-foreground/60 text-lg font-light">Select a service to explore our full menu.</p>
          </div>

          {/* Service Tabs */}
          <div className="flex flex-wrap gap-3 mb-16">
            {services.map((service) => (
              <button
                key={service.id}
                data-testid={`tab-service-${service.id}`}
                onClick={() => setActiveService(service.id)}
                className={`px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
                  activeService === service.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-background text-foreground/60 hover:text-foreground hover:bg-background/80"
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Active Service Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-background rounded-3xl p-8 md:p-12 shadow-sm"
            >
              <div className="flex items-start gap-4 mb-10">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <active.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-serif text-3xl md:text-4xl mb-2">{active.title}</h3>
                  <p className="text-foreground/60 font-light text-sm max-w-xl leading-relaxed">{active.description}</p>
                </div>
              </div>

              {/* Bio (Naturopathic only) */}
              {active.bio && (
                <div className="mb-10 p-6 rounded-2xl bg-primary/5 border border-primary/10">
                  <p className="text-foreground/70 text-sm leading-relaxed mb-4 font-light">{active.bio.text}</p>
                  <a
                    href={`https://www.instagram.com/${active.bio.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-inas-instagram"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors font-medium"
                  >
                    <Instagram className="w-4 h-4" />
                    @{active.bio.instagram}
                  </a>
                </div>
              )}

              {/* Menu Groups */}
              <div className="space-y-10">
                {active.menuGroups.map((group, gi) => (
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
                          data-testid={`item-menu-${active.id}-${ii}`}
                          className={`flex items-baseline justify-between py-3.5 border-b border-foreground/8 group/item hover:bg-primary/3 -mx-4 px-4 rounded-xl transition-colors ${
                            item.highlight ? "bg-primary/5" : ""
                          }`}
                        >
                          <div>
                            <span className={`font-light text-sm ${item.highlight ? "font-medium text-foreground" : "text-foreground/80"}`}>
                              {item.name}
                            </span>
                            {item.note && (
                              <span className="ml-3 text-xs text-foreground/40 italic">{item.note}</span>
                            )}
                          </div>
                          <span className={`text-sm tabular-nums ml-6 shrink-0 ${
                            item.highlight ? "text-primary font-semibold" : item.price ? "text-foreground/70" : "text-foreground/30 italic"
                          }`}>
                            {item.price ?? "On consultation"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 md:py-24 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 md:gap-12 h-[60vh] md:h-[80vh]">
          <div className="flex-1 rounded-3xl overflow-hidden relative group">
            <img
              src="/skincare.png"
              alt="Botanical skincare"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700"></div>
          </div>
          <div className="flex-1 rounded-3xl overflow-hidden relative group hidden md:block">
            <img
              src="/interior.png"
              alt="Spa interior details"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700"></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-32 px-6 md:px-12 bg-primary text-primary-foreground text-center rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-5xl md:text-7xl mb-8">Ready to reset?</h2>
            <p className="text-primary-foreground/80 text-lg md:text-xl font-light mb-12 max-w-xl mx-auto">
              Book your appointment today and begin your journey to deep relaxation and holistic wellness.
            </p>
            <button
              data-testid="button-schedule-visit"
              className="bg-background text-primary px-10 py-5 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 font-medium shadow-xl"
            >
              Schedule Visit
            </button>
          </motion.div>
        </div>
      </section>

      <footer className="bg-primary pt-12 pb-8 text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Wellness Shop. All rights reserved.</p>
      </footer>
    </div>
  );
}
