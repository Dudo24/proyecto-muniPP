import type React from "react"

// User types
export interface User {
  username: string
  password?: string
  role: "admin-secretaria" | "admin" | "user"
  department?: string
}

// Cargo types
export interface Cargo {
  id: number
  code: string
  name: string
  category: "Internos" | "Externos"
  icon?: React.ElementType
}

// Component props types
export interface LoginFormProps {
  onLogin: (userData: User) => void
  isLoading: boolean
}

export interface MenuCargoProps {
  user: User | null
  onLogout: () => void
}

export interface MenuCargoViewProps {
  user: User | null
  onLogout: () => void
}

export interface CargoSelectorProps {
  cargo: Cargo
  onBack: () => void
  user: User | null
}

export interface CargoCardProps {
  cargo: Cargo
  onSelect: () => void
}

export interface LogoProps {
  variant?: "full" | "login" | "compact"
  width?: number
  height?: number
}
