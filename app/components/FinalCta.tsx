"use client";

import { ChevronRight } from "./icons";

interface FinalCtaProps {
  onStart: () => void;
}

function LivePill() {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border text-cyan-400 text-xs font-medium px-3 py-1"
      style={{
        background: "rgba(30,41,59,0.4)",
        borderColor: "rgba(71,85,105,0.5)",
      }}
    >
      <span className="relative inline-flex w-2 h-2">
        <span
          className="absolute inset-0 rounded-full bg-cyan-400 opacity-60"
          style={{
            animation: "dp-ping 2.4s cubic-bezier(0,0,0.2,1) infinite",
          }}
        />
        <span className="relative w-2 h-2 rounded-full bg-cyan-400" />
      </span>
      Empezá ahora
    </span>
  );
}

export function FinalCta({ onStart }: FinalCtaProps) {
  return (
    <section className="max-w-[896px] mx-auto px-6 pt-20 pb-24">
      {/* Glass panel */}
      <div
        className="relative rounded-2xl overflow-hidden border"
        style={{
          background: "rgba(15,23,42,0.6)",
          backdropFilter: "blur(24px)",
          borderColor: "rgba(51,65,85,0.5)",
        }}
      >
        {/* Background blobs */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute rounded-full"
            style={{
              right: -96,
              top: -96,
              width: 384,
              height: 384,
              background: "rgba(6,182,212,0.10)",
              filter: "blur(64px)",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              left: -64,
              top: 128,
              width: 288,
              height: 288,
              background: "rgba(20,184,166,0.10)",
              filter: "blur(64px)",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              bottom: -80,
              right: "33%",
              width: 256,
              height: 256,
              background: "rgba(34,211,238,0.10)",
              filter: "blur(64px)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              opacity: 0.035,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        {/* Hairlines */}
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 py-16 sm:px-10 sm:py-20">
          <LivePill />
          <h2 className="text-[#f1f5f9] text-[24px] sm:text-[30px] font-bold leading-[1.2] mt-3">
            Empezá tu diagnóstico ahora
          </h2>
          <p className="text-[#cbd5e1] text-sm sm:text-base leading-relaxed mt-3 max-w-[480px]">
            Toma 15 minutos. El reporte es tuyo.
          </p>
          <button
            onClick={onStart}
            type="button"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#0e7490] text-white font-semibold text-sm px-6 py-3 shadow-sm hover:bg-[#155e75] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617] focus-visible:ring-[#0891b2] cursor-pointer"
          >
            Iniciar diagnóstico
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
