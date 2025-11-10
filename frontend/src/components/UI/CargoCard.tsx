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
        p-5 rounded-lg cursor-pointer transition-all duration-300 h-full
        flex flex-col justify-center gap-2
        ${
          isSelected
            ? "bg-white border-2 border-red-500 shadow-md"
            : "bg-white border border-gray-300 hover:border-red-400 hover:shadow-sm"
        }
      `}
    >
      <div className="flex items-flex-start gap-3">
        <div className="flex-shrink-0 bg-red-100 rounded-full p-3">
          <Building2 className="w-5 h-5 text-red-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-gray-900 leading-tight">{abreviatura}</p>
          <p className="text-xs text-gray-600 font-medium">Cargo</p>
        </div>
      </div>
      <p className="text-xs text-gray-700 line-clamp-2 leading-tight">{nombre}</p>
    </motion.div>
  )
}


