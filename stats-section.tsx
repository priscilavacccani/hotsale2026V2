"use client"

import { Smartphone, ShoppingCart, CreditCard, Truck, MessageSquare } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const screens = [
  {
    id: "home",
    label: "Home",
    icon: Smartphone,
    content: {
      header: "HOT SALE",
      badge: "HASTA 50% OFF",
      items: ["Producto Destacado 1", "Producto Destacado 2", "Producto Destacado 3"]
    }
  },
  {
    id: "cart",
    label: "Carrito",
    icon: ShoppingCart,
    content: {
      header: "Tu Carrito",
      badge: "3 productos",
      items: ["Remera Premium - $12.990", "Jean Slim Fit - $24.990", "Zapatillas Run - $45.990"]
    }
  },
  {
    id: "checkout",
    label: "Checkout",
    icon: CreditCard,
    content: {
      header: "Pago Seguro",
      badge: "Pago Nube",
      items: ["12 cuotas sin interes", "Procesando...", "Confirmar compra"]
    }
  },
  {
    id: "shipping",
    label: "Envio",
    icon: Truck,
    content: {
      header: "Envio Nube",
      badge: "Gratis",
      items: ["Llega manana", "Retiro en sucursal", "Envio express"]
    }
  },
  {
    id: "chat",
    label: "Soporte",
    icon: MessageSquare,
    content: {
      header: "Chat Nube",
      badge: "IA",
      items: ["Hola! En que puedo ayudarte?", "Seguimiento de pedido", "Cambios y devoluciones"]
    }
  }
]

function PhoneMockup({ screen, isActive }: { screen: typeof screens[0]; isActive: boolean }) {
  return (
    <div className={cn(
      "relative transition-all duration-500",
      isActive ? "scale-100 opacity-100" : "scale-95 opacity-40"
    )}>
      {/* Phone frame */}
      <div className="relative mx-auto w-[220px] sm:w-[260px]">
        {/* Glow effect */}
        <div className="absolute -inset-4 rounded-[40px] bg-[#0050C3]/20 blur-2xl" />
        
        {/* Phone body */}
        <div className="relative rounded-[32px] border-4 border-[#1E3A5F] bg-[#0A1628] p-2 shadow-2xl">
          {/* Notch */}
          <div className="absolute left-1/2 top-4 h-6 w-24 -translate-x-1/2 rounded-full bg-[#0A1628]" />
          
          {/* Screen */}
          <div className="relative aspect-[9/19] overflow-hidden rounded-[24px] bg-gradient-to-b from-[#12203A] to-[#0A1628]">
            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-8 pb-4">
              <span className="text-[10px] text-[#6B7F99]">9:41</span>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-[#00A3E0]" />
                <div className="h-2 w-4 rounded bg-[#6B7F99]" />
              </div>
            </div>
            
            {/* App content */}
            <div className="px-4 pt-2">
              {/* Header */}
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">{screen.content.header}</h3>
                <span className="rounded-full bg-[#0050C3] px-2 py-0.5 text-[10px] font-semibold text-white">
                  {screen.content.badge}
                </span>
              </div>
              
              {/* Items */}
              <div className="space-y-3">
                {screen.content.items.map((item, i) => (
                  <div 
                    key={i}
                    className="flex items-center gap-3 rounded-xl border border-[#1E3A5F] bg-[#12203A]/50 p-3"
                  >
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#0050C3]/30 to-[#00A3E0]/30" />
                    <span className="text-xs text-[#B8C9E0]">{item}</span>
                  </div>
                ))}
              </div>
              
              {/* Bottom nav indicator */}
              <div className="mt-8 flex justify-center">
                <div className="h-1 w-24 rounded-full bg-[#1E3A5F]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MobileMockupsSection() {
  const [activeScreen, setActiveScreen] = useState(0)
  
  return (
    <section className="bg-[#0A1628] py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0050C3]/30 bg-[#0050C3]/10 px-4 py-2">
            <Smartphone className="h-4 w-4 text-[#0050C3]" />
            <span className="text-sm font-medium text-[#B8C9E0]">Experiencia Mobile-First</span>
          </div>
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl text-balance">
            El 78% de las ventas Hot Sale son mobile
          </h2>
          <p className="mx-auto max-w-2xl text-[#B8C9E0]">
            Tu tienda Nube esta optimizada para convertir en cualquier dispositivo con un checkout 4x mas rapido.
          </p>
        </div>
        
        {/* Phone navigation */}
        <div className="mb-12 flex flex-wrap justify-center gap-2 sm:gap-4">
          {screens.map((screen, index) => {
            const Icon = screen.icon
            return (
              <button
                key={screen.id}
                onClick={() => setActiveScreen(index)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                  activeScreen === index
                    ? "bg-[#0050C3] text-white shadow-[0_0_20px_rgba(0,80,195,0.4)]"
                    : "border border-[#1E3A5F] bg-[#12203A] text-[#B8C9E0] hover:border-[#0050C3]/50"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{screen.label}</span>
              </button>
            )
          })}
        </div>
        
        {/* Phones display */}
        <div className="relative">
          {/* Background glow */}
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0050C3]/10 blur-3xl" />
          
          <div className="relative flex items-center justify-center gap-4 sm:gap-8">
            {/* Left phone (previous) */}
            <div className="hidden lg:block">
              <PhoneMockup 
                screen={screens[(activeScreen - 1 + screens.length) % screens.length]} 
                isActive={false}
              />
            </div>
            
            {/* Center phone (active) */}
            <PhoneMockup 
              screen={screens[activeScreen]} 
              isActive={true}
            />
            
            {/* Right phone (next) */}
            <div className="hidden lg:block">
              <PhoneMockup 
                screen={screens[(activeScreen + 1) % screens.length]} 
                isActive={false}
              />
            </div>
          </div>
        </div>
        
        {/* Features below mockups */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#1E3A5F] bg-[#12203A]/50 p-6 text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0050C3]/20">
              <CreditCard className="h-6 w-6 text-[#0050C3]" />
            </div>
            <h3 className="mb-2 font-semibold text-white">Pago Nube</h3>
            <p className="text-sm text-[#6B7F99]">+30% conversion con checkout optimizado</p>
          </div>
          <div className="rounded-2xl border border-[#1E3A5F] bg-[#12203A]/50 p-6 text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0050C3]/20">
              <Truck className="h-6 w-6 text-[#0050C3]" />
            </div>
            <h3 className="mb-2 font-semibold text-white">Envio Nube</h3>
            <p className="text-sm text-[#6B7F99]">15% mas economico sin perder velocidad</p>
          </div>
          <div className="rounded-2xl border border-[#1E3A5F] bg-[#12203A]/50 p-6 text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0050C3]/20">
              <MessageSquare className="h-6 w-6 text-[#0050C3]" />
            </div>
            <h3 className="mb-2 font-semibold text-white">Chat Nube</h3>
            <p className="text-sm text-[#6B7F99]">IA que atiende 24/7 con tu voz de marca</p>
          </div>
        </div>
      </div>
    </section>
  )
}
