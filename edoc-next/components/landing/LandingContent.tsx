"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Bone,
  Brain,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  Menu,
  Search,
  Smile,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from "lucide-react"

export interface LandingDoctor {
  id: number
  docname: string
  doctel: string
  email: string
  specialtyName: string
  openSessions: number
}

export interface LandingSpecialty {
  id: number
  sname: string
}

interface LandingContentProps {
  doctors: LandingDoctor[]
  specialties: LandingSpecialty[]
  stats: {
    doctorCount: number
    specialtyCount: number
    scheduleCount: number
  }
  dashboardHref: string | null
}

const FEATURED_DEPARTMENTS = [
  {
    title: "Bone & Joint Care",
    matchSpecialty: "Orthopaedics",
    description: "Relief for pain, injury, or movement issues.",
    icon: Bone,
  },
  {
    title: "Heart Care",
    matchSpecialty: "Cardiology",
    description: "For heart health and blood pressure issues.",
    icon: Heart,
  },
  {
    title: "Brain & Nerve Care",
    matchSpecialty: "Neurology",
    description: "Treatment for headaches, memory, or nerve problems.",
    icon: Brain,
  },
  {
    title: "Dental Care",
    matchSpecialty: "Dental",
    description: "Complete care for teeth and oral health.",
    icon: Smile,
  },
]

export function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top-left emerald medical cross arm */}
        <path
          d="M14 4C14 2.89543 14.8954 2 16 2C17.1046 2 18 2.89543 18 4V11C18 12.1046 17.1046 13 16 13C14.8954 13 14 12.1046 14 11V4Z"
          fill="#22c55e"
        />
        <path
          d="M4 14C2.89543 14 2 14.8954 2 16C2 17.1046 2.89543 18 4 18H11C12.1046 18 13 17.1046 13 16C13 14.8954 12.1046 14 11 14H4Z"
          fill="#22c55e"
        />
        {/* Bottom-right medical blue cross arm */}
        <path
          d="M14 21C14 19.8954 14.8954 19 16 19C17.1046 19 18 19.8954 18 21V28C18 29.1046 17.1046 30 16 30C14.8954 30 14 29.1046 14 28V21Z"
          fill="#1d75dd"
        />
        <path
          d="M21 14C19.8954 14 19 14.8954 19 16C19 17.1046 19.8954 18 21 18H28C29.1046 18 30 17.1046 30 16C30 14.8954 29.1046 14 28 14H21Z"
          fill="#1d75dd"
        />
        <circle cx="16" cy="16" r="2.2" fill="#0f2942" fillOpacity="0.12" />
      </svg>
      <span className="text-xl font-bold tracking-tight text-[#1d75dd]">
        e<span className="text-[#0f2942]">Doc</span>
      </span>
    </div>
  )
}

export function LandingContent({
  doctors,
  specialties,
  stats,
  dashboardHref,
}: LandingContentProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All")
  const [showAllDepartments, setShowAllDepartments] = useState(false)

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesDept =
        selectedDepartment === "All" ||
        doc.specialtyName.toLowerCase().includes(selectedDepartment.toLowerCase())
      const q = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !q ||
        doc.docname.toLowerCase().includes(q) ||
        doc.specialtyName.toLowerCase().includes(q)
      return matchesDept && matchesSearch
    })
  }, [doctors, searchQuery, selectedDepartment])

  const handleSelectDepartment = (keyword: string) => {
    setSelectedDepartment(keyword)
    const el = document.getElementById("doctors")
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-[#f3f9fd] text-[#0f2942]">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#f3f9fd]/90 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" aria-label="eDoc Home" className="shrink-0">
            <BrandMark />
          </Link>

          {/* CENTERED PILL MENU (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 bg-white rounded-full px-2 py-1.5 shadow-[0_6px_24px_rgba(15,41,66,0.06)] border border-slate-100"
          >
            <a
              href="#top"
              className="px-4 py-1.5 rounded-full text-sm font-semibold bg-[#1d75dd] text-white shadow-xs"
            >
              Home
            </a>
            <Link
              href={dashboardHref || "/patient/appointments"}
              className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:text-[#1d75dd] hover:bg-slate-50 transition-colors"
            >
              Appointment
            </Link>
            <a
              href="#doctors"
              className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:text-[#1d75dd] hover:bg-slate-50 transition-colors"
            >
              Doctors
            </a>
            <a
              href="#departments"
              className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:text-[#1d75dd] hover:bg-slate-50 transition-colors"
            >
              Departments
            </a>
            <a
              href="#how-it-works"
              className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:text-[#1d75dd] hover:bg-slate-50 transition-colors"
            >
              How it Works
            </a>
          </nav>

          {/* RIGHT PILL CTA + MOBILE TOGGLE */}
          <div className="flex items-center gap-2.5">
            <Link
              href={dashboardHref || "/login"}
              className="hidden sm:inline-flex items-center gap-2.5 bg-[#1d75dd] hover:bg-[#1662bd] text-white text-sm font-semibold pl-5 pr-1.5 py-1.5 rounded-full shadow-sm transition-colors"
            >
              <span>{dashboardHref ? "Dashboard" : "Sign In"}</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#1d75dd] flex items-center justify-center">
                <ArrowRight size={15} />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-md">
            <a
              href="#top"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl bg-[#1d75dd] text-white text-sm font-semibold"
            >
              Home
            </a>
            <Link
              href={dashboardHref || "/patient/appointments"}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 text-sm font-medium"
            >
              Appointment
            </Link>
            <a
              href="#doctors"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 text-sm font-medium"
            >
              Doctors
            </a>
            <a
              href="#departments"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 text-sm font-medium"
            >
              Departments
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 text-sm font-medium"
            >
              How it Works
            </a>
            <div className="pt-2 flex gap-2">
              <Link
                href={dashboardHref || "/login"}
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl bg-[#1d75dd] text-white text-sm font-semibold"
              >
                {dashboardHref ? "Go to Dashboard" : "Sign In"}
              </Link>
              {!dashboardHref && (
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-xl bg-slate-100 text-[#0f2942] text-sm font-semibold"
                >
                  Sign Up
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        {/* HERO SECTION */}
        <section className="relative">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-gradient-to-r from-[#dff1e8] via-[#e4f3f3] to-[#d9ecfa] border border-white/80 shadow-[0_12px_40px_rgba(15,41,66,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-6 sm:px-10 lg:px-14 pt-10 pb-16 lg:py-0 lg:min-h-[430px]">
              {/* LEFT COPY & ACTIONS */}
              <div className="lg:col-span-7 py-2 lg:py-14 z-10">
                <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0f2942] tracking-tight leading-[1.12]">
                  Book a Doctor
                  <br />
                  Anytime Anywhere
                </h1>

                <p className="mt-4 text-sm sm:text-base text-[#475569] max-w-lg leading-relaxed">
                  Skip the waiting lines. Discover qualified doctors, pick your schedule,
                  and get the care you deserve — anytime, anywhere.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#doctors"
                    className="inline-flex items-center gap-2.5 bg-[#1d75dd] hover:bg-[#1662bd] text-white text-sm font-semibold pl-2 pr-5 py-2 rounded-full shadow-md shadow-blue-600/20 transition-all"
                  >
                    <span className="w-8 h-8 rounded-full bg-white text-[#1d75dd] flex items-center justify-center">
                      <Search size={16} />
                    </span>
                    <span>Find a Doctor</span>
                  </a>

                  <a
                    href="#how-it-works"
                    className="inline-flex items-center justify-center bg-white hover:bg-slate-50 text-[#0f2942] text-sm font-semibold px-6 py-3 rounded-full shadow-xs border border-white transition-all"
                  >
                    How it Works
                  </a>
                </div>
              </div>

              {/* RIGHT DOCTOR PORTRAIT & FLOATING TRUST BADGE */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-end self-end min-h-[290px] sm:min-h-[360px] lg:min-h-[430px]">
                {/* Floating Social Proof Card */}
                <div className="absolute left-0 sm:left-2 lg:-left-10 bottom-14 sm:bottom-20 z-20 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-[0_12px_32px_rgba(15,41,66,0.1)] border border-slate-100">
                  <div className="flex items-center -space-x-2">
                    <span className="w-8 h-8 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center text-[11px] font-bold text-emerald-700">
                      AL
                    </span>
                    <span className="w-8 h-8 rounded-full bg-sky-100 border-2 border-white flex items-center justify-center text-[11px] font-bold text-sky-700">
                      RK
                    </span>
                    <span className="w-8 h-8 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[11px] font-bold text-indigo-700">
                      MS
                    </span>
                    <span className="w-8 h-8 rounded-full bg-amber-100 border-2 border-white flex items-center justify-center text-[11px] font-bold text-amber-700">
                      PT
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#1d75dd] border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">
                      1K+
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] font-medium text-slate-600">
                    Trusted by patients every day.
                  </p>
                </div>

                {/* Transparent Doctor Cutout */}
                <img
                  src="/images/doctor-hero.png"
                  alt="Smiling specialist doctor ready for online consultation"
                  className="relative z-10 w-[260px] sm:w-[320px] lg:w-[370px] h-auto object-contain object-bottom select-none pointer-events-none drop-shadow-[0_12px_24px_rgba(15,41,66,0.08)]"
                />
              </div>
            </div>
          </div>

          {/* OVERLAPPING FLOATING STATS BAR */}
          <div className="relative z-20 -mt-10 sm:-mt-12 max-w-4xl mx-auto px-2 sm:px-4">
            <div className="bg-white rounded-2xl shadow-[0_16px_42px_rgba(15,41,66,0.08)] border border-slate-100 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
              <div className="py-5 px-4 text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0f2942]">24/7</div>
                <div className="text-xs font-medium text-slate-500 mt-1">Booking</div>
              </div>
              <div className="py-5 px-4 text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0f2942]">
                  {stats.doctorCount}
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">Doctors</div>
              </div>
              <div className="py-5 px-4 text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0f2942]">
                  {stats.specialtyCount}
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">Departments</div>
              </div>
              <div className="py-5 px-4 text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0f2942]">
                  {stats.scheduleCount}
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">Open Sessions</div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR DEPARTMENTS SECTION */}
        <section id="departments" className="mt-16 sm:mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f2942] tracking-tight">
                Our Departments
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Whatever your concern, our expert doctors are ready to help.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllDepartments((prev) => !prev)}
              className="self-start sm:self-auto inline-flex items-center gap-2 bg-[#1d75dd] hover:bg-[#1662bd] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-xs transition-colors cursor-pointer"
            >
              {showAllDepartments ? "Show featured" : "See all departments"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_DEPARTMENTS.map((dept) => {
              const IconComponent = dept.icon
              const isSelected =
                selectedDepartment.toLowerCase() === dept.matchSpecialty.toLowerCase()

              return (
                <button
                  key={dept.title}
                  type="button"
                  onClick={() => handleSelectDepartment(dept.matchSpecialty)}
                  className={`text-left bg-white rounded-2xl p-6 border transition-all cursor-pointer group hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(15,41,66,0.07)] ${
                    isSelected
                      ? "border-[#1d75dd] ring-2 ring-[#1d75dd]/15"
                      : "border-slate-100 shadow-[0_8px_24px_rgba(15,41,66,0.04)]"
                  }`}
                >
                  <div className="w-11 h-11 rounded-full bg-[#eef5ff] text-[#1d75dd] flex items-center justify-center mb-4 group-hover:bg-[#1d75dd] group-hover:text-white transition-colors">
                    <IconComponent size={20} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-base font-bold text-[#0f2942]">{dept.title}</h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {dept.description}
                  </p>
                </button>
              )
            })}
          </div>

          {showAllDepartments && specialties.length > 0 && (
            <div className="mt-6 bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  All Medical Specialties ({specialties.length})
                </span>
                {selectedDepartment !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedDepartment("All")}
                    className="text-xs font-semibold text-[#1d75dd] hover:underline cursor-pointer"
                  >
                    Clear filter
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {specialties.map((spec) => {
                  const active =
                    selectedDepartment.toLowerCase() === spec.sname.toLowerCase()
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => handleSelectDepartment(spec.sname)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#1d75dd] text-white"
                          : "bg-[#f3f9fd] text-slate-700 hover:bg-[#e1effc] hover:text-[#1d75dd]"
                      }`}
                    >
                      {spec.sname}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </section>

        {/* AVAILABLE DOCTORS SECTION */}
        <section id="doctors" className="mt-16 sm:mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f2942] tracking-tight">
                Available Doctors
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Pick a specialist below to check open consultation slots and book instantly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search doctor or specialty..."
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-full text-[#0f2942] placeholder:text-slate-400 outline-none focus:border-[#1d75dd]"
                />
              </div>

              {selectedDepartment !== "All" && (
                <button
                  type="button"
                  onClick={() => setSelectedDepartment("All")}
                  className="px-3.5 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:text-[#1d75dd] cursor-pointer"
                >
                  Filter: {selectedDepartment} ✕
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_24px_rgba(15,41,66,0.04)] hover:shadow-[0_14px_32px_rgba(15,41,66,0.08)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3.5 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#eef5ff] text-[#1d75dd] flex items-center justify-center shrink-0">
                      <Stethoscope size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-base text-[#0f2942] truncate">
                        Dr. {doc.docname}
                      </h3>
                      <span className="inline-block px-2.5 py-0.5 mt-1 rounded-full text-xs font-semibold bg-[#eef5ff] text-[#1d75dd]">
                        {doc.specialtyName}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 pt-3 border-t border-slate-100 mb-5">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock size={14} className="text-[#1d75dd] shrink-0" />
                      <span className="font-medium text-[#0f2942]">
                        {doc.openSessions > 0
                          ? `${doc.openSessions} open session${doc.openSessions > 1 ? "s" : ""}`
                          : "Check upcoming schedule"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 truncate">
                      <Sparkles size={14} className="text-emerald-600 shrink-0" />
                      <span className="truncate">{doc.email}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/patient/schedule/${doc.id}`}
                  className="w-full py-2.5 px-4 bg-[#1d75dd] hover:bg-[#1662bd] text-white text-xs font-semibold rounded-full text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>Book Appointment</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}

            {filteredDoctors.length === 0 && (
              <div className="col-span-full bg-white rounded-2xl p-10 text-center border border-slate-100 text-slate-500 text-sm">
                No doctors matched your filter.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedDepartment("All")
                  }}
                  className="text-[#1d75dd] font-semibold hover:underline cursor-pointer"
                >
                  Show all doctors
                </button>
              </div>
            )}
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="mt-16 sm:mt-20">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f2942] tracking-tight">
              How it Works
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Three simple steps to reserve your doctor consultation without waiting in line.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_24px_rgba(15,41,66,0.04)]">
              <div className="w-11 h-11 rounded-full bg-[#eef5ff] text-[#1d75dd] flex items-center justify-center mb-4">
                <Users size={20} />
              </div>
              <h3 className="text-base font-bold text-[#0f2942]">1. Pick Your Specialist</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Browse departments or search doctors by name and medical specialty.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_24px_rgba(15,41,66,0.04)]">
              <div className="w-11 h-11 rounded-full bg-[#eef5ff] text-[#1d75dd] flex items-center justify-center mb-4">
                <Calendar size={20} />
              </div>
              <h3 className="text-base font-bold text-[#0f2942]">2. Choose an Open Session</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                View real-time available dates, time slots, and remaining patient capacity.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_24px_rgba(15,41,66,0.04)]">
              <div className="w-11 h-11 rounded-full bg-[#eef5ff] text-[#1d75dd] flex items-center justify-center mb-4">
                <CheckCircle2 size={20} />
              </div>
              <h3 className="text-base font-bold text-[#0f2942]">3. Instant Confirmation</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Receive your appointment queue number immediately in your Patient Portal.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* CLEAN FOOTER */}
      <footer className="bg-white border-t border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandMark />
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-500">
            <Link href="/login?role=patient" className="hover:text-[#1d75dd] transition-colors">
              Patient Login
            </Link>
            <Link href="/login?role=doctor" className="hover:text-[#1d75dd] transition-colors">
              Doctor Login
            </Link>
            <Link href="/login?role=admin" className="hover:text-[#1d75dd] transition-colors">
              Admin Login
            </Link>
            <Link href="/signup" className="hover:text-[#1d75dd] transition-colors">
              Patient Sign Up
            </Link>
          </div>
          <p className="text-xs text-slate-400">
            eDoc Doctor Appointment System
          </p>
        </div>
      </footer>
    </div>
  )
}
