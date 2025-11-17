import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Edit, Trash2 } from 'lucide-react';
import Pagination from './Pagination';

const ListaProveedores = ({ 
  proveedores, 
  alEliminar,
  alCambiarEstado,
  paginaActual,
  totalPaginas,
  alCambiarPagina 
}) => {
  const navigate = useNavigate();

  const handleView = (proveedor) => {
    navigate(`/proveedores/${proveedor.id}`);
  };

  const handleEdit = (proveedor) => {
    navigate(`/proveedores/editar/${proveedor.id}`);
  };

  const handleDelete = (proveedor) => {
    alEliminar(proveedor);
  };

  // Función para obtener el tipo abreviado
  const obtenerTipoAbreviado = (tipo) => {
    return tipo === 'Jurídica' ? 'J' : 'N';
  };

  // Función para obtener el texto del documento CORREGIDA
  const obtenerDocumento = (proveedor) => {
    if (proveedor.tipo === 'Jurídica') {
      return `NIT: ${proveedor.documento}`;
    } else {
      return `${proveedor.tipoDocumento}: ${proveedor.documento}`;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors";
    if (status === "Activo") {
      return `${baseClasses} bg-green-600 text-white hover:bg-green-700`;
    }
    return `${baseClasses} bg-red-600 text-white hover:bg-red-700`;
  };

  const nextPage = () => {
    if (paginaActual < totalPaginas) {
      alCambiarPagina(paginaActual + 1);
    }
  };

  const prevPage = () => {
    if (paginaActual > 1) {
      alCambiarPagina(paginaActual - 1);
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 border-b border-gray-700">
                Proveedor
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 border-b border-gray-700">
                Documento
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 border-b border-gray-700">
                Teléfono
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 border-b border-gray-700">
                Tipo
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 border-b border-gray-700">
                Estado
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 border-b border-gray-700">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-900 divide-y divide-gray-800">
            {proveedores.map((proveedor) => (
              <tr key={proveedor.id} className="hover:bg-gray-800 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-white">
                    {proveedor.nombre}
                  </div>
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300">
                    {obtenerDocumento(proveedor)}
                  </div>
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300">{proveedor.telefono}</div>
                </td>

                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300">
                    {obtenerTipoAbreviado(proveedor.tipo)}
                  </div>
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => alCambiarEstado(proveedor.id)}
                    className={getStatusBadge(proveedor.estado)}
                  >
                    {proveedor.estado}
                  </button>
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleView(proveedor)}
                      className="text-blue-400 hover:text-blue-300 p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                      title="Ver detalle"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => handleEdit(proveedor)}
                      className="text-green-400 hover:text-green-300 p-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                      title="Editar"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(proveedor)}
                      className="text-red-400 hover:text-red-300 p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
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

        {/* Mensaje cuando no hay resultados */}
        {proveedores.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            No se encontraron proveedores
          </div>
        )}
      </div>

      {/* Paginación */}
      {totalPaginas > 1 && (
        <Pagination
          currentPage={paginaActual}
          totalPages={totalPaginas}
          items={proveedores}
          itemsPerPage={6}
          onPageChange={alCambiarPagina}
          onNextPage={nextPage}
          onPrevPage={prevPage}
        />
      )}
    </div>
  );
};

export default ListaProveedores;