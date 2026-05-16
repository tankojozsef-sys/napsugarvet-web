import { cookies } from "next/headers"

const COOKIE_NAME = "admin_session"
const SESSION_VALUE = "authenticated"

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  const session = cookieStore.get(COOKIE_NAME)
  return session?.value === SESSION_VALUE
}

export function getAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "changeme123",
  }
}

export { COOKIE_NAME, SESSION_VALUE }
