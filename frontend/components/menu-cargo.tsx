"use client"

import { useState, useMemo } from "react"
import { LogOut, Search, ChevronRight, Shield, Crown, User } from "lucide-react"
import type { MenuCargoProps, Cargo } from "@/types"
import Logo from "@/components/common/logo"
import CargoSelector from "@/components/dashboard/cargo-selector"

export default function MenuCargo({ user, onLogout }: MenuCargoProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCargo, setSelectedCargo] = useState<Cargo | null>(null)
  const [expandedCategory, setExpandedCategory] = useState(null)

  // Datos de cargos - en producción vendrá de la API
  const cargos: Cargo[] = [
    // Internos
    { id: 1, code: "S.T.S.V", name: "Subgerente de Transporte y Seguridad Vial", category: "Internos", icon: Shield },
    { id: 2, code: "G.D.U", name: "Gerente de Desarrollo Urbano", category: "Internos", icon: Crown },
    { id: 3, code: "O.G.T.H", name: "Jefe de Oficina de Gestión del Talento Humano", category: "Internos", icon: User },
    { id: 4, code: "G.S.C", name: "Gerente de Seguridad Ciudadana", category: "Internos", icon: Shield },
    {
      id: 5,
      code: "O.G.A.F",
      name: "Jefe de Oficina General de Administración y Finanzas",
      category: "Internos",
      icon: Crown,
    },
    { id: 6, code: "O.F", name: "Jefe de Oficina de Finanzas", category: "Internos", icon: Crown },
    {
      id: 7,
      code: "S.G.R.F.T",
      name: "Subgerente de Registro y Fiscalización Tributaria",
      category: "Internos",
      icon: Shield,
    },
    {
      id: 8,
      code: "O.G.P.P.I",
      name: "Jefe de Oficina General de Planeamiento, Presupuesto e Inversiones",
      category: "Internos",
      icon: Crown,
    },
    { id: 9, code: "S.G.S.C", name: "Subgerente de Saneamiento y Catastro", category: "Internos", icon: Shield },
    { id: 10, code: "O.A.C", name: "Jefe de Oficina de Atención al Ciudadano", category: "Internos", icon: User },

    // Externos
    { id: 11, code: "G.I.P", name: "Gerente de Inversiones Públicas", category: "Externos", icon: Crown },
    {
      id: 12,
      code: "O.G.A.J",
      name: "Jefe de Oficina General de Asesoría Jurídica",
      category: "Externos",
      icon: Shield,
    },
    { id: 13, code: "G.A.F", name: "Gerente de Administración y Finanzas", category: "Externos", icon: Crown },
    { id: 14, code: "G.P.V", name: "Gerente Participación Vecinal", category: "Externos", icon: User },
    { id: 15, code: "O.I", name: "Jefe de Oficina de Logística", category: "Externos", icon: Shield },
    { id: 16, code: "O.G.C", name: "Jefe de Oficina General de Comunicaciones", category: "Externos", icon: User },
    { id: 17, code: "G.G.R.D", name: "Gerente de Gestión del Riesgo de Desastres", category: "Externos", icon: Crown },
    { id: 18, code: "G.O.U", name: "Gerente de Ordenamiento Urbano", category: "Externos", icon: Shield },
    {
      id: 19,
      code: "S.E.C.J.D",
      name: "Subgerente de Educación, Cultura, Juventud y Deporte",
      category: "Externos",
      icon: User,
    },
    { id: 20, code: "G.P", name: "Gerente de Prevención", category: "Externos", icon: Crown },
  ]

  // Agrupar y filtrar cargos
  const groupedCargos = useMemo(() => {
    const filtered = cargos.filter(
      (cargo) =>
        cargo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cargo.code.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    return filtered.reduce<Record<string, Cargo[]>>((acc, cargo) => {
      const category = cargo.category
      if (!acc[category]) acc[category] = []
      acc[category].push(cargo)
      return acc
    }, {})
  }, [searchTerm])

  if (selectedCargo) {
    return <CargoSelector cargo={selectedCargo} onBack={() => setSelectedCargo(null)} user={user} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo variant="compact" width={40} height={40} />
              <div>
                <h1 className="text-xl font-bold text-slate-900">Selecciona tu Cargo</h1>
                <p className="text-sm text-slate-600">Bienvenido, {user?.username}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:text-red-600 transition-colors font-medium"
            >
              <LogOut className="w-5 h-5" />
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar cargo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-white border-2 border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-600 transition-all duration-200 shadow-sm"
            />
          </div>
        </div>

        <div className="space-y-6">
          {Object.entries(groupedCargos).length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-500 text-lg">No se encontraron cargos</p>
            </div>
          ) : (
            Object.entries(groupedCargos).map(([category, categoryItems]) => (
              <div key={category}>
                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-red-600 rounded-full"></span>
                  {category}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryItems.map((cargo) => (
                    <button
                      key={cargo.id}
                      onClick={() => setSelectedCargo(cargo)}
                      className="group bg-white p-6 rounded-xl border-2 border-slate-200 hover:border-red-600 hover:shadow-lg transition-all duration-300 text-left overflow-hidden"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center group-hover:bg-red-100 transition-colors">
                          {cargo.icon && <cargo.icon className="w-6 h-6 text-red-600" />}
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-red-600 mb-1">{cargo.code}</p>
                        <p className="text-slate-900 font-semibold line-clamp-2 group-hover:text-red-600 transition-colors">
                          {cargo.name}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}


