"use client"

import { useState } from "react"

export const useCargoSelection = () => {
  const [selectedCargo, setSelectedCargo] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  return {
    selectedCargo,
    setSelectedCargo,
    searchTerm,
    setSearchTerm,
  }
}
