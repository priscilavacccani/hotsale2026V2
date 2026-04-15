import { AlertTriangle, Shield } from "lucide-react"

const errors = [
  {
    error: "Romper la experiencia por falta de stock.",
    prevention: "Backup en CSV y sincronizacion en tiempo real."
  },
  {
    error: "Promociones falsas o precios inflados.",
    prevention: "Mantener transparencia. El usuario penaliza el engano."
  },
  {
    error: "Colapso en atencion al cliente.",
    prevention: "Definir turnos de guardia y apoyarse en bots."
  },
  {
    error: "Apagar la pauta el dia post-evento.",
    prevention: "Lunes y martes posteriores son oro puro para Remarketing."
  }
]

export function ErrorsSection() {
  return (
    <section className="bg-[#0A1628] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Diagnostico: 4 Errores Fatales a Evitar
          </h2>
          <p className="mx-auto max-w-2xl text-[#B8C9E0]">
            Conoce los errores mas comunes y como prevenirlos.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {errors.map((item, index) => (
            <div 
              key={index}
              className="overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#12203A] shadow-[0_0_30px_rgba(0,80,195,0.08)]"
            >
              <div className="flex items-start gap-4 border-b border-red-500/20 bg-red-500/5 p-5">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-500/10">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-red-400">Error {index + 1}</p>
                  <p className="font-semibold text-white">{item.error}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#0050C3]/10">
                  <Shield className="h-5 w-5 text-[#0050C3]" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[#0050C3]">Prevencion</p>
                  <p className="text-[#B8C9E0]">{item.prevention}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
