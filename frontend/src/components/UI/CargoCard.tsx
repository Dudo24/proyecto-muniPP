"use client"

import { Building2 } from "lucide-react"
import { motion } from "framer-motion"

interface CargoCardProps {
  id: number
  nombre: string
  abreviatura: string
  isSelected: boolean
  onClick: () => void
}

export const CargoCard = ({ nombre, abreviatura, isSelected, onClick }: CargoCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        p-4 rounded-lg cursor-pointer transition-all duration-300
        flex items-center gap-3 min-h-24
        ${
          isSelected
            ? "bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-600 shadow-lg"
            : "bg-white border border-gray-200 hover:border-red-400 hover:shadow-md"
        }
      `}
    >
      <div className="flex-shrink-0">
        <Building2 className={`w-8 h-8 ${isSelected ? "text-red-600" : "text-gray-400"}`} />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">{nombre}</h3>
        <p className={`text-xs ${isSelected ? "text-red-600 font-semibold" : "text-gray-500"}`}>{abreviatura}</p>
      </div>
    </motion.div>
  )
}
