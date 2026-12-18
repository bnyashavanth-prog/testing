"use client"

import { Activity } from "lucide-react"

export function AuthBackground() {
  return (
    <div className="hidden md:flex relative w-[52%] h-screen flex-shrink-0 overflow-hidden bg-gradient-to-br from-[#dff1e8] via-[#e4f3f3] to-[#d9ecfa] items-center justify-center p-12 text-[#0f2942] border-r border-slate-200/60">
      {/* Lightweight static decorative accents */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-emerald-200/35 pointer-events-none" />
      <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-sky-200/45 pointer-events-none" />

      {/* Center Welcome Card */}
      <div className="relative z-10 max-w-lg text-left space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 border border-slate-200/70 text-[#1d75dd] text-xs font-semibold tracking-wide shadow-xs">
          <Activity size={14} className="text-emerald-600" />
          Modern Healthcare Platform
        </div>

        <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0f2942]">
          Book a Doctor Anytime Anywhere.
        </h2>

        <p className="text-slate-600 text-base lg:text-lg leading-relaxed">
          Skip the waiting lines. Discover qualified specialists, pick your consultation schedule, and reserve appointments in seconds.
        </p>

        {/* Doctor Preview Card matching BookDoc aesthetic */}
        <div className="bg-white/90 rounded-2xl p-4 border border-white shadow-[0_12px_32px_rgba(15,41,66,0.06)] flex items-center gap-4">
          <img
            src="/images/doctor-hero.png"
            alt="Specialist doctor"
            className="w-16 h-16 rounded-xl object-cover object-top bg-[#d9ecfa] shrink-0"
          />
          <div>
            <div className="text-sm font-bold text-[#0f2942]">Instant Queue Confirmation</div>
            <div className="text-xs text-slate-500 mt-0.5">
              24/7 online scheduling for patients, doctors, and clinic admins.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MobileFloatingIcons() {
  return null
}
