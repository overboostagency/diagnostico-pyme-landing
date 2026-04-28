"use client";

import { ChevronRight, CheckIcon, AiSparkIcon } from "./icons";

interface HeroProps {
  onStart: () => void;
}

function LiveDot() {
  return (
    <span className="relative inline-flex w-2 h-2">
      <span
        className="absolute inset-0 rounded-full bg-cyan-400 opacity-60"
        style={{ animation: "dp-ping 2.4s cubic-bezier(0,0,0.2,1) infinite" }}
      />
      <span className="relative w-2 h-2 rounded-full bg-cyan-400" />
    </span>
  );
}

function TypingDot({ delay }: { delay: number }) {
  return (
    <span
      className="w-1.5 h-1.5 rounded-full bg-slate-500"
      style={{ animation: `dp-typing 1.4s ease-in-out ${delay}ms infinite` }}
    />
  );
}

const trustItems = ["Sin tarjeta", "Reporte descargable", "Datos privados"];

const avatars = [
  { initials: "MC", bg: "#0e7490" },
  { initials: "JR", bg: "#155e75" },
  { initials: "AL", bg: "#0891b2" },
  { initials: "+", bg: "#164e63" },
];

const bars = [
  { label: "Operaciones", val: 55, alert: true },
  { label: "Finanzas", val: 82, alert: false },
  { label: "Comercial", val: 68, alert: false },
  { label: "Equipo", val: 74, alert: false },
];

export function Hero({ onStart }: HeroProps) {
  return (
    <section className="relative overflow-hidden px-6 py-14 md:px-8 md:py-20 lg:pb-24">
      {/* Atmospheric background */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute rounded-full"
          style={{
            top: -160,
            right: -120,
            width: 640,
            height: 640,
            background:
              "radial-gradient(circle, rgba(6,182,212,0.22) 0%, rgba(6,182,212,0.06) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: -200,
            left: -160,
            width: 560,
            height: 560,
            background:
              "radial-gradient(circle, rgba(20,184,166,0.16) 0%, transparent 60%)",
            filter: "blur(48px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 80%)",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 80%)",
          }}
        />
      </div>

      {/* Two-column grid */}
      <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
        {/* ── LEFT: copy & CTAs ── */}
        <div className="flex flex-col items-start">
          {/* Eyebrow */}
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[#67e8f9] text-xs font-medium"
            style={{
              background: "rgba(8,51,68,0.5)",
              borderColor: "rgba(21,94,117,0.5)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-cyan-400"
              style={{ boxShadow: "0 0 0 4px rgba(34,211,238,0.2)" }}
            />
            Nuevo · Diagnóstico estratégico con IA
          </span>

          {/* Headline */}
          <h1
            className="mt-6 text-white font-extrabold leading-[1.05] tracking-[-0.025em] text-[44px] md:text-[56px] xl:text-[64px]"
          >
            Sabé exactamente qué frena
            <br />
            tu negocio.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22d3ee 0%, #5eead4 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              En 15 minutos.
            </span>
          </h1>

          {/* Deck */}
          <p className="mt-6 max-w-[540px] text-[#cbd5e1] text-[18px] leading-relaxed">
            Una entrevista conversacional con IA evalúa{" "}
            <strong className="text-white font-semibold">
              10 dimensiones críticas
            </strong>{" "}
            de tu pyme y te entrega un reporte ejecutivo con plan de acción
            priorizado. Sin consultoras. Sin planillas.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mt-9">
            <button
              onClick={onStart}
              type="button"
              className="inline-flex items-center gap-2 rounded-lg text-white font-semibold text-base transition-all hover:-translate-y-px hover:bg-[#22d3ee] cursor-pointer"
              style={{
                background: "#06b6d4",
                padding: "16px 28px",
                boxShadow:
                  "0 8px 24px -8px rgba(6,182,212,0.6), 0 1px 2px rgba(0,0,0,0.2)",
              }}
            >
              Iniciar diagnóstico gratis
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("como-funciona")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              type="button"
              className="inline-flex items-center gap-2 rounded-md bg-slate-800 text-[#e2e8f0] border border-slate-700 font-medium text-[15px] hover:bg-slate-700 transition-colors cursor-pointer"
              style={{ padding: "14px 22px" }}
            >
              Ver cómo funciona
            </button>
          </div>

          {/* Trust */}
          <div className="flex flex-wrap gap-5 mt-5">
            {trustItems.map((item) => (
              <div
                key={item}
                className="inline-flex items-center gap-1.5 text-[#94a3b8] text-[13px] text-cyan-400"
              >
                <CheckIcon />
                <span className="text-[#94a3b8]">{item}</span>
              </div>
            ))}
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-3.5 mt-8 pt-8 border-t border-slate-700/50 w-full max-w-[520px]">
            <div className="flex">
              {avatars.map((av, i) => (
                <span
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-[#0f172a] inline-flex items-center justify-center text-white font-bold text-[11px] tracking-wide"
                  style={{ background: av.bg, marginLeft: i === 0 ? 0 : -10 }}
                >
                  {av.initials}
                </span>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="text-amber-400 text-[13px] font-semibold">
                ★★★★★{" "}
                <span className="text-slate-100 ml-1">4.9/5</span>
              </div>
              <div className="text-[#94a3b8] text-xs mt-0.5">
                + 2.400 pymes ya se diagnosticaron
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: product mock ── */}
        <div className="relative">
          {/* Browser mock frame */}
          <div
            className="relative rounded-[14px] overflow-hidden"
            style={{
              background: "rgba(15,23,42,0.85)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(51,65,85,0.7)",
              boxShadow:
                "0 30px 60px -20px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,211,238,0.05), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            {/* Chrome bar */}
            <div
              className="flex items-center gap-2 px-4 py-3 border-b border-slate-700/50"
              style={{ background: "rgba(2,6,23,0.4)" }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: "#ef4444", opacity: 0.7 }}
              />
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: "#f59e0b", opacity: 0.7 }}
              />
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: "#10b981", opacity: 0.7 }}
              />
              <span className="flex-1 text-center text-slate-500 text-[11px] font-mono">
                diagnosticopyme.com / entrevista
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-400 text-[11px] font-medium">
                <LiveDot /> en vivo
              </span>
            </div>

            {/* Chat body */}
            <div
              className="px-5 py-6 flex flex-col gap-3.5"
              style={{ minHeight: 360 }}
            >
              {/* Progress bar */}
              <div className="mb-1.5">
                <div
                  className="h-1 rounded-full overflow-hidden"
                  style={{ background: "rgba(51,65,85,0.6)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: "40%",
                      background: "linear-gradient(90deg, #06b6d4, #22d3ee)",
                      boxShadow: "0 0 12px rgba(34,211,238,0.5)",
                    }}
                  />
                </div>
                <span className="block mt-2 text-[#94a3b8] text-[11px] font-medium">
                  Dimensión 4 de 10 · Operaciones
                </span>
              </div>

              {/* AI message */}
              <div className="flex gap-2 max-w-[85%] self-start">
                <div
                  className="w-[26px] h-[26px] rounded-full shrink-0 border inline-flex items-center justify-center text-cyan-400"
                  style={{
                    background: "#083344",
                    borderColor: "rgba(21,94,117,0.6)",
                  }}
                >
                  <AiSparkIcon />
                </div>
                <div
                  className="px-3.5 py-2.5 rounded-xl rounded-tl-sm text-[13px] leading-relaxed text-[#e2e8f0]"
                  style={{
                    background: "rgba(30,41,59,0.7)",
                    border: "1px solid rgba(51,65,85,0.5)",
                  }}
                >
                  ¿Cómo describirías el control que tenés sobre tus márgenes hoy?
                </div>
              </div>

              {/* User message */}
              <div className="flex flex-row-reverse gap-2 max-w-[85%] self-end">
                <div
                  className="px-3.5 py-2.5 rounded-xl rounded-tr-sm text-[13px] leading-relaxed text-white"
                  style={{ background: "#0e7490" }}
                >
                  Más o menos. Sé los números a fin de mes pero no en tiempo
                  real.
                </div>
              </div>

              {/* AI typing */}
              <div className="flex gap-2 max-w-[85%] self-start">
                <div
                  className="w-[26px] h-[26px] rounded-full shrink-0 border inline-flex items-center justify-center text-cyan-400"
                  style={{
                    background: "#083344",
                    borderColor: "rgba(21,94,117,0.6)",
                  }}
                >
                  <AiSparkIcon />
                </div>
                <div
                  className="inline-flex gap-1 px-3.5 py-3 rounded-xl rounded-tl-sm"
                  style={{
                    background: "rgba(30,41,59,0.7)",
                    border: "1px solid rgba(51,65,85,0.5)",
                  }}
                >
                  <TypingDot delay={0} />
                  <TypingDot delay={200} />
                  <TypingDot delay={400} />
                </div>
              </div>
            </div>
          </div>

          {/* Floating result card */}
          <div
            className="absolute rounded-xl border hero-float-card"
            style={{
              right: -16,
              bottom: -28,
              width: 280,
              padding: "16px 18px",
              background: "rgba(8,15,30,0.95)",
              backdropFilter: "blur(20px)",
              borderColor: "rgba(34,211,238,0.25)",
              boxShadow:
                "0 20px 40px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(34,211,238,0.1)",
              animation: "dp-float 4s ease-in-out infinite",
            }}
          >
            <div className="flex items-baseline justify-between mb-3.5">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-cyan-400">
                Tu diagnóstico
              </span>
              <span className="text-white text-[28px] font-extrabold tracking-tight leading-none">
                7.2
                <span className="text-slate-500 text-sm font-medium">/10</span>
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {bars.map(({ label, val, alert }) => (
                <div
                  key={label}
                  className="grid items-center gap-2"
                  style={{ gridTemplateColumns: "70px 1fr 24px" }}
                >
                  <span className="text-[#cbd5e1] text-[11px] font-medium">
                    {label}
                  </span>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: "rgba(51,65,85,0.7)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${val}%`,
                        background: alert
                          ? "linear-gradient(90deg, #f97316, #fb923c)"
                          : "linear-gradient(90deg, #06b6d4, #22d3ee)",
                      }}
                    />
                  </div>
                  <span className="text-[#94a3b8] text-[11px] text-right tabular-nums">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
