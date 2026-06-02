import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/lib/i18n";
import { CalendarDays } from "lucide-react";

// ── Update this URL with your actual Cal.com booking link ──────────────────
// Example: "https://cal.com/bewellwithinas"
// or a specific event: "https://cal.com/bewellwithinas/consultation"
const CAL_URL = "https://cal.com/bewellwithinas";
// ──────────────────────────────────────────────────────────────────────────

export default function Book() {
  const { locale, t } = useLanguage();
  const pg = t.pages.book;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      {/* Page header */}
      <section className="pt-32 pb-10 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-xs uppercase tracking-widest text-primary mb-4">Be Well with Inas</p>
            <h1 className="font-serif text-5xl md:text-7xl mb-5">{pg.hero}</h1>
            <p className="text-foreground/60 text-lg font-light max-w-xl leading-relaxed">{pg.heroSub}</p>
          </motion.div>
        </div>
      </section>

      {/* Cal.com embed */}
      <section className="flex-1 px-6 md:px-12 py-10 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-3xl overflow-hidden border border-border/40 shadow-sm bg-background"
            style={{ minHeight: "700px" }}
          >
            <iframe
              key={locale}
              src={CAL_URL}
              width="100%"
              height="700"
              frameBorder="0"
              title="Book an appointment"
              style={{ border: 0, display: "block", minHeight: "700px" }}
              allow="camera; microphone; payment"
            />
          </motion.div>

          {/* Cal note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-3 mt-6 text-foreground/40 text-sm"
          >
            <CalendarDays className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            <span>{pg.calNote}</span>
          </motion.div>
        </div>
      </section>

      <footer className="py-10 bg-primary text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Be Well with Inas Medi-Spa. {t.footer}</p>
      </footer>
    </div>
  );
}
