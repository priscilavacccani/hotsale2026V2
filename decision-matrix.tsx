import { ShoppingCart, AlertCircle, Zap, MessageSquare } from "lucide-react"

export function CartRescueSection() {
  return (
    <section className="bg-[#12203A] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Rescate de Ventas: Flujo de Carritos Abandonados
          </h2>
          <p className="mx-auto max-w-2xl text-[#B8C9E0]">
            No dejes que tus ventas se enfrien. Automatiza la recuperacion.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#1E3A5F] bg-[#0A1628] p-6 shadow-[0_0_30px_rgba(0,80,195,0.08)]">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E3A5F]">
              <ShoppingCart className="h-6 w-6 text-[#6B7F99]" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">El Comportamiento</h3>
            <p className="leading-relaxed text-[#6B7F99]">
              El usuario es analitico. Llenara carritos en 3 o 4 tiendas simultaneamente para comparar el precio final con envio.
            </p>
          </div>
          
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
              <AlertCircle className="h-6 w-6 text-red-400" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">El Riesgo</h3>
            <p className="leading-relaxed text-[#B8C9E0]">
              Dejar que el cliente se enfrie. En Hot Sale, el margen de atencion es de apenas minutos.
            </p>
          </div>
          
          <div className="rounded-2xl border-2 border-[#0050C3] bg-[#0050C3]/10 p-6 shadow-[0_0_40px_rgba(0,80,195,0.2)]">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0050C3] shadow-[0_0_20px_rgba(0,80,195,0.3)]">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">La Solucion Automatizada</h3>
            <p className="leading-relaxed text-[#B8C9E0]">
              Configura un email o WhatsApp automatico con Marketing Nube a los 30 minutos del abandono.
            </p>
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-3 rounded-xl border border-[#0050C3]/30 bg-[#0050C3]/10 p-6">
          <MessageSquare className="h-6 w-6 flex-shrink-0 text-[#0050C3]" />
          <p className="text-center text-[#B8C9E0]">
            <strong className="text-white">Asunto de urgencia sugerido:</strong> {'"'}Tu carrito esta que arde{'"'}
          </p>
        </div>
      </div>
    </section>
  )
}
