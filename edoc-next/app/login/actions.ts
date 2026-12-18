"use server"

import { signIn } from "@/auth"
import { prisma } from "@/lib/db"

export async function loginAction(formData: FormData) {
  const rawEmail = formData.get("email")
  const rawPassword = formData.get("password")
  if (!rawEmail || !rawPassword) {
    return { error: "Please provide both email and password." }
  }

  const email = String(rawEmail).trim().toLowerCase()
  formData.set("email", email)

  let user: { role: "admin" | "doctor" | "patient" } | null = null
  try {
    user = await prisma.user.findUnique({
      where: { email },
      select: { role: true }
    })
  } catch (dbError: any) {
    console.error("Login DB connection error:", dbError)
    return {
      error:
        "Cannot connect to the database. Please resume your Supabase project if it is paused and try again."
    }
  }

  if (!user) {
    return { error: "Invalid credentials. Please verify your email and password." }
  }

  const targetUrl =
    user.role === "admin"
      ? "/admin"
      : user.role === "doctor"
        ? "/doctor"
        : "/patient"

  formData.set("redirectTo", targetUrl)

  try {
    await signIn("credentials", formData)
  } catch (error: any) {
    if (
      error.name === "RedirectError" ||
      error.digest?.startsWith("NEXT_REDIRECT") ||
      error.message === "NEXT_REDIRECT" ||
      error.message?.includes("NEXT_REDIRECT")
    ) {
      throw error
    }
    console.error("LoginAction signIn error:", error)
    return { error: "Invalid credentials. Please verify your email and password." }
  }
}
