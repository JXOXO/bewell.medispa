import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/lib/i18n";

const MAP_SRC =
  "https://maps.google.com/maps?q=2063+Blvd.+de+la+Concorde+E,+Laval,+QC+H7G+2G3&output=embed&hl=en";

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

  const addressLines = pg.address.split("\n");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-xs uppercase tracking-widest text-primary mb-4">Be Well with Inas</p>
            <h1 className="font-serif text-5xl md:text-7xl mb-5">{pg.hero}</h1>
            <p className="text-foreground/60 text-lg font-light max-w-2xl leading-relaxed">{pg.heroSub}</p>
          </motion.div>
        </div>
      </section>

      {/* Info + Form */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Info column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={containerVariants}
            className="space-y-10"
          >
            <div>
              <motion.h2 variants={itemVariants} className="font-serif text-2xl mb-8">{pg.infoHeading}</motion.h2>
              <div className="space-y-6">

                {/* Address */}
                <motion.div variants={itemVariants} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">Address</p>
                    {addressLines.map((line, i) => (
                      <p key={i} className="text-foreground/80 font-light">{line}</p>
                    ))}
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div variants={itemVariants} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">Phone</p>
                    <a href={`tel:${pg.phone}`} className="text-foreground/80 font-light hover:text-primary transition-colors">
                      {pg.phone}
                    </a>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div variants={itemVariants} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">Email</p>
                    <a href={`mailto:${pg.email}`} className="text-foreground/80 font-light hover:text-primary transition-colors break-all">
                      {pg.email}
                    </a>
                  </div>
                </motion.div>

                {/* Instagram */}
                <motion.div variants={itemVariants} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">{pg.followUs}</p>
                    <a href="https://www.instagram.com/inas_alshanaa" target="_blank" rel="noopener noreferrer" data-testid="link-contact-instagram" className="text-primary hover:text-foreground transition-colors font-medium">
                      @inas_alshanaa
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Hours */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-5">
                <Clock className="w-4 h-4 text-primary" strokeWidth={1.5} />
                <h2 className="font-serif text-2xl">{pg.hoursHeading}</h2>
              </div>
              <div className="space-y-0.5">
                {(pg.hours as unknown as { day: string; time: string }[]).map((h, i) => (
                  <div key={i} className="flex justify-between py-3.5 border-b border-border/50 last:border-0">
                    <span className="text-foreground/65 font-light text-sm">{h.day}</span>
                    <span className="text-sm font-medium text-foreground">{h.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-card rounded-3xl p-8 md:p-10 shadow-sm">
              <h2 className="font-serif text-2xl mb-8">{pg.formHeading}</h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Mail className="w-5 h-5 text-primary" strokeWidth={1.5} />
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
                      <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">{pg.fields[field]}</label>
                      <input
                        type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                        required={field !== "phone"}
                        value={form[field]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                        data-testid={`input-${field}`}
                        placeholder={pg.fields[field]}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">{pg.fields.message}</label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      data-testid="input-message"
                      placeholder={pg.fields.message}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm resize-none"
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

      {/* Google Maps */}
      <section className="px-6 md:px-12 pb-0">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs uppercase tracking-widest text-primary mb-4">{pg.mapLabel}</p>
            <div className="rounded-3xl overflow-hidden border border-border/40 shadow-sm" style={{ height: "420px" }}>
              <iframe
                src={MAP_SRC}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Be Well with Inas location"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="mt-16 py-10 bg-primary text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Be Well with Inas Medi-Spa. {t.footer}</p>
      </footer>
    </div>
  );
}
