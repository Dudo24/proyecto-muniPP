"use client"

import type React from "react"
import { Eye, EyeOff, User, Lock, Shield } from "lucide-react"
import { useLogin } from "../hooks/useLogin"
import { useThemeByTime } from "../hooks/useThemeByTime"
import { useNavigate } from "react-router-dom" // Importar useNavigate
import "../styles/animations.css"
import backgroundImage from "../img/FondoMuniMira.jpg"
import loginLogo from "../img/loginLogo.webp"

interface FloatingIconProps {
  Icon: typeof Lock
  delay: string
  color: string
  left: string
  top: string
}

const FloatingIcons: React.FC = () => {
  const icons: FloatingIconProps[] = [
    { Icon: Shield, delay: "0s", color: "text-red-700/15", left: "10%", top: "15%" },
    { Icon: Lock, delay: "2s", color: "text-red-600/15", left: "85%", top: "25%" },
    { Icon: User, delay: "4s", color: "text-red-700/15", left: "20%", top: "75%" },
    { Icon: Shield, delay: "6s", color: "text-red-600/15", left: "80%", top: "70%" },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map(({ Icon, delay, color, left, top }, i) => (
        <div
          key={i}
          className={`absolute ${color} animate-float-slow`}
          style={{
            left,
            top,
            animationDelay: delay,
          }}
        >
          <Icon size={40} />
        </div>
      ))}
    </div>
  )
}

const DoorTransition: React.FC<{ theme: "day" | "afternoon" | "night" }> = ({ theme }) => {
  const themeBackground =
    theme === "day"
      ? "linear-gradient(180deg, rgba(30,15,15,0.95) 0%, rgba(20,10,10,0.95) 100%)"
      : theme === "afternoon"
        ? "linear-gradient(180deg, rgba(45,20,15,0.95) 0%, rgba(30,12,8,0.95) 100%)"
        : "linear-gradient(180deg, rgba(15,8,8,0.95) 0%, rgba(25,10,10,0.95) 100%)"

  const lightGradient =
    theme === "day"
      ? "linear-gradient(180deg, rgba(220,20,60,0.95), rgba(178,34,34,0.9))"
      : theme === "afternoon"
        ? "linear-gradient(180deg, rgba(255,69,0,0.95), rgba(220,20,60,0.9))"
        : "linear-gradient(180deg, rgba(200,50,50,0.95), rgba(139,0,0,0.9))"

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black">
      <div
        className="absolute inset-0"
        style={{ background: themeBackground, filter: "blur(14px)", opacity: 0.9, transform: "scale(1.02)" }}
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          style={{
            width: 260,
            height: 420,
            background: lightGradient,
            filter: "blur(100px)",
            opacity: 0.65,
            borderRadius: 999,
          }}
          className="animate-light-reveal"
        />
      </div>

      <div className="absolute inset-0" style={{ perspective: "2000px" }}>
        <div
          className="absolute left-0 top-0 w-1/2 h-full origin-left animate-door-open-left"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-950 via-red-900 to-red-950 shadow-[inset_-60px_0_120px_rgba(220,20,60,0.12)]" />
        </div>

        <div
          className="absolute right-0 top-0 w-1/2 h-full origin-right animate-door-open-right"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 bg-gradient-to-l from-red-950 via-red-900 to-red-950 shadow-[inset_60px_0_120px_rgba(220,20,60,0.08)]" />
        </div>
      </div>
    </div>
  )
}

const Login = () => {
  const {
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
  } = useLogin()
  const { theme } = useThemeByTime() // Solo desestructurar 'theme'
  const navigate = useNavigate() // Inicializar useNavigate

  // Definir getThemeClasses aquí
  const getThemeClasses = () => {
    switch (theme) {
      case "day":
        return "from-blue-400 to-blue-600"
      case "afternoon":
        return "from-orange-400 to-orange-600"
      case "night":
        return "from-gray-800 to-gray-900"
      default:
        return "from-gray-800 to-gray-900"
    }
  }

  const onLogin = async () => {
    const result = await handleLogin()
    if (result.success) {
      navigate("/cargoSeleccion") // Redirigir siempre a la página de usuario
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      onLogin()
    }
  }

  return (
    <>
      <div className={`relative min-h-screen overflow-hidden ${getThemeClasses()}`}>
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: `brightness(50%)` }}
          />
          {/* <div className="absolute inset-0 bg-red-950/80" /> */}
          {/* <div className="absolute inset-0 bg-gradient-to-br from-black to-black" /> */}
          {/* <div className="absolute inset-0 bg-red-950/20" /> */}
          {/* <div className="absolute inset-0 opacity-15 animate-grid-move">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(rgba(220,20,60,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(220,20,60,0.2) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            />
          </div> */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-red-600/8 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-red-500/8 rounded-full blur-[120px]" />
          </div>

          <FloatingIcons />

          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full animate-particle-rise"
                style={{
                  left: `${Math.random() * 100}%`,
                  width: `${1 + Math.random() * 2}px`,
                  height: `${1 + Math.random() * 2}px`,
                  background: i % 2 === 0 ? "rgba(220,20,60,0.4)" : "rgba(200,20,40,0.3)",
                  boxShadow: `0 0 ${3 + Math.random() * 5}px currentColor`,
                  animationDelay: `${Math.random() * 25}s`,
                  animationDuration: `${20 + Math.random() * 15}s`,
                }}
              />
            ))}
          </div>
        </div>

        {!showDoorTransition && (
          <div className="relative z-10 flex items-center justify-center min-h-screen p-5">
            <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-xl rounded-2xl p-10 shadow-[0_20px_60px_rgba(220,20,60,0.15)] border border-red-200/30 overflow-hidden animate-slideIn">
              <div className="absolute inset-0 bg-gradient-to-br from-red-50/40 via-transparent to-red-50/20" />
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-red-500/5 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-red-400/5 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="flex justify-center mb-4">
                  <div className="w-24 h-24 bg-red-600 rounded-lg flex items-center justify-center">
                    <img src={loginLogo} alt="Login Logo" className="w-16 h-16" />
                  </div>
                </div>
                <h1 className="text-3xl font-bold text-center text-gray-900 mb-1">Municipalidad de Puente Piedra</h1>
                <p className="text-center text-gray-600 text-sm mb-8">
                  Autenticación de Usuarios - Oficina de Tecnologías de Información
                </p>

                <div className="space-y-5" onKeyDown={handleKeyPress}>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                      Usuario
                    </label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-hover:text-red-600 transition-colors" />
                      <input
                        type="text"
                        placeholder="Ingrese su usuario"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={isLoading}
                        className="w-full px-5 py-3 pl-12 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30 focus:bg-white outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                      Contraseña
                    </label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-hover:text-red-600 transition-colors" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Ingrese su contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                        className="w-full px-5 py-3 pl-12 pr-12 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30 focus:bg-white outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 transition-colors disabled:cursor-not-allowed"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {error && <p className="text-red-600 text-sm text-center font-medium animate-pulse">{error}</p>}

                  <button
                    onClick={onLogin}
                    disabled={isLoading}
                    className="relative w-full py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-lg text-white font-bold text-base tracking-wide uppercase overflow-hidden group disabled:cursor-not-allowed disabled:opacity-90 mt-6 transition-all shadow-lg hover:shadow-red-600/30"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative z-10">
                      {!isLoading ? (
                        "Ingresar"
                      ) : (
                        <span className="flex items-center justify-center gap-3">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Autenticando...
                        </span>
                      )}
                    </span>
                  </button>
                </div>
              </div>

              <p className="text-center text-xs text-gray-500 mt-8">
                © Municipalidad de Puente Piedra - Intranet Desarrollo por la Oficina de Tecnologías de Información
              </p>
            </div>
          </div>
        )}

        {showDoorTransition && <DoorTransition theme={theme} />}
      </div>
    </>
  )
}

export default Login

