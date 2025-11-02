"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { User } from "@/types"
import LoginForm from "@/components/auth/login-form"

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (userData: User) => {
    setIsLoading(true)
    // Simular delay de API
    setTimeout(() => {
      // Guardar datos en sessionStorage para acceder en otra página
      sessionStorage.setItem("user", JSON.stringify(userData))
      router.push("/dashboard/menu-cargo")
      setIsLoading(false)
    }, 800)
  }

  return <LoginForm onLogin={handleLogin} isLoading={isLoading} />
}
