"use client"

import { CargoSelector } from "../components/widgets/CargoSelector"
import { useNavigate } from "react-router-dom"

export const CargoSelectionPage = () => {
  const navigate = useNavigate()
  const handleCargoSelect = (cargoId: number) => {
    console.log("Cargo seleccionado:", cargoId)
    navigate("/menu", { state: { cargoId } })
  }

  return (
    <div className="flex flex-col h-screen bg-white">
      <CargoSelector onSelect={handleCargoSelect} />
    </div>
  )
}
