import React from 'react';
import Modal from '../ui/Modal';

const DetalleProveedor = ({ estaAbierto, alCerrar, proveedor, alEditar }) => {
  if (!proveedor) return null;

  return (
    <Modal
      estaAbierto={estaAbierto}
      alCerrar={alCerrar}
      titulo="Detalle del Proveedor"
      tamaño="max-w-2xl"
    >
      <div className="space-y-6 text-white">
        {/* Información Básica */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Información Básica</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300">Nombre</label>
              <p className="mt-1 text-sm">{proveedor.nombre}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Tipo</label>
              <p className="mt-1 text-sm">{proveedor.tipo}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">
                {proveedor.tipo === 'Jurídica' ? 'NIT' : 'Documento'}
              </label>
              <p className="mt-1 text-sm">{proveedor.documento}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Teléfono</label>
              <p className="mt-1 text-sm">{proveedor.telefono}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Email</label>
              <p className="mt-1 text-sm">{proveedor.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Ciudad</label>
              <p className="mt-1 text-sm">{proveedor.ciudad}</p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300">Dirección</label>
              <p className="mt-1 text-sm">{proveedor.direccion}</p>
            </div>
          </div>
        </div>

        {/* Contacto Principal */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contacto Principal</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300">Nombre</label>
              <p className="mt-1 text-sm">{proveedor.nombreContacto}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Teléfono</label>
              <p className="mt-1 text-sm">{proveedor.telefonoContacto}</p>
            </div>
          </div>
        </div>

        {/* Productos que Suministra */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Productos que Suministra</h3>
          <div className="flex flex-wrap gap-2">
            {proveedor.productos.map((producto, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-500 text-white"
              >
                {producto}
              </span>
            ))}
          </div>
        </div>

        {/* Términos Comerciales */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Términos Comerciales</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300">Descuento</label>
              <p className="mt-1 text-sm">{proveedor.descuento}%</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Términos de Pago</label>
              <p className="mt-1 text-sm">{proveedor.terminosPago}</p>
            </div>
          </div>
        </div>

        {/* Observaciones */}
        {proveedor.observaciones && (
          <div>
            <label className="block text-sm font-medium text-gray-300">Observaciones</label>
            <p className="mt-1 text-sm">{proveedor.observaciones}</p>
          </div>
        )}

        {/* Estado */}
        <div>
          <label className="block text-sm font-medium text-gray-300">Estado</label>
          <span
            className={`inline-flex mt-1 px-2 py-1 text-xs font-semibold rounded-full ${
              proveedor.estado === 'Activo'
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {proveedor.estado}
          </span>
        </div>

        {/* Botones */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-700">
          <button
            onClick={alCerrar}
            className="px-4 py-2 border border-gray-600 rounded-md text-gray-300 hover:bg-gray-700 transition-colors"
          >
            Cerrar
          </button>
          <button
            onClick={alEditar}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Editar
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DetalleProveedor;