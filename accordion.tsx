"use client"

import { useState } from "react"
import { Server, Smartphone, Flame, Mail, MonitorPlay, ShoppingCart, Truck, Package, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

const phases = [
  {
    id: "fase1",
    title: "FASE 1",
    subtitle: "Preparacion del E-commerce",
    timing: "El Mes Previo",
    color: "bg-[#0050C3]",
    items: [
      {
        icon: Server,
        title: "Infraestructura",
        description: "El servidor usa AWS de Amazon, garantizando estabilidad total ante picos masivos."
      },
      {
        icon: Package,
        title: "Stock y Backups",
        description: "Refuerzo de inventario de productos estrella. Descarga obligatoria de un archivo CSV de respaldo de tu catalogo."
      },
      {
        icon: Smartphone,
        title: "UX/UI y Navegacion",
        description: "Crea una categoria oculta de Ofertas. Disena banners tematicos y optimiza mobile (93% del trafico)."
      }
    ]
  },
  {
    id: "fase2",
    title: "FASE 2",
    subtitle: "Calentamiento y Expectativa",
    timing: "La Semana Previa",
    color: "bg-[#00A3E0]",
    items: [
      {
        icon: Mail,
        title: "El Objetivo: Captacion de Leads",
        description: "No busques la venta hoy; busca el email o el telefono para el lunes."
      },
      {
        icon: Flame,
        title: "Las Tacticas",
        description: "Listas VIP en WhatsApp, Mejores Amigos en Instagram, e Email Marketing con Sneak Peeks usando Marketing Nube."
      },
      {
        icon: AlertTriangle,
        title: "La Regla de Oro",
        description: "Comunica 3 a 5 dias antes. Si avisas con demasiada anticipacion, congelaras tus ventas regulares."
      }
    ]
  },
  {
    id: "fase3",
    title: "FASE 3",
    subtitle: "El War Room",
    timing: "Durante el Evento",
    color: "bg-[#0050C3]",
    items: [
      {
        icon: MonitorPlay,
        title: "Encendido de Pauta",
        description: "Prende campanas de Meta/Google 4 o 5 horas antes de las 00:00 para salir de la fase de aprendizaje antes de la congestion."
      },
      {
        icon: ShoppingCart,
        title: "Monitoreo en Vivo",
        description: "Usa Estadisticas Nube. Durante las primeras 2 horas, divide a tu equipo para comparar tus precios estrella contra la competencia."
      },
      {
        icon: Package,
        title: "Flexibilidad de Stock",
        description: "Si un producto estrella se agota, pausa su pauta inmediatamente. Usa el cartel de Agotado como FOMO y empuja un segundo producto."
      }
    ]
  },
  {
    id: "fase4",
    title: "FASE 4",
    subtitle: "Logistica",
    timing: "El Verdadero Protagonista",
    color: "bg-[#00A3E0]",
    items: [
      {
        icon: Truck,
        title: "El Riesgo",
        description: "Vender miles de productos y entregar tarde o mal destruye la marca. La logistica es la verdadera prueba de fuego."
      },
      {
        icon: Package,
        title: "La Accion Preventiva",
        description: "Acolchonar las promesas de dias de entrega. Habilitar Retiro en Tienda para bajar la ansiedad del comprador y ahorrar costos."
      },
      {
        icon: Server,
        title: "La Herramienta",
        description: "Centraliza la operacion con Envio Nube. Ofrece tarifas competitivas que hacen viable el Envio Gratis e imprime etiquetas masivamente."
      }
    ]
  }
]

export function PhasesSection() {
  const [activePhase, setActivePhase] = useState("fase1")
  
  const currentPhase = phases.find(p => p.id === activePhase)
  
  return (
    <section id="phases" className="bg-[#0A1628] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Las 4 Fases del Hot Sale
          </h2>
          <p className="mx-auto max-w-2xl text-[#B8C9E0]">
            Un plan de accion completo desde la preparacion hasta la entrega.
          </p>
        </div>
        
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {phases.map((phase) => (
            <button
              key={phase.id}
              onClick={() => setActivePhase(phase.id)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                activePhase === phase.id
                  ? "bg-[#0050C3] text-white shadow-[0_0_20px_rgba(0,80,195,0.4)]"
                  : "border border-[#1E3A5F] bg-[#12203A] text-[#B8C9E0] hover:border-[#0050C3]/50"
              )}
            >
              {phase.title}: {phase.subtitle}
            </button>
          ))}
        </div>
        
        {currentPhase && (
          <div className="rounded-2xl border border-[#1E3A5F] bg-[#12203A] p-8 shadow-[0_0_50px_rgba(0,80,195,0.1)]">
            <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <div>
                <div className={cn("mb-2 inline-block rounded-lg px-3 py-1 text-sm font-medium text-white", currentPhase.color)}>
                  {currentPhase.timing}
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {currentPhase.title}: {currentPhase.subtitle}
                </h3>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {currentPhase.items.map((item) => (
                <div key={item.title} className="rounded-xl border border-[#1E3A5F] bg-[#0A1628] p-6">
                  <div className={cn("mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-[0_0_15px_rgba(0,80,195,0.3)]", currentPhase.color)}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h4 className="mb-2 font-semibold text-white">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-[#6B7F99]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
