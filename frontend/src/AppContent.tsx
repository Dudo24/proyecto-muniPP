"use client";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import { CargoSelectionPage } from "./pages/cargoSeleccion";
import { CargoSeleccionUserPage } from "./pages/cargoSeleccionUser";
import MenuPrincipal from "./pages/menuPrincipal"; // Importa el nuevo componente

export default function AppContent() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MenuPrincipal />} /> {/* Cambia la ruta principal */}
        <Route path="/login" element={<Login />} />
        <Route path="/cargoSeleccion" element={<CargoSelectionPage />} />
        <Route path="/cargoSeleccionUser" element={<CargoSeleccionUserPage />} />
        <Route path="/menu" element={<MenuPrincipal />} /> {/* Añade la nueva ruta */}
      </Routes>
    </BrowserRouter>
  );
}