"use client"

import { ArrowLeft, CheckCircle } from "lucide-react"
import type { CargoSelectorProps } from "@/types"
import Logo from "@/components/common/logo"

export default function CargoSelector({ cargo, onBack, user }: CargoSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Atrás
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <div className="bg-gradient-to-r from-red-600 to-red-700 p-8 text-center">
            <Logo variant="login" width={80} height={80} />
            <h1 className="text-2xl font-bold text-white mt-4">Confirmar Cargo</h1>
          </div>

          <div className="p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Cargo Seleccionado</h2>
            </div>

            <div className="bg-slate-50 p-6 rounded-lg mb-6 border border-slate-200">
              <p className="text-sm text-slate-600 mb-2">Usuario</p>
              <p className="text-lg font-bold text-slate-900 mb-4">{user?.username}</p>

              <p className="text-sm text-slate-600 mb-2">Cargo</p>
              <p className="text-lg font-bold text-slate-900 mb-2">{cargo.name}</p>
              <p className="text-sm text-red-600 font-semibold">{cargo.code}</p>
            </div>

            <button
              onClick={() => console.log("Ir al dashboard")}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Ir al Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
