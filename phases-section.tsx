import { XCircle, CheckCircle, Lightbulb } from "lucide-react"

export function MindsetSection() {
  return (
    <section className="bg-[#0A1628] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Cambio de Mindset: Del Descuento a la Adquisicion
          </h2>
          <p className="mx-auto max-w-2xl text-[#B8C9E0]">
            El verdadero valor del Hot Sale esta en la adquisicion de clientes, no solo en la facturacion inmediata.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10">
                <XCircle className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Vision Cortoplacista</h3>
            </div>
            <ul className="space-y-3 text-[#B8C9E0]">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400" />
                Medir el exito solo por la facturacion y el ROI de los 3 dias de evento.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400" />
                Sacrificar rentabilidad y logistica por el descuento mas agresivo.
              </li>
            </ul>
          </div>
          
          <div className="rounded-2xl border border-[#0050C3]/30 bg-[#0050C3]/10 p-8 shadow-[0_0_40px_rgba(0,80,195,0.1)]">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0050C3]/20">
                <CheckCircle className="h-5 w-5 text-[#0050C3]" />
              </div>
              <h3 className="text-xl font-semibold text-white">Vision 2026 (Lifetime Value)</h3>
            </div>
            <ul className="space-y-3 text-[#B8C9E0]">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0050C3]" />
                El Hot Sale es el motor de Adquisicion de Clientes mas barato del ano.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0050C3]" />
                El verdadero valor y la ganancia real ocurren en la recompra mensual tras el evento.
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 flex items-start gap-4 rounded-xl border border-[#0050C3]/20 bg-[#12203A] p-6">
          <Lightbulb className="h-6 w-6 flex-shrink-0 text-[#0050C3]" />
          <p className="text-[#B8C9E0]">
            <strong className="text-white">Consejo:</strong> No sacrifiques la experiencia de compra por el volumen. Un cliente nuevo satisfecho hoy, es un cliente recurrente manana.
          </p>
        </div>
      </div>
    </section>
  )
}
