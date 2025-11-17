import React from 'react';
import { Eye, Edit, Trash2 } from 'lucide-react';


// Función para obtener las iniciales del nombre
const obtenerIniciales = (nombre) => {
  if (!nombre) return '';
  const palabras = nombre.split(' ');
  let iniciales = '';
  
  // Tomar la primera letra de cada palabra (máximo 2)
  for (let i = 0; i < Math.min(palabras.length, 2); i++) {
    if (palabras[i].length > 0) {
      iniciales += palabras[i][0].toUpperCase();
    }
  }
  
  return iniciales;
};



const ListaProveedores = ({ 
  proveedores, 
  alEditar, 
  alVer, 
  alEliminar,
  alCambiarEstado,
  paginaActual,
  totalPaginas,
  alCambiarPagina 
}) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Proveedor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Contacto
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Ubicación
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-700">
            {proveedores.map((proveedor) => (
              <tr key={proveedor.id} className="hover:bg-gray-700 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-500 text-white font-semibold text-sm">
                        {obtenerIniciales(proveedor.nombre)}
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-white">
                        {proveedor.nombre}
                      </div>{/*
                      <div className="text-sm text-gray-400">
                        ID: #{proveedor.id}
                      </div>
                      */}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-white">
                    {proveedor.nombreContacto}
                  </div>
                  <div className="text-sm text-gray-400">
                    {proveedor.email}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-white">
                    {proveedor.ciudad}
                  </div>
                  <div className="text-sm text-gray-400">
                    {proveedor.telefonoContacto}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-white">{proveedor.tipo}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => alCambiarEstado(proveedor.id)}
                    className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full cursor-pointer transition-colors ${
                      proveedor.estado === 'Activo'
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                  >
                    {proveedor.estado}
                  </button>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-3">
                    <button
                      onClick={() => alVer(proveedor)}
                      className="text-blue-400 hover:text-blue-300 transition-colors p-1 rounded hover:bg-gray-600"
                      title="Ver"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => alEditar(proveedor)}
                      className="text-yellow-400 hover:text-yellow-300 transition-colors p-1 rounded hover:bg-gray-600"
                      title="Editar"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => alEliminar(proveedor)}
                      className="text-red-400 hover:text-red-300 transition-colors p-1 rounded hover:bg-gray-600"
                      title="Eliminar"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación con tema oscuro */}
      {totalPaginas > 1 && (
        <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-t border-gray-700 sm:px-6">
          <div className="flex justify-between items-center w-full">
            <button
              onClick={() => alCambiarPagina(paginaActual - 1)}
              disabled={paginaActual === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-600 text-sm font-medium rounded-md text-gray-300 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Anterior
            </button>
            
            <div className="hidden md:flex">
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(pagina => (
                <button
                  key={pagina}
                  onClick={() => alCambiarPagina(pagina)}
                  className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium transition-colors ${
                    paginaActual === pagina
                      ? 'z-10 bg-blue-500 border-blue-500 text-white'
                      : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {pagina}
                </button>
              ))}
            </div>

            <div className="md:hidden text-sm text-gray-300">
              Página {paginaActual} de {totalPaginas}
            </div>

            <button
              onClick={() => alCambiarPagina(paginaActual + 1)}
              disabled={paginaActual === totalPaginas}
              className="relative inline-flex items-center px-4 py-2 border border-gray-600 text-sm font-medium rounded-md text-gray-300 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListaProveedores;