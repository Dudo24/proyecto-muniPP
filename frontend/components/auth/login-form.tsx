"use client"

import type React from "react"

import { useState } from "react"
import { Eye, EyeOff, LogIn } from "lucide-react"
import type { LoginFormProps } from "@/types"
import Logo from "@/components/common/logo"

export default function LoginForm({ onLogin, isLoading }: LoginFormProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    if (!username || !password) {
      setError("Por favor ingresa usuario y contraseña")
      return
    }

    onLogin({
      username,
      password,
      role: "admin-secretaria",
      department: "Administración",
    })
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-8"
      style={{
        backgroundImage: "url('/images/login-bg.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -right-40 w-80 h-80 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -left-40 w-80 h-80 bg-red-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md z-10">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/20">
          <div className="bg-gradient-to-r from-red-600 to-red-700 p-8 text-center">
            <div className="flex justify-center mb-4">
              <Logo variant="login" width={100} height={100} />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">Municipalidad de Puente Piedra</h1>
            <p className="text-white/80 text-sm">Sistema de Gestión Administrativa</p>
          </div>

          <div className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">Iniciar Sesión</h2>
            <p className="text-slate-500 text-center text-sm mb-8">Ingresa tus credenciales para acceder</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="username" className="block text-sm font-semibold text-slate-700">
                  Usuario
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ingresa tu usuario"
                  disabled={isLoading}
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border-2 border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-600 focus:bg-white transition-all duration-200 disabled:opacity-50"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                  Contraseña
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingresa tu contraseña"
                    disabled={isLoading}
                    className="w-full px-4 py-3 pr-12 rounded-lg bg-slate-50 border-2 border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-600 focus:bg-white transition-all duration-200 disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition-colors disabled:opacity-50"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
              )}

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-red-600" />
                  <span className="text-slate-600">Recuerda mi usuario</span>
                </label>
                <a href="#" className="text-red-600 hover:text-red-700 font-medium">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <LogIn className="w-5 h-5" />
                {isLoading ? "Ingresando..." : "Ingresar"}
              </button>
            </form>

            <p className="text-center text-slate-500 text-xs mt-6">
              Sistema seguro de la Municipalidad Distrital de Puente Piedra
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
