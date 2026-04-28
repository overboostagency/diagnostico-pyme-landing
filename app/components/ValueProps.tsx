import { ChatIcon, BarsIcon, DocIcon } from "./icons";

const items = [
  {
    Icon: ChatIcon,
    title: "Entrevista conversacional",
    body: "Sin formularios tediosos. Una conversación guiada con IA que se adapta al contexto de tu negocio.",
  },
  {
    Icon: BarsIcon,
    title: "Scoring multidimensional",
    body: "10 dimensiones evaluadas con puntajes, alertas críticas y recomendaciones automáticas.",
  },
  {
    Icon: DocIcon,
    title: "Reporte ejecutivo",
    body: "SWOT, prioridades, próximos pasos y recomendaciones listas para presentar al equipo o al board.",
  },
];

export function ValueProps() {
  return (
    <section className="max-w-[1152px] mx-auto px-6 sm:px-8 pt-16 sm:pt-20">
      <div className="max-w-[640px] mb-10">
        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
          Por qué importa
        </span>
        <h2 className="text-[#f1f5f9] text-[30px] font-bold leading-[1.2] mt-3">
          Diagnóstico estratégico, sin consultoras ni planillas
        </h2>
        <p className="text-[#94a3b8] text-sm leading-relaxed mt-3">
          Tres piezas que reemplazan semanas de trabajo manual.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map(({ Icon, title, body }) => (
          <article
            key={title}
            className="bg-[#0f172a] border border-[#1e293b] rounded-lg shadow-sm transition-colors hover:border-[#334155] p-7"
          >
            <div
              className="inline-flex items-center justify-center w-12 h-12 rounded-full text-cyan-400"
              style={{
                background: "#164e63",
                boxShadow: "inset 0 0 0 1px rgba(21,94,117,0.4)",
              }}
            >
              <div className="w-5 h-5">
                <Icon />
              </div>
            </div>
            <h3 className="text-[#f1f5f9] text-lg font-semibold mt-5">
              {title}
            </h3>
            <p className="text-[#cbd5e1] text-sm leading-relaxed mt-2">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
