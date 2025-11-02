"use client"

import { ChevronRight } from "lucide-react"
import type { CargoCardProps } from "@/types"

export default function CargoCard({ cargo, onSelect }: CargoCardProps) {
  const IconComponent = cargo.icon

  return (
    <button
      onClick={onSelect}
      className="group bg-white p-6 rounded-xl border-2 border-slate-200 hover:border-red-600 hover:shadow-lg transition-all duration-300 text-left overflow-hidden"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center group-hover:bg-red-600/20 transition-colors">
          {IconComponent && <IconComponent className="w-6 h-6 text-red-600" />}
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
  )
}