import { CreditCard, Truck, Mail, MessageCircle } from "lucide-react"

const tools = [
  {
    icon: CreditCard,
    name: "Pago Nube",
    description: "Acepta transferencias automatizadas con confirmacion instantanea."
  },
  {
    icon: Truck,
    name: "Envio Nube",
    description: "Tarifas competitivas y gestion centralizada de despachos sin salir del administrador."
  },
  {
    icon: Mail,
    name: "Marketing Nube",
    description: "Automatizacion nativa para recuperacion de carritos y newsletters."
  },
  {
    icon: MessageCircle,
    name: "Chat Nube",
    description: "IA nativa para responder FAQs 24/7 durante los picos de consultas."
  }
]

export function EcosystemSection() {
  return (
    <section className="bg-[#0050C3] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            El Ecosistema Nube: Tu Motor de Escalamiento
          </h2>
          <p className="mx-auto max-w-2xl text-white/80">
            Herramientas integradas para maximizar tu rendimiento en Hot Sale.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <div 
              key={tool.name}
              className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/15"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <tool.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{tool.name}</h3>
              <p className="text-sm leading-relaxed text-white/80">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
