import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { startOfToday } from "@/lib/dates"
import {
  LandingContent,
  type LandingDoctor,
  type LandingSpecialty,
} from "@/components/landing/LandingContent"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const session = await auth()
  const role = session?.user?.role

  const dashboardHref =
    role === "admin"
      ? "/admin"
      : role === "doctor"
        ? "/doctor"
        : role === "patient"
          ? "/patient"
          : null

  let doctors: LandingDoctor[] = []
  let specialties: LandingSpecialty[] = []
  let doctorCount = 0
  let specialtyCount = 0
  let scheduleCount = 0

  try {
    const today = startOfToday()
    const [dbDoctors, dbSpecialties, totalSpecialties, openScheduleCount] =
      await Promise.all([
        prisma.doctor.findMany({
          include: {
            specialty: { select: { sname: true } },
            user: { select: { email: true } },
            _count: {
              select: {
                schedules: { where: { scheduledate: { gte: today } } },
              },
            },
          },
          orderBy: { docname: "asc" },
        }),
        prisma.specialty.findMany({
          select: { id: true, sname: true },
          orderBy: { sname: "asc" },
        }),
        prisma.specialty.count(),
        prisma.schedule.count({
          where: { scheduledate: { gte: today } },
        }),
      ])

    doctors = dbDoctors.map((d) => ({
      id: d.id,
      docname: d.docname,
      doctel: d.doctel,
      email: d.user.email,
      specialtyName: d.specialty?.sname || "General Practice",
      openSessions: d._count.schedules,
    }))
    specialties = dbSpecialties
    doctorCount = dbDoctors.length
    specialtyCount = totalSpecialties
    scheduleCount = openScheduleCount
  } catch (err) {
    console.error("Landing page data load fallback:", err)
  }

  return (
    <LandingContent
      doctors={doctors}
      specialties={specialties}
      stats={{
        doctorCount,
        specialtyCount,
        scheduleCount,
      }}
      dashboardHref={dashboardHref}
    />
  )
}
