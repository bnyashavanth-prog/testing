"use client"

import { useEffect, useState } from "react"
import { SubmitButton } from "./SubmitButton"
import { loginAction } from "./actions"
import { User, Stethoscope, ShieldCheck, Eye, EyeOff, Mail, Lock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { AuthBackground } from "@/components/auth/AuthBackground"
import { BrandMark } from "@/components/landing/LandingContent"

type LoginRole = "patient" | "doctor" | "admin"

const ROLE_CONFIG: Record<
  LoginRole,
  {
    label: string
    title: string
    subtitle: string
    demoEmail: string
    demoPassword: string
    icon: typeof User
  }
> = {
  patient: {
    label: "Patient",
    title: "Patient Login",
    subtitle: "Sign in to book appointments & view queues",
    demoEmail: "patient@edoc.com",
    demoPassword: "123",
    icon: User,
  },
  doctor: {
    label: "Doctor",
    title: "Doctor Login",
    subtitle: "Sign in to manage sessions & patients",
    demoEmail: "doctor@edoc.com",
    demoPassword: "123",
    icon: Stethoscope,
  },
  admin: {
    label: "Admin",
    title: "Admin Login",
    subtitle: "Sign in to manage doctors & clinic records",
    demoEmail: "admin@edoc.com",
    demoPassword: "123",
    icon: ShieldCheck,
  },
}

export default function LoginPage() {
  const [activeRole, setActiveRole] = useState<LoginRole>("patient")
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [emailValue, setEmailValue] = useState("")
  const [passwordValue, setPasswordValue] = useState("")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const r = params.get("role")
    if (r === "patient" || r === "doctor" || r === "admin") {
      setActiveRole(r)
    }
  }, [])

  const currentRole = ROLE_CONFIG[activeRole]
  const RoleIcon = currentRole.icon

  const handleRoleSwitch = (role: LoginRole) => {
    setActiveRole(role)
    setError(null)
  }

  const fillDemoCredentials = (role: LoginRole) => {
    const cfg = ROLE_CONFIG[role]
    setActiveRole(role)
    setEmailValue(cfg.demoEmail)
    setPasswordValue(cfg.demoPassword)
    setError(null)
  }

  return (
    <div className="flex flex-col md:flex-row min-h-[100dvh] md:min-h-screen bg-[#f3f9fd] relative overflow-x-hidden">
      {/* LEFT PANEL */}
      <AuthBackground />

      {/* RIGHT PANEL / FORM CONTAINER */}
      <div className="flex-1 flex flex-col min-h-[100dvh] md:min-h-screen w-full relative z-10 overflow-y-auto overflow-x-hidden justify-center items-center p-4 sm:p-6 md:p-10">
        {/* TOP NAV BACK + BRAND */}
        <div className="w-full max-w-[440px] mb-5 flex items-center justify-between gap-2.5">
          <Link href="/" aria-label="eDoc Home">
            <BrandMark />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#1d75dd] transition-colors bg-white px-3 py-1.5 rounded-full border border-slate-200/70 shadow-xs"
          >
            <ArrowLeft size={14} />
            Back Home
          </Link>
        </div>

        {/* LOGIN CARD */}
        <div className="w-full max-w-[440px] bg-white rounded-3xl p-6 sm:p-9 shadow-[0_12px_36px_rgba(15,41,66,0.06)] border border-slate-100">
          {/* PATIENT / DOCTOR / ADMIN ROLE TABS */}
          <div
            role="tablist"
            aria-label="Select login portal"
            className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#f3f9fd] border border-slate-200/70 mb-6"
          >
            {(["patient", "doctor", "admin"] as LoginRole[]).map((roleKey) => {
              const cfg = ROLE_CONFIG[roleKey]
              const Icon = cfg.icon
              const isActive = activeRole === roleKey
              return (
                <button
                  key={roleKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleRoleSwitch(roleKey)}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1d75dd] text-white shadow-xs"
                      : "text-slate-600 hover:text-[#1d75dd]"
                  }`}
                >
                  <Icon size={14} />
                  <span>{cfg.label}</span>
                </button>
              )
            })}
          </div>

          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-full bg-[#eef5ff] flex items-center justify-center text-[#1d75dd]">
              <RoleIcon size={26} />
            </div>
          </div>

          <h1 className="text-center text-2xl font-bold text-[#0f2942] mb-1">
            {currentRole.title}
          </h1>
          <p className="text-center text-xs sm:text-sm text-slate-500 mb-5">
            {currentRole.subtitle}
          </p>

          {/* 1-CLICK DEMO FILL FOR ACTIVE PORTAL */}
          <div className="mb-5 flex items-center justify-between gap-2 bg-[#f3f9fd] border border-slate-200/70 rounded-xl px-3.5 py-2.5">
            <div className="text-[11px] text-slate-600 truncate">
              <span className="font-semibold text-[#0f2942]">{currentRole.label} Demo:</span>{" "}
              {currentRole.demoEmail}
            </div>
            <button
              type="button"
              onClick={() => fillDemoCredentials(activeRole)}
              className="shrink-0 text-[11px] font-bold text-[#1d75dd] bg-white hover:bg-[#eef5ff] border border-blue-200/80 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
            >
              Auto Fill
            </button>
          </div>

          {error && (
            <div className="mb-5 p-3 text-xs sm:text-sm text-red-600 bg-red-50 rounded-xl border border-red-100 text-center font-medium">
              {error}
            </div>
          )}

          <form
            action={async (formData) => {
              setError(null)
              const result = await loginAction(formData)
              if (result?.error) {
                setError(result.error)
              }
            }}
            className="space-y-4"
          >
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Mail size={18} />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder={currentRole.demoEmail}
                  autoComplete="email"
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] placeholder:text-slate-400 outline-none transition-colors focus:border-[#1d75dd] focus:bg-white"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Lock size={18} />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={passwordValue}
                  onChange={(e) => setPasswordValue(e.target.value)}
                  className="w-full pl-10 pr-11 py-3 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] placeholder:text-slate-400 outline-none transition-colors focus:border-[#1d75dd] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#1d75dd] transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <SubmitButton>Login as {currentRole.label}</SubmitButton>
            </div>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            New patient?{" "}
            <Link href="/signup" className="text-[#1d75dd] font-bold hover:underline">
              Create Patient Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
