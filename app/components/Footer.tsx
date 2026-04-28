export function Footer() {
  return (
    <footer className="border-t border-[#1e293b] bg-[#020617]">
      <div className="max-w-[1152px] mx-auto px-6 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#475569]">
        <div>© 2026 Diagnóstico Pyme</div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a
            href="#"
            className="hover:text-[#cbd5e1] transition-colors"
          >
            contacto@diagnosticopyme.com
          </a>
          <a href="#" className="hover:text-[#cbd5e1] transition-colors">
            Privacidad
          </a>
          <a href="#" className="hover:text-[#cbd5e1] transition-colors">
            Términos
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-1 hover:text-[#22d3ee] transition-colors"
          >
            Powered by{" "}
            <span className="font-semibold text-[#94a3b8]">Overboost</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
