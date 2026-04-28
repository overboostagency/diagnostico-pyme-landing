import { Logo } from "./Logo";

interface NavProps {
  onStart: () => void;
}

export function Nav({ onStart }: NavProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-900/80 bg-[#0f172a]/85 backdrop-blur-md relative">
      <div className="max-w-[1152px] mx-auto px-6 sm:px-8 h-14 flex items-center justify-between">
        <Logo />
        <button
          onClick={onStart}
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0e7490] text-white font-semibold text-sm px-4 py-2 shadow-sm hover:bg-[#155e75] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617] focus-visible:ring-[#0891b2] cursor-pointer"
        >
          Iniciar diagnóstico
        </button>
      </div>
      {/* Cyan hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
    </header>
  );
}
