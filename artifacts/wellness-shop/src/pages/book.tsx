import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  CalendarDays,
  Leaf,
  Sparkles,
  Droplets,
  Sun,
  Zap,
  Eye,
  Hand,
} from "lucide-react";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/lib/i18n";

// ── Update this with your actual Cal.com link ──────────────────────────────
const CAL_URL = "https://cal.com/bewellwithinas";
// ──────────────────────────────────────────────────────────────────────────

const SERVICE_ICONS: Record<string, React.ElementType> = {
  naturopathic: Leaf,
  haircare: Sparkles,
  massage: Droplets,
  skincare: Sun,
  laser: Zap,
  eyebrows: Eye,
  nails: Hand,
};

// Estimated duration per service (in minutes)
const SERVICE_DURATIONS: Record<string, { label: string; min: number }> = {
  naturopathic: { label: "60 min", min: 60 },
  haircare: { label: "45–90 min", min: 60 },
  massage: { label: "30–60 min", min: 60 },
  skincare: { label: "45–60 min", min: 60 },
  laser: { label: "30 min", min: 30 },
  eyebrows: { label: "45 min", min: 45 },
  nails: { label: "45 min", min: 45 },
};

type Step = "select" | "review";

function formatTotalDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48, transition: { duration: 0.3 } }),
};

export default function Book() {
  const { t } = useLanguage();
  const pg = t.pages.book;

  const [step, setStep] = useState<Step>("select");
  const [direction, setDirection] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [notes, setNotes] = useState("");
  const [showError, setShowError] = useState(false);

  const selectedArray = Array.from(selected);
  const totalMin = selectedArray.reduce(
    (sum, id) => sum + (SERVICE_DURATIONS[id]?.min ?? 0),
    0
  );

  function toggleService(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
    setShowError(false);
  }

  function goToReview() {
    if (selected.size === 0) {
      setShowError(true);
      return;
    }
    setDirection(1);
    setStep("review");
  }

  function goBack() {
    setDirection(-1);
    setStep("select");
  }

  function proceedToCalendar() {
    const serviceList = selectedArray
      .map((id) => {
        const svc = t.services.find((s) => s.id === id);
        const dur = SERVICE_DURATIONS[id];
        return `${svc?.title} (~${dur?.min} min, from ${svc?.startingFrom})`;
      })
      .join(", ");

    const notesText = [
      `Requested services: ${serviceList}`,
      `Total estimated duration: ~${formatTotalDuration(totalMin)}`,
      notes ? `Additional notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${CAL_URL}?notes=${encodeURIComponent(notesText)}`, "_blank");
  }

  const stepIndex = step === "select" ? 0 : 1;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Page header */}
      <section className="pt-32 pb-10 px-6 md:px-12 bg-card">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-widest text-primary mb-4">
              Be Well with Inas
            </p>
            <h1 className="font-serif text-5xl md:text-6xl mb-4">{pg.hero}</h1>
            <p className="text-foreground/55 text-lg font-light max-w-xl leading-relaxed">
              {pg.heroSub}
            </p>
          </motion.div>

          {/* Step indicator */}
          <div className="flex items-center gap-3 mt-8">
            {[pg.step1Label, pg.step2Label].map((label, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className={`flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                    i === stepIndex
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : i < stepIndex
                      ? "bg-primary/15 text-primary"
                      : "bg-foreground/[0.06] text-foreground/40"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      i < stepIndex
                        ? "bg-primary text-primary-foreground"
                        : i === stepIndex
                        ? "bg-primary-foreground/25 text-primary-foreground"
                        : "bg-foreground/10 text-foreground/40"
                    }`}
                  >
                    {i < stepIndex ? <Check className="w-3 h-3" /> : i + 1}
                  </span>
                  {label}
                </div>
                {i < 1 && (
                  <div
                    className={`h-px w-8 transition-all duration-300 ${
                      i < stepIndex ? "bg-primary" : "bg-foreground/15"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated step content */}
      <section className="py-12 px-6 md:px-12 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            {step === "select" && (
              <motion.div
                key="select"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {/* Step 1 heading */}
                <div className="mb-8">
                  <h2 className="font-serif text-3xl md:text-4xl mb-2">
                    {pg.step1Title}
                  </h2>
                  <p className="text-foreground/55 font-light">{pg.step1Sub}</p>
                </div>

                {/* Service grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {t.services.map((svc) => {
                    const Icon = SERVICE_ICONS[svc.id] ?? Sparkles;
                    const dur = SERVICE_DURATIONS[svc.id];
                    const isSelected = selected.has(svc.id);
                    return (
                      <button
                        key={svc.id}
                        data-testid={`select-service-${svc.id}`}
                        onClick={() => toggleService(svc.id)}
                        className={`relative group text-left p-6 rounded-3xl border-2 transition-all duration-300 focus:outline-none ${
                          isSelected
                            ? "border-primary bg-primary/[0.06] shadow-md"
                            : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
                        }`}
                      >
                        {/* Checkmark */}
                        <div
                          className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                            isSelected
                              ? "bg-primary border-primary"
                              : "border-foreground/20 group-hover:border-primary/50"
                          }`}
                        >
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />
                          )}
                        </div>

                        {/* Icon */}
                        <div
                          className={`w-11 h-11 rounded-full flex items-center justify-center mb-5 transition-colors duration-200 ${
                            isSelected ? "bg-primary/15" : "bg-foreground/[0.06] group-hover:bg-primary/10"
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 transition-colors ${isSelected ? "text-primary" : "text-foreground/50 group-hover:text-primary"}`}
                            strokeWidth={1.5}
                          />
                        </div>

                        {/* Title */}
                        <p
                          className={`font-serif text-lg mb-1 leading-tight transition-colors ${
                            isSelected ? "text-foreground" : "text-foreground/85"
                          }`}
                        >
                          {svc.title}
                        </p>

                        {/* Duration + price */}
                        <div className="flex items-center justify-between mt-3">
                          <span className="flex items-center gap-1.5 text-xs text-foreground/45">
                            <Clock className="w-3 h-3" />
                            {dur?.label}
                          </span>
                          <span
                            className={`text-xs font-medium ${
                              isSelected ? "text-primary" : "text-foreground/50"
                            }`}
                          >
                            {pg.from} {svc.startingFrom}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Error */}
                {showError && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 text-sm text-red-500/80 font-light"
                  >
                    {pg.noSelection}
                  </motion.p>
                )}
              </motion.div>
            )}

            {step === "review" && (
              <motion.div
                key="review"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <div className="mb-8">
                  <h2 className="font-serif text-3xl md:text-4xl mb-2">
                    {pg.step2Title}
                  </h2>
                  <p className="text-foreground/55 font-light">{pg.step2Sub}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                  {/* Left: selected services summary */}
                  <div className="lg:col-span-3">
                    <p className="text-xs uppercase tracking-widest text-foreground/40 mb-5">
                      {pg.selectedServices}
                    </p>
                    <div className="space-y-0.5 rounded-3xl overflow-hidden bg-card border border-border/50">
                      {selectedArray.map((id, idx) => {
                        const svc = t.services.find((s) => s.id === id)!;
                        const Icon = SERVICE_ICONS[id] ?? Sparkles;
                        const dur = SERVICE_DURATIONS[id];
                        return (
                          <div
                            key={id}
                            className={`flex items-center gap-4 px-6 py-5 ${
                              idx < selectedArray.length - 1
                                ? "border-b border-border/50"
                                : ""
                            }`}
                          >
                            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm">{svc.title}</p>
                              <p className="text-xs text-foreground/45 flex items-center gap-1 mt-0.5">
                                <Clock className="w-3 h-3" />
                                {dur?.label}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-sm font-medium text-primary">
                                {pg.from} {svc.startingFrom}
                              </p>
                            </div>
                          </div>
                        );
                      })}

                      {/* Total duration row */}
                      <div className="flex items-center gap-4 px-6 py-5 bg-primary/[0.04] border-t-2 border-primary/20">
                        <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                          <Clock className="w-4 h-4 text-primary" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs uppercase tracking-widest text-foreground/50">
                            {pg.estimatedDuration}
                          </p>
                        </div>
                        <p className="text-lg font-serif text-primary">
                          {pg.approx} {formatTotalDuration(totalMin)}
                        </p>
                      </div>
                    </div>

                    {/* Back link */}
                    <button
                      onClick={goBack}
                      className="mt-5 text-sm text-foreground/45 hover:text-foreground transition-colors"
                    >
                      {pg.back}
                    </button>
                  </div>

                  {/* Right: notes + CTA */}
                  <div className="lg:col-span-2 flex flex-col gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-foreground/40 mb-3">
                        {pg.notesLabel}
                      </label>
                      <textarea
                        rows={5}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={pg.notesPlaceholder}
                        className="w-full px-4 py-3 rounded-2xl border border-border bg-card text-foreground placeholder:text-foreground/25 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm resize-none"
                      />
                    </div>

                    <div className="bg-card rounded-3xl p-6 border border-border/50 space-y-5">
                      <div className="flex items-start gap-3 text-sm text-foreground/55">
                        <CalendarDays className="w-4 h-4 shrink-0 mt-0.5 text-primary" strokeWidth={1.5} />
                        <p className="font-light leading-relaxed">{pg.calNote}</p>
                      </div>

                      <button
                        data-testid="button-proceed-to-calendar"
                        onClick={proceedToCalendar}
                        className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-widest font-medium hover:bg-primary/90 hover:scale-[1.02] transition-all duration-200 shadow-md"
                      >
                        {pg.proceedToCalendar}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Floating bottom bar (step 1 only) */}
      <AnimatePresence>
        {step === "select" && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 right-0 z-40 px-6 md:px-12 pb-6"
          >
            <div className="max-w-5xl mx-auto">
              <div className="bg-foreground/95 backdrop-blur-md text-background rounded-2xl px-6 py-4 flex items-center justify-between gap-4 shadow-2xl">
                <div className="flex items-center gap-3 min-w-0">
                  {selected.size > 0 ? (
                    <>
                      <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                        {selected.size}
                      </span>
                      <p className="text-sm font-light truncate">
                        {selected.size === 1
                          ? t.services.find((s) => selected.has(s.id))?.title
                          : `${selected.size} services selected`}
                        {totalMin > 0 && (
                          <span className="text-background/55 ml-2">
                            · {pg.approx} {formatTotalDuration(totalMin)}
                          </span>
                        )}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-background/50 font-light">
                      {pg.noSelection}
                    </p>
                  )}
                </div>

                <button
                  data-testid="button-continue-to-review"
                  onClick={goToReview}
                  disabled={selected.size === 0}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-xs uppercase tracking-widest font-medium transition-all duration-200 hover:bg-primary/90 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100 shrink-0"
                >
                  {pg.continueToReview}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom padding to clear the floating bar */}
      {step === "select" && <div className="h-24" />}

      <footer className="py-10 bg-primary text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>
          &copy; {new Date().getFullYear()} Be Well with Inas Medi-Spa.{" "}
          {t.footer}
        </p>
      </footer>
    </div>
  );
}
