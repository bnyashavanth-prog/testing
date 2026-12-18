"use client"

import { useState } from "react"
import { registerPatient } from "./actions"
import { UserPlus, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { AuthBackground } from "@/components/auth/AuthBackground"
import { SubmitButton } from "@/app/login/SubmitButton"
import { BrandMark } from "@/components/landing/LandingContent"

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="flex flex-col md:flex-row min-h-[100dvh] md:min-h-screen bg-[#f3f9fd] relative overflow-x-hidden">
      {/* LEFT PANEL */}
      <AuthBackground />

      {/* RIGHT PANEL / FORM CONTAINER */}
      <div className="flex-1 flex flex-col min-h-[100dvh] md:min-h-screen w-full relative z-10 overflow-y-auto overflow-x-hidden justify-center items-center p-4 sm:p-6 md:p-10">
        <div className="w-full max-w-[460px] mb-6 flex items-center justify-between gap-2.5">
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

        {/* SIGNUP CARD */}
        <div className="w-full max-w-[460px] bg-white rounded-3xl p-8 sm:p-10 shadow-[0_12px_36px_rgba(15,41,66,0.06)] border border-slate-100">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-full bg-[#eef5ff] flex items-center justify-center text-[#1d75dd]">
              <UserPlus size={26} />
            </div>
          </div>

          <h1 className="text-center text-2xl font-bold text-[#0f2942] mb-1">Create Account</h1>
          <p className="text-center text-sm text-slate-500 mb-6">Register as a new patient</p>

          {error && (
            <div className="mb-5 p-3 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100 text-center font-medium">
              {error}
            </div>
          )}

          <form
            action={async (formData) => {
              setError(null)
              const result = await registerPatient(formData)
              if (result?.error) {
                setError(result.error)
              }
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
              <input
                name="pname"
                type="text"
                required
                placeholder="John Doe"
                className="w-full px-4 py-2.5 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] placeholder:text-slate-400 outline-none transition-colors focus:border-[#1d75dd] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] placeholder:text-slate-400 outline-none transition-colors focus:border-[#1d75dd] focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">NIC Number</label>
                <input
                  name="pnic"
                  type="text"
                  required
                  className="w-full px-4 py-2.5 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] outline-none transition-colors focus:border-[#1d75dd] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Date of Birth</label>
                <input
                  name="pdob"
                  type="date"
                  required
                  className="w-full px-4 py-2.5 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] outline-none transition-colors focus:border-[#1d75dd] focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone</label>
                <input
                  name="ptel"
                  type="tel"
                  required
                  className="w-full px-4 py-2.5 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] outline-none transition-colors focus:border-[#1d75dd] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
                <input
                  name="password"
                  type="password"
                  required
                  className="w-full px-4 py-2.5 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] outline-none transition-colors focus:border-[#1d75dd] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Address</label>
              <textarea
                name="paddress"
                required
                rows={2}
                className="w-full px-4 py-2.5 text-sm bg-[#f8fbfe] border border-slate-200 rounded-xl text-[#0f2942] outline-none transition-colors focus:border-[#1d75dd] focus:bg-white resize-none"
              />
            </div>

            <div className="pt-2">
              <SubmitButton>Sign Up</SubmitButton>
            </div>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="text-[#1d75dd] font-bold hover:underline">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
