import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Check, Clock, CalendarDays,
  Leaf, Sparkles, Droplets, Sun, Zap, Eye, Hand,
} from "lucide-react";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/lib/i18n";

// ── Update with your actual Cal.com booking link ──────────────────────────
const CAL_URL = "https://cal.com/bewellwithinas";
// ─────────────────────────────────────────────────────────────────────────

const SERVICE_ICONS: Record<string, React.ElementType> = {
  naturopathic: Leaf,
  haircare: Sparkles,
  massage: Droplets,
  skincare: Sun,
  laser: Zap,
  eyebrows: Eye,
  nails: Hand,
};

const SERVICE_DURATIONS: Record<string, { label: string; min: number }> = {
  naturopathic: { label: "60 min", min: 60 },
  haircare:     { label: "45–90 min", min: 60 },
  massage:      { label: "30–60 min", min: 60 },
  skincare:     { label: "45–60 min", min: 60 },
  laser:        { label: "30 min", min: 30 },
  eyebrows:     { label: "45 min", min: 45 },
  nails:        { label: "45 min", min: 45 },
};

type BookingStep = "services" | "treatments" | "calendar";
type TreatmentKey = string; // "${groupIndex}_${itemIndex}"

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

const slide = {
  enter: (d: number) => ({ opacity: 0, x: d > 0 ? 44 : -44 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit:  (d: number) => ({ opacity: 0, x: d > 0 ? -44 : 44, transition: { duration: 0.28 } }),
};

export default function Book() {
  const { t } = useLanguage();
  const pg = t.pages.book;

  const [step, setStep]       = useState<BookingStep>("services");
  const [direction, setDir]   = useState(1);
  const [selServices, setSelServices] = useState<Set<string>>(new Set());
  const [selTreatments, setSelTreatments] = useState<Record<string, Set<TreatmentKey>>>({});
  const [notes, setNotes]     = useState("");
  const [showError, setError] = useState(false);

  const selServicesArr = Array.from(selServices);
  const totalMin = selServicesArr.reduce((s, id) => s + (SERVICE_DURATIONS[id]?.min ?? 0), 0);

  /* ── helpers ── */
  function toggleService(id: string) {
    setSelServices(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setSelTreatments(t => { const n = { ...t }; delete n[id]; return n; });
      } else {
        next.add(id);
      }
      return next;
    });
    setError(false);
  }

  function toggleTreatment(svcId: string, key: TreatmentKey) {
    setSelTreatments(prev => {
      const set = new Set(prev[svcId] ?? []);
      set.has(key) ? set.delete(key) : set.add(key);
      return { ...prev, [svcId]: set };
    });
    setError(false);
  }

  const isTreatSel = (svcId: string, key: TreatmentKey) =>
    selTreatments[svcId]?.has(key) ?? false;

  const treatCount = (svcId: string) => selTreatments[svcId]?.size ?? 0;

  const allConfigured = () =>
    selServicesArr.every(id => treatCount(id) > 0);

  function buildNotes() {
    const lines = selServicesArr.map(svcId => {
      const svc = t.services.find(s => s.id === svcId)!;
      const keys = Array.from(selTreatments[svcId] ?? []);
      const items = keys.map(k => {
        const [gi, ii] = k.split("_").map(Number);
        const item = svc.menuGroups[gi]?.items[ii];
        return item ? `${item.name}${item.price ? ` (${item.price})` : ""}` : "";
      }).filter(Boolean).join(", ");
      return `• ${svc.title}: ${items}`;
    });
    return [
      "Services requested:",
      ...lines,
      `Estimated duration: ~${formatDuration(totalMin)}`,
      notes ? `\nAdditional notes: ${notes}` : "",
    ].filter(Boolean).join("\n");
  }

  function calSrc() {
    return `${CAL_URL}?embed=true&layout=month_view&notes=${encodeURIComponent(buildNotes())}`;
  }

  function navigate(to: BookingStep, dir: number) {
    setDir(dir);
    setStep(to);
    setError(false);
  }

  function onContinueFromServices() {
    if (selServices.size === 0) { setError(true); return; }
    navigate("treatments", 1);
  }
  function onContinueFromTreatments() {
    if (!allConfigured()) { setError(true); return; }
    navigate("calendar", 1);
  }

  const STEP_IDX: Record<BookingStep, number> = { services: 0, treatments: 1, calendar: 2 };
  const stepIdx = STEP_IDX[step];
  const stepLabels = [pg.step1Label, pg.step2Label, pg.step3Label];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* ── Header ─────────────────────────────────────────────── */}
      <section className="pt-32 pb-10 px-6 md:px-12 bg-card">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
            <p className="text-xs uppercase tracking-widest text-primary mb-4">Be Well with Inas</p>
            <h1 className="font-serif text-5xl md:text-6xl mb-4">{pg.hero}</h1>
            <p className="text-foreground/55 text-lg font-light max-w-xl">{pg.heroSub}</p>
          </motion.div>

          {/* 3-step indicator */}
          <div className="flex items-center gap-2 mt-8 flex-wrap">
            {stepLabels.map((label, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                  i === stepIdx  ? "bg-primary text-primary-foreground shadow-sm" :
                  i < stepIdx    ? "bg-primary/15 text-primary" :
                                   "bg-foreground/[0.06] text-foreground/35"
                }`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                    i < stepIdx  ? "bg-primary text-primary-foreground" :
                    i === stepIdx ? "bg-primary-foreground/25 text-primary-foreground" :
                                    "bg-foreground/10 text-foreground/35"
                  }`}>
                    {i < stepIdx ? <Check className="w-3 h-3" /> : i + 1}
                  </span>
                  {label}
                </div>
                {i < 2 && (
                  <div className={`h-px w-6 transition-all duration-300 ${i < stepIdx ? "bg-primary" : "bg-foreground/15"}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Animated Step Content ───────────────────────────────── */}
      <section className="py-12 px-6 md:px-12 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>

            {/* STEP 1 ─ Choose services */}
            {step === "services" && (
              <motion.div key="services" custom={direction} variants={slide} initial="enter" animate="center" exit="exit">
                <div className="mb-8">
                  <h2 className="font-serif text-3xl md:text-4xl mb-2">{pg.step1Title}</h2>
                  <p className="text-foreground/55 font-light">{pg.step1Sub}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {t.services.map(svc => {
                    const Icon = SERVICE_ICONS[svc.id] ?? Sparkles;
                    const dur  = SERVICE_DURATIONS[svc.id];
                    const sel  = selServices.has(svc.id);
                    return (
                      <button key={svc.id} data-testid={`select-svc-${svc.id}`}
                        onClick={() => toggleService(svc.id)}
                        className={`relative group text-left p-6 rounded-3xl border-2 transition-all duration-300 focus:outline-none ${
                          sel ? "border-primary bg-primary/[0.06] shadow-md" : "border-border bg-card hover:border-primary/40"
                        }`}
                      >
                        {/* Check ring */}
                        <div className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                          sel ? "bg-primary border-primary" : "border-foreground/20 group-hover:border-primary/50"
                        }`}>
                          {sel && <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />}
                        </div>

                        <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-5 transition-colors ${
                          sel ? "bg-primary/15" : "bg-foreground/[0.06] group-hover:bg-primary/10"
                        }`}>
                          <Icon className={`w-5 h-5 ${sel ? "text-primary" : "text-foreground/50 group-hover:text-primary"}`} strokeWidth={1.5} />
                        </div>

                        <p className="font-serif text-lg mb-3 leading-tight">{svc.title}</p>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1 text-xs text-foreground/40">
                            <Clock className="w-3 h-3" />{dur?.label}
                          </span>
                          <span className={`text-xs font-medium ${sel ? "text-primary" : "text-foreground/45"}`}>
                            {pg.from} {svc.startingFrom}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {showError && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-5 text-sm text-red-500/80 font-light">
                    {pg.noServiceSelected}
                  </motion.p>
                )}
              </motion.div>
            )}

            {/* STEP 2 ─ Choose treatments */}
            {step === "treatments" && (
              <motion.div key="treatments" custom={direction} variants={slide} initial="enter" animate="center" exit="exit">
                <div className="mb-8">
                  <h2 className="font-serif text-3xl md:text-4xl mb-2">{pg.step2Title}</h2>
                  <p className="text-foreground/55 font-light">{pg.step2Sub}</p>
                </div>

                <div className="space-y-5">
                  {selServicesArr.map(svcId => {
                    const svc  = t.services.find(s => s.id === svcId)!;
                    const Icon = SERVICE_ICONS[svcId] ?? Sparkles;
                    const cnt  = treatCount(svcId);

                    return (
                      <div key={svcId} className={`rounded-3xl border-2 overflow-hidden transition-all duration-300 ${
                        cnt > 0 ? "border-primary/35" : "border-border"
                      }`}>
                        {/* Service header bar */}
                        <div className={`flex items-center gap-4 px-6 py-5 ${cnt > 0 ? "bg-primary/[0.04]" : "bg-card"}`}>
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                            cnt > 0 ? "bg-primary/15" : "bg-foreground/[0.06]"
                          }`}>
                            <Icon className={`w-4 h-4 ${cnt > 0 ? "text-primary" : "text-foreground/45"}`} strokeWidth={1.5} />
                          </div>
                          <p className="font-serif text-xl flex-1">{svc.title}</p>
                          {cnt > 0 && (
                            <span className="px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium shrink-0">
                              {cnt} {pg.selected}
                            </span>
                          )}
                        </div>

                        {/* Treatment checkboxes */}
                        <div className="px-6 pb-6 pt-4 bg-background space-y-5">
                          {svc.menuGroups.map((group, gi) => (
                            <div key={gi}>
                              {group.label && (
                                <p className="text-xs uppercase tracking-widest text-primary mb-3 pb-2 border-b border-primary/15">
                                  {group.label}
                                </p>
                              )}
                              <div className="space-y-2">
                                {group.items.map((item, ii) => {
                                  const key = `${gi}_${ii}`;
                                  const sel = isTreatSel(svcId, key);
                                  return (
                                    <button key={key} data-testid={`treat-${svcId}-${gi}-${ii}`}
                                      onClick={() => toggleTreatment(svcId, key)}
                                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 text-left ${
                                        sel ? "border-primary bg-primary/[0.05]" : "border-border hover:border-primary/30 hover:bg-card"
                                      }`}
                                    >
                                      {/* Checkbox */}
                                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${
                                        sel ? "bg-primary border-primary" : "border-foreground/25"
                                      }`}>
                                        {sel && <Check className="w-3 h-3 text-primary-foreground" strokeWidth={3} />}
                                      </div>
                                      {/* Name */}
                                      <span className={`flex-1 text-sm leading-snug ${sel ? "text-foreground font-medium" : "text-foreground/70 font-light"}`}>
                                        {item.name}
                                      </span>
                                      {/* Price */}
                                      {item.price && (
                                        <span className={`text-xs shrink-0 ml-2 tabular-nums ${sel ? "text-primary font-semibold" : "text-foreground/40"}`}>
                                          {item.price}
                                        </span>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {showError && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-5 text-sm text-red-500/80 font-light">
                    {pg.noTreatmentSelected}
                  </motion.p>
                )}

                <button onClick={() => navigate("services", -1)} className="mt-6 text-sm text-foreground/40 hover:text-foreground transition-colors">
                  {pg.backBtn}
                </button>
              </motion.div>
            )}

            {/* STEP 3 ─ Embedded calendar */}
            {step === "calendar" && (
              <motion.div key="calendar" custom={direction} variants={slide} initial="enter" animate="center" exit="exit">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

                  {/* ── Left: booking summary ── */}
                  <div className="lg:col-span-2 space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-foreground/40 mb-4">{pg.bookingSummary}</p>

                      <div className="bg-card rounded-3xl border border-border/50 overflow-hidden">
                        {selServicesArr.map((svcId, idx) => {
                          const svc  = t.services.find(s => s.id === svcId)!;
                          const Icon = SERVICE_ICONS[svcId] ?? Sparkles;
                          const keys = Array.from(selTreatments[svcId] ?? []);
                          const chosenItems = keys.map(k => {
                            const [gi, ii] = k.split("_").map(Number);
                            return svc.menuGroups[gi]?.items[ii];
                          }).filter(Boolean);

                          return (
                            <div key={svcId} className={`px-5 py-4 ${idx < selServicesArr.length - 1 ? "border-b border-border/50" : ""}`}>
                              <div className="flex items-center gap-2 mb-2.5">
                                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                  <Icon className="w-3 h-3 text-primary" strokeWidth={1.5} />
                                </div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{svc.title}</p>
                              </div>
                              <div className="space-y-1.5 pl-8">
                                {chosenItems.map((item, i) => (
                                  <div key={i} className="flex items-baseline justify-between gap-3">
                                    <p className="text-xs text-foreground/65 font-light leading-snug">{item!.name}</p>
                                    {item!.price && (
                                      <p className="text-xs text-foreground/40 shrink-0 tabular-nums">{item!.price}</p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}

                        {/* Total duration footer */}
                        <div className="flex items-center justify-between px-5 py-4 bg-primary/[0.04] border-t-2 border-primary/15">
                          <div className="flex items-center gap-1.5 text-xs text-foreground/50">
                            <Clock className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
                            {pg.estimatedDuration}
                          </div>
                          <span className="font-serif text-primary">{pg.approx} {formatDuration(totalMin)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-foreground/40 mb-2">{pg.notesLabel}</label>
                      <textarea
                        rows={3} value={notes} onChange={e => setNotes(e.target.value)}
                        placeholder={pg.notesPlaceholder}
                        className="w-full px-4 py-3 rounded-2xl border border-border bg-card text-foreground placeholder:text-foreground/25 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm resize-none"
                      />
                    </div>

                    {/* Cal note */}
                    <div className="flex items-start gap-2.5 text-xs text-foreground/45 bg-card p-4 rounded-2xl border border-border/50">
                      <CalendarDays className="w-4 h-4 shrink-0 mt-0.5 text-primary" strokeWidth={1.5} />
                      <span className="font-light leading-relaxed">{pg.calNote}</span>
                    </div>

                    <button onClick={() => navigate("treatments", -1)} className="text-sm text-foreground/40 hover:text-foreground transition-colors">
                      {pg.backBtn}
                    </button>
                  </div>

                  {/* ── Right: Cal.com iframe ── */}
                  <div className="lg:col-span-3">
                    <div className="rounded-3xl overflow-hidden border border-border/40 shadow-sm bg-background" style={{ minHeight: 700 }}>
                      <iframe
                        src={calSrc()}
                        width="100%"
                        height="700"
                        frameBorder="0"
                        style={{ border: 0, display: "block", minHeight: 700 }}
                        allow="camera; microphone; payment"
                        title="Book an appointment"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </section>

      {/* ── Floating bottom bar (Steps 1 & 2) ──────────────────── */}
      <AnimatePresence>
        {(step === "services" || step === "treatments") && (
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 right-0 z-40 px-6 md:px-12 pb-6"
          >
            <div className="max-w-5xl mx-auto">
              <div className="bg-foreground/95 backdrop-blur-md text-background rounded-2xl px-6 py-4 flex items-center justify-between gap-4 shadow-2xl">

                {/* Status text */}
                <div className="flex items-center gap-3 min-w-0">
                  {step === "services" && (
                    selServices.size > 0 ? (
                      <>
                        <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                          {selServices.size}
                        </span>
                        <p className="text-sm font-light truncate">
                          {selServices.size === 1
                            ? t.services.find(s => selServices.has(s.id))?.title
                            : `${selServices.size} services selected`}
                          {totalMin > 0 && (
                            <span className="text-background/50 ml-2">· {pg.approx} {formatDuration(totalMin)}</span>
                          )}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm text-background/40 font-light">{pg.noServiceSelected}</p>
                    )
                  )}

                  {step === "treatments" && (() => {
                    const configured = selServicesArr.filter(id => treatCount(id) > 0).length;
                    const total = Object.values(selTreatments).reduce((s, set) => s + set.size, 0);
                    return (
                      <>
                        <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                          {total}
                        </span>
                        <p className="text-sm text-background/75 font-light truncate">
                          {configured} / {selServicesArr.length} services configured
                        </p>
                      </>
                    );
                  })()}
                </div>

                {/* Continue button */}
                <button
                  data-testid="button-continue"
                  onClick={step === "services" ? onContinueFromServices : onContinueFromTreatments}
                  disabled={step === "services" && selServices.size === 0}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-xs uppercase tracking-widest font-medium transition-all hover:bg-primary/90 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100 shrink-0"
                >
                  {pg.continueBtn} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Padding to clear floating bar */}
      {(step === "services" || step === "treatments") && <div className="h-24" />}

      <footer className="py-10 bg-primary text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Be Well with Inas Medi-Spa. {t.footer}</p>
      </footer>
    </div>
  );
}
