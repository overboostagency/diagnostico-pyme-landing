const steps = [
  {
    n: 1,
    title: "Respondés",
    body: "Contestás una entrevista conversacional de ~15 minutos, con preguntas que se adaptan a tu industria y tamaño.",
  },
  {
    n: 2,
    title: "Analizamos",
    body: "La IA evalúa tu negocio en 10 dimensiones clave y detecta alertas críticas automáticamente.",
  },
  {
    n: 3,
    title: "Recibís tu reporte",
    body: "Descargás un reporte estratégico con plan de acción priorizado, listo para ejecutar.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="max-w-[1152px] mx-auto px-6 sm:px-8 pt-24"
    >
      <div className="max-w-[640px] mb-10">
        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
          Cómo funciona
        </span>
        <h2 className="text-[#f1f5f9] text-[30px] font-bold leading-[1.2] mt-3">
          Del primer click al plan de acción, en tres pasos
        </h2>
      </div>
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Connector hairline */}
        <div
          className="hidden md:block absolute left-6 right-6 h-px pointer-events-none"
          style={{
            top: 52,
            background:
              "linear-gradient(90deg, transparent, rgba(6,182,212,0.25), transparent)",
          }}
          aria-hidden="true"
        />
        {steps.map(({ n, title, body }) => (
          <article
            key={n}
            className="bg-[#0f172a] border border-[#1e293b] rounded-lg shadow-sm transition-colors hover:border-[#334155] p-7 relative"
          >
            <div
              className="inline-flex items-center justify-center w-12 h-12 rounded-full text-[#67e8f9] text-base font-bold"
              style={{
                background: "#164e63",
                boxShadow: "inset 0 0 0 1px rgba(21,94,117,0.4)",
              }}
            >
              {n}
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
