"use client"

import { Package, DollarSign, ShoppingCart, TrendingUp } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const stats = [
  {
    icon: Package,
    value: 11,
    suffix: "M+",
    label: "Unidades vendidas",
    description: "En Hot Sale 2025"
  },
  {
    icon: DollarSign,
    value: 638,
    suffix: "MM+",
    prefix: "$",
    label: "Pesos facturados",
    description: "Facturacion total"
  },
  {
    icon: ShoppingCart,
    value: 12.1,
    suffix: "M",
    label: "Productos transaccionados",
    description: "Durante el evento"
  }
]

function AnimatedNumber({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          let start = 0
          const duration = 2000
          const startTime = performance.now()
          
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4)
            setCount(value * easeOutQuart)
            
            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(value)
            }
          }
          
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )
    
    if (ref.current) {
      observer.observe(ref.current)
    }
    
    return () => observer.disconnect()
  }, [value, hasAnimated])
  
  const displayValue = Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)
  
  return (
    <div ref={ref} className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
      <span className="bg-gradient-to-r from-white to-[#B8C9E0] bg-clip-text text-transparent">
        {prefix}{displayValue}{suffix}
      </span>
    </div>
  )
}

export function StatsSection() {
  return (
    <section id="stats" className="relative overflow-hidden bg-[#12203A] py-20 lg:py-28">
      {/* Background elements */}
      <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-[#0A1628] to-transparent" />
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#0A1628] to-transparent" />
      <div className="absolute left-1/4 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#0050C3]/10 blur-[100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0050C3]/30 bg-[#0050C3]/10 px-4 py-2">
            <TrendingUp className="h-4 w-4 text-[#0050C3]" />
            <span className="text-sm font-medium text-[#B8C9E0]">Datos de Hot Sale 2025</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl text-balance">
            El evento ecommerce mas grande del ano
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#B8C9E0]">
            El Hot Sale no es un pico de 72 horas; es una semana entera de trafico masivo que puede definir tu ano.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className="group relative"
            >
              {/* Card glow */}
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-[#0050C3]/50 to-[#00A3E0]/50 opacity-0 blur transition-opacity group-hover:opacity-100" />
              
              <div className="relative flex flex-col items-center rounded-3xl border border-[#1E3A5F] bg-[#0A1628] p-10 text-center transition-all group-hover:border-[#0050C3]/50">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0050C3]/20 to-[#00A3E0]/10">
                  <stat.icon className="h-8 w-8 text-[#0050C3]" />
                </div>
                <AnimatedNumber value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                <p className="mt-3 text-lg font-semibold text-white">{stat.label}</p>
                <p className="mt-1 text-sm text-[#6B7F99]">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
