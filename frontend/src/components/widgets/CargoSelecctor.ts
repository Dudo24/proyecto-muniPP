"use client"

import { useState, useMemo } from "react"
import { Search, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import { CargoCard } from "../UI/CargoCard"
import { CARGOS_DATA } from "../../utils/cargos"

interface CargoSelectorProps {
  onSelect?: (cargoId: number) => void
}

export const CargoSelector = ({ onSelect }: CargoSelectorProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedCargo, setSelectedCargo] = useState<number | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [searchTerm, setSearchTerm] = useState("")

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const filteredCargos = useMemo(() => {
    return CARGOS_DATA.filter(
      (cargo) =>
        cargo.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cargo.abreviatura.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [searchTerm])

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleSelectCargo = (cargoId: number) => {
    setSelectedCargo(cargoId)
    onSelect?.(cargoId)
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Selecciona tu Cargo</h1>
        <p className="text-gray-600">Elige el cargo que deseas ejercer en el sistema</p>
      </div>

      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Busca por nombre o abreviatura..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
      >
        {filteredCargos.map((cargo, index) => (
          <motion.div key={cargo.id} variants={item}>
            <CargoCard {...cargo} isSelected={selectedCargo === cargo.id} onClick={() => handleSelectCargo(cargo.id)} />
          </motion.div>
        ))}
      </motion.div>

      <div className="flex gap-4 justify-center">
        <button className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Volver
        </button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={selectedCargo === null}
          className="px-8 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          Continuar <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  )
}
