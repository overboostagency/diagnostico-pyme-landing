export function Logo() {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-90"
      aria-label="Diagnóstico Pyme"
    >
      <svg
        className="w-7 h-7 shrink-0"
        viewBox="0 0 64 64"
        aria-hidden="true"
      >
        <g fill="none" stroke="#475569" strokeWidth="1.5">
          <rect x="4" y="4" width="16" height="16" rx="3.5" />
          <rect x="24" y="4" width="16" height="16" rx="3.5" />
          <rect x="44" y="4" width="16" height="16" rx="3.5" />
          <rect x="4" y="24" width="16" height="16" rx="3.5" />
          <rect x="24" y="24" width="16" height="16" rx="3.5" />
          <rect x="44" y="24" width="16" height="16" rx="3.5" />
          <rect x="4" y="44" width="16" height="16" rx="3.5" />
          <rect x="24" y="44" width="16" height="16" rx="3.5" />
          <rect x="44" y="44" width="16" height="16" rx="3.5" />
        </g>
        <circle cx="32" cy="32" r="5.5" fill="#22d3ee" />
      </svg>
      <span className="inline-flex flex-col leading-none font-bold text-[13px] tracking-tight">
        <span className="text-[#cbd5e1]">Diagnóstico</span>
        <span className="text-[#22d3ee] mt-0.5">Pyme</span>
      </span>
    </a>
  );
}
