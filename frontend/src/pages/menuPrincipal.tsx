import React from 'react';
import {
  FiSearch,
  FiUser,
  FiHome,
  FiUsers,
  FiFileText,
  FiBriefcase,
  FiMessageSquare,
  FiHeart,
  FiCheckSquare,
  FiFilePlus,
  FiDatabase,
  FiTruck,
  FiAlertCircle,
  FiArchive,
  FiCalendar,
  FiShield,
  FiExternalLink,
  FiInbox,
  FiBell,
  FiAlertTriangle,
  FiFile,
  FiDollarSign,
  FiInfo
} from 'react-icons/fi';

const MenuPrincipal: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Panel de Control</h1>
          <p className="text-gray-500">Acceda a todos los módulos y sistemas del municipio</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar módulo..."
              className="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            <FiUser className="text-gray-600" />
            <span className="text-gray-800 font-medium">eduardo</span>
          </div>
        </div>
      </header>
      <main className="p-6">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-red-600 text-white">
                <th className="p-3 rounded-tl-lg">Tipo Documento</th>
                <th className="p-3">Entrada</th>
                <th className="p-3">Recibido</th>
                <th className="p-3">Salida</th>
                <th className="p-3 rounded-tr-lg">Finalizado</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-3 font-medium">Internos</td>
                <td className="p-3">10</td>
                <td className="p-3">0</td>
                <td className="p-3">133</td>
                <td className="p-3">6</td>
              </tr>
              <tr className="border-b">
                <td className="p-3 font-medium">Externos</td>
                <td className="p-3">6</td>
                <td className="p-3">204</td>
                <td className="p-3">18</td>
                <td className="p-3">857</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-3 font-bold">TOTAL</td>
                <td className="p-3 font-bold">16</td>
                <td className="p-3 font-bold">204</td>
                <td className="p-3 font-bold">151</td>
                <td className="p-3 font-bold">863</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-6">
          {/* Aquí irán las tarjetas de los módulos */}
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiHome className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Inicio</h3>
              <p className="text-sm text-gray-500">PRINCIPAL</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiUsers className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Gestión Proveedores</h3>
              <p className="text-sm text-gray-500">GESTIÓN</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiFileText className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Unif. Licencia</h3>
              <p className="text-sm text-gray-500">LICENCIAS</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiBriefcase className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">RUOS</h3>
              <p className="text-sm text-gray-500">OPERACIONES</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiBriefcase className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Mod Gerencial</h3>
              <p className="text-sm text-gray-500">GERENCIAL</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiMessageSquare className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Asistente Virtual</h3>
              <p className="text-sm text-gray-500">ATENCIÓN</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiHeart className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Matrimonio</h3>
              <p className="text-sm text-gray-500">REGISTRO CIVIL</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiCheckSquare className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Fiscalización</h3>
              <p className="text-sm text-gray-500">CONTROL</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiUsers className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Colas</h3>
              <p className="text-sm text-gray-500">ATENCIÓN</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiFilePlus className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Aut. Públicas</h3>
              <p className="text-sm text-gray-500">AUTORIZACIONES</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiDatabase className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">PIDE</h3>
              <p className="text-sm text-gray-500">INTEROPERABILIDAD</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiTruck className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Aut. Ambulatoria</h3>
              <p className="text-sm text-gray-500">AUTORIZACIONES</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiAlertCircle className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Denuncias</h3>
              <p className="text-sm text-gray-500">ATENCIÓN CIUDADANA</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiArchive className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Aut. Municipales</h3>
              <p className="text-sm text-gray-500">AUTORIZACIONES</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiCalendar className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Reuniones</h3>
              <p className="text-sm text-gray-500">COORDINACIÓN</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiShield className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Seguridad</h3>
              <p className="text-sm text-gray-500">SISTEMA</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiExternalLink className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Trámites Externos</h3>
              <p className="text-sm text-gray-500">EXTERNO</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiInbox className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Trámites Internos</h3>
              <p className="text-sm text-gray-500">INTERNO</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiBell className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Anuncios</h3>
              <p className="text-sm text-gray-500">COMUNICADOS</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiAlertTriangle className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Gestión del Riesgo</h3>
              <p className="text-sm text-gray-500">PREVENCIÓN</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiFile className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Lic. Funcionamiento</h3>
              <p className="text-sm text-gray-500">LICENCIAS</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiDollarSign className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Rentas</h3>
              <p className="text-sm text-gray-500">TRIBUTOS</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiSearch className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Consulta GDU</h3>
              <p className="text-sm text-gray-500">CONSULTAS</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiInfo className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Acceso a la Información</h3>
              <p className="text-sm text-gray-500">TRANSPARENCIA</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiArchive className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Inventario</h3>
              <p className="text-sm text-gray-500">LOGÍSTICA</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <FiFileText className="text-red-600" />
            </div>
            <div>
              <h3 className="font-bold">Reporte de Publicidad</h3>
              <p className="text-sm text-gray-500">PUBLICIDAD</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MenuPrincipal;