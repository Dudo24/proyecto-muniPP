"use client"

import { useState, useMemo } from "react"
import { Search, LogOut, User } from "lucide-react"
import { motion } from "framer-motion"
import { CargoCard } from "../UI/CargoCard"
import { CARGOS_DATA } from "../../utils/cargos"
import { useNavigate } from "react-router-dom"

interface CargoSelectorProps {
  onSelect?: (cargoId: number) => void
}

export const CargoSelector = ({ onSelect }: CargoSelectorProps) => {
  const navigate = useNavigate()
  const [selectedCargo, setSelectedCargo] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCargos = useMemo(() => {
    return CARGOS_DATA.filter(
      (cargo) =>
        cargo.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cargo.abreviatura.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [searchTerm])

  const handleSelectCargo = (cargoId: number) => {
    setSelectedCargo(cargoId)
    onSelect?.(cargoId)
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <>
      <div className="bg-red-600 text-white px-4 sm:px-6 md:px-8 py-3 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 shadow-lg">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-white rounded-full p-1.5 sm:p-2 flex-shrink-0">
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
          </div>
          <div>
            <p className="text-xs opacity-90">Usuario:</p>
            <p className="font-semibold text-sm sm:text-base">eduardo</p>
          </div>
        </div>

        <h1 className="text-lg sm:text-xl font-bold text-center flex-1 sm:flex-none">Seleccione Cargo</h1>

        <button
          className="flex items-center gap-2 bg-white text-red-600 px-3 sm:px-4 py-2 rounded-lg font-semibold text-sm sm:text-base hover:bg-gray-100 transition-colors flex-shrink-0"
          onClick={() => navigate("/login")}
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Salir</span>
          <span className="sm:hidden">Salir</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="w-full px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <div className="max-w-7xl mx-auto">
            {/* Buscador */}
            <div className="mb-4 sm:mb-6">
              <div className="relative">
                <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type="text"
                  placeholder="Buscar cargo o sistema..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8"
            >
              {filteredCargos.map((cargo) => (
                <motion.div key={cargo.id} variants={item}>
                  <CargoCard
                    {...cargo}
                    isSelected={selectedCargo === cargo.id}
                    onClick={() => handleSelectCargo(cargo.id)}
                  />
                </motion.div>
              ))}
            </motion.div>

            <div className="flex justify-center pb-4 sm:pb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={selectedCargo === null}
                className="px-8 sm:px-12 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-400 text-white rounded-lg disabled:opacity-60 disabled:cursor-not-allowed hover:bg-gray-500 transition-colors font-semibold"
              >
                Continuar
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}


