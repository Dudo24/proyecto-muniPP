"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import MenuCargoView from "@/components/dashboard/menu-cargo-view"

export default function MenuCargoPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Obtener datos del usuario desde sessionStorage
    const userData = sessionStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
    } else {
      setUser(JSON.parse(userData))
    }
    setIsLoading(false)
  }, [router])

  const handleLogout = () => {
    sessionStorage.removeItem("user")
    router.push("/auth/login")
  }

  if (isLoading) return <div>Cargando...</div>

  return <MenuCargoView user={user} onLogout={handleLogout} />
}
