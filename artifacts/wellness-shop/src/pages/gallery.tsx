import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/lib/i18n";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const galleryItems = [
  { src: "/hero.png", alt: "Wellness spa interior", category: "Naturopathic", span: "col-span-2 row-span-2" },
  { src: "/massage.png", alt: "Massage therapy session", category: "Massage", span: "" },
  { src: "/skincare.png", alt: "Botanical skincare", category: "Skin Care", span: "" },
  { src: "/interior.png", alt: "Spa interior details", category: "Naturopathic", span: "" },
  { src: "/massage.png", alt: "Therapeutic massage", category: "Massage", span: "col-span-2" },
  { src: "/skincare.png", alt: "Skincare treatment", category: "Skin Care", span: "" },
  { src: "/hero.png", alt: "Relaxing spa environment", category: "Naturopathic", span: "" },
  { src: "/interior.png", alt: "Spa ambiance", category: "Skin Care", span: "" },
];

const categoryMap: Record<string, string[]> = {
  All: [],
  Naturopathic: ["Naturopathic"],
  "Hair Care": ["Hair Care"],
  Massage: ["Massage"],
  "Skin Care": ["Skin Care"],
  Laser: ["Laser"],
  Nails: ["Nails"],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Gallery() {
  const { t } = useLanguage();
  const pg = t.pages.gallery;
  const categories = pg.categories as unknown as string[];
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const filtered =
    activeCategory === categories[0]
      ? galleryItems
      : galleryItems.filter((item) => {
          const key = Object.keys(categoryMap).find((k) => categories.indexOf(k as string) === categories.indexOf(activeCategory));
          return key ? categoryMap[key]?.includes(item.category) : true;
        });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-widest text-primary mb-4">Be Well with Inas</p>
            <h1 className="font-serif text-5xl md:text-7xl mb-5">{pg.hero}</h1>
            <p className="text-foreground/60 text-lg font-light max-w-xl">{pg.sub}</p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-6 md:px-12 py-10 bg-card border-b border-border/40">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              data-testid={`filter-${cat}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-background text-foreground/60 border border-border hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[220px] gap-4"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${item.span}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block bg-background/90 text-foreground text-xs uppercase tracking-widest px-3 py-1.5 rounded-full">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-12 bg-primary text-primary-foreground text-center rounded-t-[3rem]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-serif text-4xl md:text-6xl mb-6">{t.cta.heading}</h2>
          <p className="text-primary-foreground/80 font-light mb-10 max-w-md mx-auto">{t.cta.sub}</p>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 bg-background text-primary px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 font-medium shadow-xl"
          >
            {t.nav.book} <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      <footer className="bg-primary pt-10 pb-8 text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Wellness Shop. {t.footer}</p>
      </footer>
    </div>
  );
}
