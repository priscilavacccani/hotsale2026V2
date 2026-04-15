import { Tag, Clock, Truck, Gift } from "lucide-react"

const elements = [
  {
    icon: Tag,
    title: "Pricing",
    description: "Descuentos reales y transparentes. El consumidor moderno rastrea el historial; inflar precios destruye la confianza."
  },
  {
    icon: Clock,
    title: "Urgencia",
    description: "Temporizador regresivo visible. Jugar con el principio de escasez acelera la toma de decisiones."
  },
  {
    icon: Truck,
    title: "Diferenciadores",
    description: "Envio Gratis (el beneficio mas buscado) o descuento adicional por transferencia mediante Pago Nube."
  },
  {
    icon: Gift,
    title: "Upselling",
    description: "Ofrecer combos 2x1 o \"Compra el look completo\" para elevar el ticket promedio."
  }
]

export function OfferAnatomy() {
  return (
    <section className="bg-[#12203A] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            La Anatomia de la Oferta Irresistible
          </h2>
          <p className="mx-auto max-w-2xl text-[#B8C9E0]">
            Los cuatro pilares para construir ofertas que convierten.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {elements.map((element, index) => (
            <div 
              key={element.title}
              className="flex gap-5 rounded-2xl border border-[#1E3A5F] bg-[#0A1628] p-6 shadow-[0_0_30px_rgba(0,80,195,0.08)]"
            >
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-[#0050C3] text-white shadow-[0_0_20px_rgba(0,80,195,0.3)]">
                <span className="text-xl font-bold">{index + 1}</span>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <element.icon className="h-5 w-5 text-[#0050C3]" />
                  <h3 className="text-lg font-semibold text-white">{element.title}</h3>
                </div>
                <p className="leading-relaxed text-[#6B7F99]">{element.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
