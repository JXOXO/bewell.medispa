import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/lib/i18n";

export default function Book() {
  const { t } = useLanguage();
  const pg = t.pages.book;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setForm({ name: "", email: "", phone: "", service: "", date: "", time: "", message: "" });
  }

  const timeSlots = pg.timeSlots as unknown as string[];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero strip */}
      <section className="pt-32 pb-16 px-6 md:px-12 bg-card">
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

      {/* Form + Image */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-sm">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="py-16 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <h2 className="font-serif text-3xl mb-4">{pg.success.heading}</h2>
                  <p className="text-foreground/60 font-light max-w-sm mx-auto leading-relaxed">
                    {pg.success.body}
                  </p>
                  <button
                    onClick={reset}
                    data-testid="button-book-again"
                    className="mt-10 px-8 py-3 rounded-full border border-primary text-primary text-sm uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                  >
                    {pg.success.again}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} data-testid="booking-form" className="space-y-6">

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                        {pg.fields.name} *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        data-testid="input-name"
                        placeholder={pg.fields.name}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                        {pg.fields.phone}
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        data-testid="input-phone"
                        placeholder={pg.fields.phone}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                      {pg.fields.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      data-testid="input-email"
                      placeholder={pg.fields.email}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                      {pg.fields.service} *
                    </label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      data-testid="select-service"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm appearance-none cursor-pointer"
                    >
                      <option value="" disabled>{pg.fields.servicePlaceholder}</option>
                      {t.services.map((s) => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                        {pg.fields.date} *
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        data-testid="input-date"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                        {pg.fields.time} *
                      </label>
                      <select
                        required
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        data-testid="select-time"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm appearance-none cursor-pointer"
                      >
                        <option value="" disabled>{pg.fields.timePlaceholder}</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-foreground/50 mb-2">
                      {pg.fields.message}
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      data-testid="input-message"
                      placeholder={pg.fields.message}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    data-testid="button-submit-booking"
                    className="w-full py-4 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-widest font-medium hover:bg-primary/90 hover:scale-[1.02] transition-all duration-200 shadow-sm"
                  >
                    {pg.fields.submit}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Side images */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-5 sticky top-28"
          >
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <img src="/skincare.png" alt="Skincare" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <img src="/massage.png" alt="Massage" className="w-full h-full object-cover" />
            </div>
            <div className="p-6 rounded-2xl bg-primary/8 border border-primary/15">
              <p className="text-xs uppercase tracking-widest text-primary mb-2">Note</p>
              <p className="text-sm text-foreground/65 font-light leading-relaxed">
                {pg.heroSub}
              </p>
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
