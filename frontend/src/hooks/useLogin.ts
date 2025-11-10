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
      return { success: false, accountType: null }
    }

    setError("")
    setIsLoading(true)
    setShowDoorTransition(true)

    try {
      // Aquí irá tu lógica de autenticación
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simular un tipo de cuenta para la redirección
      const accountType = username === "admin" ? "admin" : "user" // Ejemplo: 'admin' o 'user'

      setIsLoading(false)
      setShowDoorTransition(false)
      return { success: true, accountType }
    } catch (err) {
      setError("Credenciales inválidas")
      setIsLoading(false)
      setShowDoorTransition(false)
      return { success: false, accountType: null }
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

