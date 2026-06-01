import { motion } from "framer-motion";
import { Instagram, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/lib/i18n";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  const { t } = useLanguage();
  const pg = t.pages.about;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero.png" alt="Spa interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/60 to-background" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto min-h-[40vh] flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-xs uppercase tracking-widest text-primary mb-4">Be Well with Inas</p>
            <h1 className="font-serif text-5xl md:text-7xl mb-5">{pg.hero}</h1>
            <p className="text-foreground/65 text-xl font-light max-w-lg">{pg.heroSub}</p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
          >
            <motion.p variants={itemVariants} className="text-xs uppercase tracking-widest text-primary mb-4">
              {pg.storyEyebrow}
            </motion.p>
            <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl mb-7">
              {pg.storyHeading}
            </motion.h2>
            <motion.p variants={itemVariants} className="text-foreground/70 text-lg font-light leading-relaxed mb-8">
              {pg.storyBody}
            </motion.p>
            <motion.p variants={itemVariants} className="text-foreground/70 font-light leading-relaxed">
              {pg.inasBio}
            </motion.p>
            <motion.a
              variants={itemVariants}
              href="https://www.instagram.com/inas_alshanaa"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-about-instagram"
              className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors font-medium mt-8"
            >
              <Instagram className="w-4 h-4" />
              {pg.instagramLabel} — @inas_alshanaa
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="aspect-[3/4] rounded-3xl overflow-hidden"
          >
            <img
              src="/massage.png"
              alt="Inas performing therapy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 md:px-12 bg-card rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mb-16"
          >
            <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl">
              {pg.valuesHeading}
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {(pg.values as unknown as { title: string; body: string }[]).map((value, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                data-testid={`card-value-${i}`}
                className="p-8 rounded-3xl bg-background hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-8 h-0.5 bg-primary mb-6" />
                <h3 className="font-serif text-xl mb-3">{value.title}</h3>
                <p className="text-foreground/65 font-light leading-relaxed text-sm">{value.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission quote */}
      <section className="py-28 px-6 md:px-12 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="text-xs uppercase tracking-widest text-primary mb-8">{pg.missionEyebrow}</p>
            <blockquote className="font-serif text-3xl md:text-5xl leading-snug text-foreground/90 italic">
              "{pg.missionQuote}"
            </blockquote>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-10" />
          </motion.div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="px-6 md:px-12 pb-0">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 h-56 md:h-72">
          {["/skincare.png", "/interior.png", "/hero.png", "/massage.png"].map((src, i) => (
            <div key={i} className="rounded-2xl overflow-hidden group">
              <img
                src={src}
                alt="Gallery"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-0 py-24 px-6 md:px-12 bg-primary text-primary-foreground text-center rounded-t-[3rem]">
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
