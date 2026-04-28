"use client";

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export function Modal({ open, onClose }: ModalProps) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      style={{ background: "rgba(0,0,0,0.6)" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0f172a] border border-[#334155] rounded-xl p-8 max-w-[420px] w-full"
        style={{
          boxShadow:
            "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
          Onboarding
        </span>
        <h3 className="text-white text-[22px] font-bold mt-2">
          Empezamos en un minuto
        </h3>
        <p className="text-[#cbd5e1] text-sm leading-relaxed mt-2">
          Vas a responder unas preguntas iniciales sobre tu negocio. Después
          arrancamos la entrevista con el agente.
        </p>
        <div className="flex gap-2.5 mt-6 justify-end">
          <button
            onClick={onClose}
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1e293b] text-[#e2e8f0] border border-[#334155] font-medium text-sm px-4 py-2 hover:bg-[#334155] transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            onClick={onClose}
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0e7490] text-white font-semibold text-sm px-4 py-2 shadow-sm hover:bg-[#155e75] transition-colors cursor-pointer"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
