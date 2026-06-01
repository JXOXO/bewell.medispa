import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, ArrowRight } from "lucide-react";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/lib/i18n";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Contact() {
  const { t } = useLanguage();
  const pg = t.pages.contact;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-widest text-primary mb-4">Be Well with Inas</p>
            <h1 className="font-serif text-5xl md:text-7xl mb-5">{pg.hero}</h1>
            <p className="text-foreground/60 text-lg font-light max-w-xl">{pg.heroSub}</p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Info column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={containerVariants}
            className="space-y-12"
          >
            {/* Find us */}
            <div>
              <motion.h2 variants={itemVariants} className="font-serif text-2xl mb-8">
                {pg.infoHeading}
              </motion.h2>
              <div className="space-y-5">
                <motion.div variants={itemVariants} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">Address</p>
                    <p className="text-foreground/80 font-light">{pg.address}</p>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">Phone</p>
                    <p className="text-foreground/80 font-light">{pg.phone}</p>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">Email</p>
                    <p className="text-foreground/80 font-light">{pg.email}</p>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">{pg.followUs}</p>
                    <a
                      href="https://www.instagram.com/inas_alshanaa"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="link-contact-instagram"
                      className="text-primary hover:text-foreground transition-colors font-medium"
                    >
                      @inas_alshanaa
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <motion.div variants={itemVariants}>
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  <h2 className="font-serif text-2xl">{pg.hoursHeading}</h2>
                </div>
                <div className="space-y-3">
                  {(pg.hours as unknown as { day: string; time: string }[]).map((h, i) => (
                    <div
                      key={i}
                      className="flex justify-between py-3 border-b border-border/50 last:border-0"
                    >
                      <span className="text-foreground/70 font-light text-sm">{h.day}</span>
                      <span className={`text-sm font-medium ${h.time === "Closed" || h.time === "Fermé" ? "text-foreground/35" : "text-foreground"}`}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Image */}
            <motion.div
              variants={itemVariants}
              className="aspect-video rounded-3xl overflow-hidden"
            >
              <img
                src="/interior.png"
                alt="Spa interior"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-card rounded-3xl p-8 md:p-10 shadow-sm h-fit">
              <h2 className="font-serif text-2xl mb-8">{pg.formHeading}</h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <ArrowRight className="w-5 h-5 text-primary rotate-[-45deg]" strokeWidth={1.5} />
                  </div>
                  <p className="font-serif text-2xl mb-3">{pg.success}</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", message: "" }); }}
                    className="mt-6 text-sm text-primary hover:text-foreground transition-colors uppercase tracking-widest"
                  >
                    ← Back
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
                  {(["name", "email", "phone"] as const).map((field) => (
                    <div key={field}>
                      <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                        {pg.fields[field]}
                      </label>
                      <input
                        type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                        required={field !== "phone"}
                        value={form[field]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                        data-testid={`input-${field}`}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                        placeholder={pg.fields[field]}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                      {pg.fields.message}
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      data-testid="input-message"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm resize-none"
                      placeholder={pg.fields.message}
                    />
                  </div>
                  <button
                    type="submit"
                    data-testid="button-send-message"
                    className="w-full py-4 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-widest font-medium hover:bg-primary/90 hover:scale-[1.02] transition-all duration-200 shadow-sm mt-2"
                  >
                    {pg.fields.submit}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-10 bg-primary text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Wellness Shop. {t.footer}</p>
      </footer>
    </div>
  );
}
