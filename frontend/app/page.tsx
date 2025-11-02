"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Redirigir a login por defecto
    router.push("/auth/login")
  }, [router])

  return null
}
