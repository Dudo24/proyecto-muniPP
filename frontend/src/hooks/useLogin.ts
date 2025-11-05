"use client"

import type React from "react"

import { useState } from "react"

export const useLogin = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showDoorTransition, setShowDoorTransition] = useState(false)

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError("Por favor complete todos los campos")
      return
    }

    setError("")
    setIsLoading(true)
    setShowDoorTransition(true)

    try {
      // Aquí irá tu lógica de autenticación
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simular redirección al dashboard
      console.log("Login exitoso para usuario:", username)
    } catch (err) {
      setError("Error al autenticar. Intente nuevamente.")
      setShowDoorTransition(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleLogin()
    }
  }

  return {
    username,
    setUsername,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    error,
    isLoading,
    showDoorTransition,
    handleLogin,
    handleKeyPress,
  }
}

