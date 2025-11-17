import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProveedores } from '../../hooks/useProveedores';
import { ArrowLeft, Mail, Phone, MapPin, User, FileText } from 'lucide-react';

const DetalleProveedorPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { proveedores } = useProveedores();

  const proveedor = proveedores.find(p => p.id === parseInt(id));

  if (!proveedor) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <div className="max-w-4xl mx-auto w-full">
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <h1 className="text-3xl font-bold text-white mb-4">Proveedor no encontrado</h1>
            <button
              onClick={() => navigate('/proveedores')}
              className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 text-lg"
            >
              Volver a la lista
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Función para obtener el texto del documento
  const obtenerDocumento = () => {
    if (proveedor.tipo === 'Jurídica') {
      return `NIT: ${proveedor.documento}`;
    } else {
      return `${proveedor.tipoDocumento}: ${proveedor.documento}`;
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/proveedores')}
              className="text-gray-400 hover:text-white transition-colors p-2"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-bold text-white">Detalle del Proveedor</h1>
          </div>
        </div>

        {/* Proveedor Detail - Compacto y ancho */}
        <div className="bg-gray-900 rounded-xl shadow-xl">
          <div className="p-6">
            {/* Información Básica en grid ancho */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-green-500" />
                Información Básica
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="bg-gray-800 rounded-lg p-3">
                  <label className="text-sm font-medium text-gray-400">Nombre del Proveedor</label>
                  <p className="mt-1 text-sm text-white">{proveedor.nombre}</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <label className="text-sm font-medium text-gray-400">Tipo de Persona</label>
                  <p className="mt-1 text-sm text-white">{proveedor.tipo}</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <label className="text-sm font-medium text-gray-400">Documento</label>
                  <p className="mt-1 text-sm text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-green-500" />
                    {obtenerDocumento()}
                  </p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <label className="text-sm font-medium text-gray-400">Teléfono Principal</label>
                  <p className="mt-1 text-sm text-white flex items-center gap-2">
                    <Phone className="w-4 h-4 text-green-500" />
                    {proveedor.telefono}
                  </p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <label className="text-sm font-medium text-gray-400">Email</label>
                  <p className="mt-1 text-sm text-white flex items-center gap-2">
                    <Mail className="w-4 h-4 text-green-500" />
                    {proveedor.email}
                  </p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <label className="text-sm font-medium text-gray-400">Ciudad</label>
                  <p className="mt-1 text-sm text-white">{proveedor.ciudad}</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="bg-gray-800 rounded-lg p-3">
                  <label className="text-sm font-medium text-gray-400">Dirección</label>
                  <p className="mt-1 text-sm text-white">{proveedor.direccion}</p>
                </div>
              </div>
            </div>

            {/* Contacto Principal - Solo para Jurídica */}
            {proveedor.tipo === 'Jurídica' && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-green-500" />
                  Contacto Principal
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="bg-gray-800 rounded-lg p-3">
                    <label className="text-sm font-medium text-gray-400">Nombre del Contacto</label>
                    <p className="mt-1 text-sm text-white">{proveedor.nombreContacto}</p>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <label className="text-sm font-medium text-gray-400">Teléfono del Contacto</label>
                    <p className="mt-1 text-sm text-white">{proveedor.telefonoContacto}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Observaciones y Estado en la misma fila */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              {/* Observaciones */}
              {proveedor.observaciones && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-green-500" />
                    Observaciones
                  </h3>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <p className="text-sm text-white">{proveedor.observaciones}</p>
                  </div>
                </div>
              )}

              {/* Estado */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  Estado
                </h3>
                <div className="bg-gray-800 rounded-lg p-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    proveedor.estado === 'Activo' 
                      ? 'bg-green-600 text-white'
                      : 'bg-red-600 text-white'
                  }`}>
                    {proveedor.estado}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end p-6 border-t border-gray-700">
            <button
              onClick={() => navigate('/proveedores')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Volver a la lista
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetalleProveedorPage;