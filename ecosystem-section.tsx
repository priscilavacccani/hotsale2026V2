"use client"

import { useState, useEffect } from "react"
import { CheckCircle2, Circle, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const checklistItems = [
  "Banners y Home actualizados (ocultos hasta las 00:00)",
  "Pixel de Meta/Google verificado y trackeando correctamente",
  "Prueba real de compra (checkout) realizada desde un celular",
  "Stock de productos estrella validado y archivo CSV descargado",
  "Limites de tarjetas de credito para pauta publicitaria ampliados",
  "Turnos de guardia definidos para el equipo (War Room)"
]

function CountdownClock() {
  const [timeLeft, setTimeLeft] = useState({ hours: 48, minutes: 0, seconds: 0 })
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        }
        
        return { hours, minutes, seconds }
      })
    }, 1000)
    
    return () => clearInterval(timer)
  }, [])
  
  const formatNumber = (num: number) => num.toString().padStart(2, '0')
  
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <div className="absolute inset-0 animate-ping rounded-full bg-[#0050C3]/30" />
        <Clock className="relative h-6 w-6 text-[#0050C3]" />
      </div>
      <div className="flex items-center gap-1 font-mono text-xl font-bold tracking-wider text-white">
        <span className="rounded bg-[#0050C3]/20 px-2 py-1">{formatNumber(timeLeft.hours)}</span>
        <span className="animate-pulse text-[#0050C3]">:</span>
        <span className="rounded bg-[#0050C3]/20 px-2 py-1">{formatNumber(timeLeft.minutes)}</span>
        <span className="animate-pulse text-[#0050C3]">:</span>
        <span className="rounded bg-[#0050C3]/20 px-2 py-1">{formatNumber(timeLeft.seconds)}</span>
      </div>
    </div>
  )
}

export function ChecklistSection() {
  const [checked, setChecked] = useState<number[]>([])
  
  const toggleItem = (index: number) => {
    setChecked(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }
  
  const progress = (checked.length / checklistItems.length) * 100
  
  return (
    <section id="checklist" className="bg-[#12203A] py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0050C3]/30 bg-[#0050C3]/10 px-4 py-2">
            <span className="text-sm font-medium text-[#B8C9E0]">Tiempo restante</span>
          </div>
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl text-balance">
            Checklist Definitivo: Las ultimas 48 Horas
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-[#B8C9E0]">
            Asegurate de tener todo listo antes del evento.
          </p>
          <div className="flex justify-center">
            <CountdownClock />
          </div>
        </div>
        
        <div className="rounded-2xl border border-[#1E3A5F] bg-[#0A1628] p-6 sm:p-8 shadow-[0_0_50px_rgba(0,80,195,0.15)]">
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-white">Progreso</span>
              <span className="text-[#6B7F99]">{checked.length} de {checklistItems.length}</span>
            </div>
            <div className="relative h-4 overflow-hidden rounded-full bg-[#12203A]">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-[#0050C3] to-[#00A3E0] shadow-[0_0_15px_rgba(0,80,195,0.6)] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
              {progress > 0 && (
                <div 
                  className="absolute top-0 h-full w-8 animate-pulse bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-500"
                  style={{ left: `calc(${progress}% - 16px)` }}
                />
              )}
            </div>
          </div>
          
          <ul className="space-y-3">
            {checklistItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => toggleItem(index)}
                  className={cn(
                    "group flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all duration-300",
                    checked.includes(index)
                      ? "border-[#0050C3] bg-[#0050C3]/15 shadow-[0_0_20px_rgba(0,80,195,0.2)]"
                      : "border-[#1E3A5F] bg-[#12203A] hover:border-[#0050C3]/50 hover:bg-[#12203A]/80"
                  )}
                >
                  {checked.includes(index) ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#00A3E0]" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#6B7F99] transition-colors group-hover:text-[#0050C3]" />
                  )}
                  <span className={cn(
                    "font-medium transition-all",
                    checked.includes(index)
                      ? "text-white"
                      : "text-[#B8C9E0] group-hover:text-white"
                  )}>
                    {item}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          
          {checked.length === checklistItems.length && (
            <div className="mt-6 overflow-hidden rounded-xl border border-[#00A3E0]/50 bg-gradient-to-r from-[#0050C3]/20 to-[#00A3E0]/20 p-4 text-center shadow-[0_0_30px_rgba(0,163,224,0.3)]">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-[#00A3E0]" />
                <p className="font-semibold text-white">Excelente! Estas listo para el Hot Sale 2026</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
