import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';

const FormularioProveedor = ({ estaAbierto, alCerrar, alEnviar, datosIniciales, estaEditando = false }) => {
  const [datosFormulario, setDatosFormulario] = useState({
    nombre: '',
    tipo: 'Jurídica',
    tipoDocumento: 'NIT',
    documento: '',
    nombreContacto: '',
    telefonoContacto: '',
    telefono: '',
    email: '',
    ciudad: '',
    direccion: '',
    productos: [],
    descuento: 0,
    terminosPago: '',
    observaciones: '',
    estado: 'Activo'
  });

  const categoriasProductos = [
    'Granos y Cereales',
    'Aceites y Vinagres', 
    'Harinas y Derivados',
    'Frutos Secos',
    'Conservas y Enlatados',
    'Productos Orgánicos'
  ];

  useEffect(() => {
    if (datosIniciales) {
      setDatosFormulario(datosIniciales);
    } else {
      setDatosFormulario({
        nombre: '',
        tipo: 'Jurídica',
        tipoDocumento: 'NIT',
        documento: '',
        nombreContacto: '',
        telefonoContacto: '',
        telefono: '',
        email: '',
        ciudad: '',
        direccion: '',
        productos: [],
        descuento: 0,
        terminosPago: '',
        observaciones: '',
        estado: 'Activo'
      });
    }
  }, [datosIniciales, estaAbierto]);

  const manejarCambio = (e) => {
    const { name, value, type } = e.target;
    setDatosFormulario(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? e.target.checked : value
    }));
  };

  const manejarToggleProducto = (producto) => {
    setDatosFormulario(prev => ({
      ...prev,
      productos: prev.productos.includes(producto)
        ? prev.productos.filter(p => p !== producto)
        : [...prev.productos, producto]
    }));
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    alEnviar(datosFormulario);
    alCerrar();
  };

  return (
    <Modal
      estaAbierto={estaAbierto}
      alCerrar={alCerrar}
      titulo={estaEditando ? "Editar Proveedor" : "Registrar Nuevo Proveedor"}
      tamaño="max-w-4xl"
    >
      <form onSubmit={manejarEnvio} className="space-y-6 text-white">
        {/* Información Básica */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Información Básica</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Nombre del Proveedor *
              </label>
              <input
                type="text"
                name="nombre"
                value={datosFormulario.nombre}
                onChange={manejarCambio}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Nombre o razón social"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Tipo de Persona *
              </label>
              <select
                name="tipo"
                value={datosFormulario.tipo}
                onChange={manejarCambio}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Jurídica">Persona Jurídica</option>
                <option value="Natural">Persona Natural</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                {datosFormulario.tipo === 'Jurídica' ? 'NIT *' : 'Tipo de Documento *'}
              </label>
              {datosFormulario.tipo === 'Jurídica' ? (
                <input
                  type="text"
                  name="documento"
                  value={datosFormulario.documento}
                  onChange={manejarCambio}
                  required
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="NIT"
                />
              ) : (
                <div className="flex gap-2">
                  <select
                    name="tipoDocumento"
                    value={datosFormulario.tipoDocumento}
                    onChange={manejarCambio}
                    className="w-1/3 bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="CC">CC</option>
                    <option value="TI">TI</option>
                    <option value="Otro">Otro</option>
                  </select>
                  <input
                    type="text"
                    name="documento"
                    value={datosFormulario.documento}
                    onChange={manejarCambio}
                    required
                    className="w-2/3 bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Número de documento"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Teléfono Principal *
              </label>
              <input
                type="tel"
                name="telefono"
                value={datosFormulario.telefono}
                onChange={manejarCambio}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="555-0123"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={datosFormulario.email}
                onChange={manejarCambio}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="proveedor@empresa.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Ciudad *
              </label>
              <input
                type="text"
                name="ciudad"
                value={datosFormulario.ciudad}
                onChange={manejarCambio}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Bogotá, Medellín, Cali..."
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Dirección *
            </label>
            <input
              type="text"
              name="direccion"
              value={datosFormulario.direccion}
              onChange={manejarCambio}
              required
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Dirección completa del proveedor"
            />
          </div>
        </div>

        {/* Contacto Principal */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Contacto Principal</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Nombre del Contacto *
              </label>
              <input
                type="text"
                name="nombreContacto"
                value={datosFormulario.nombreContacto}
                onChange={manejarCambio}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Nombre del representante"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Teléfono del Contacto *
              </label>
              <input
                type="tel"
                name="telefonoContacto"
                value={datosFormulario.telefonoContacto}
                onChange={manejarCambio}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="555-0456"
              />
            </div>
          </div>
        </div>

        {/* Productos que Suministra */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Productos que Suministra</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {categoriasProductos.map(categoria => (
              <label key={categoria} className="flex items-center space-x-2 text-white">
                <input
                  type="checkbox"
                  checked={datosFormulario.productos.includes(categoria)}
                  onChange={() => manejarToggleProducto(categoria)}
                  className="rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-800"
                />
                <span>{categoria}</span>
              </label>
            ))}
          </div>
          {datosFormulario.productos.length === 0 && (
            <p className="text-red-400 text-sm mt-2">
              * Debe seleccionar al menos una categoría de productos
            </p>
          )}
        </div>

        {/* Términos Comerciales */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Términos Comerciales</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Descuento Acordado (%)
              </label>
              <input
                type="number"
                name="descuento"
                value={datosFormulario.descuento}
                onChange={manejarCambio}
                min="0"
                max="100"
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Términos de Pago *
              </label>
              <select
                name="terminosPago"
                value={datosFormulario.terminosPago}
                onChange={manejarCambio}
                required
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Seleccionar término</option>
                <option value="Contado">Contado</option>
                <option value="Pago inmediato">Pago inmediato</option>
                <option value="15 días">15 días</option>
                <option value="30 días">30 días</option>
                <option value="60 días">60 días</option>
                <option value="90 días">90 días</option>
              </select>
            </div>
          </div>
        </div>

        {/* Observaciones */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Observaciones
          </label>
          <textarea
            name="observaciones"
            value={datosFormulario.observaciones}
            onChange={manejarCambio}
            rows={3}
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Notas adicionales sobre el proveedor..."
          />
        </div>

        {/* Estado */}
        <div>
          <label className="flex items-center space-x-2 text-white">
            <input
              type="checkbox"
              name="estado"
              checked={datosFormulario.estado === 'Activo'}
              onChange={(e) => setDatosFormulario(prev => ({
                ...prev,
                estado: e.target.checked ? 'Activo' : 'Inactivo'
              }))}
              className="rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-800"
            />
            <span>Proveedor Activo</span>
          </label>
        </div>

        {/* Botones */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-700">
          <button
            type="button"
            onClick={alCerrar}
            className="px-4 py-2 border border-gray-600 rounded-md text-gray-300 hover:bg-gray-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={datosFormulario.productos.length === 0}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {estaEditando ? 'Actualizar Proveedor' : 'Registrar Proveedor'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default FormularioProveedor;