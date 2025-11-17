import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProveedores } from '../../hooks/useProveedores';
import { ArrowLeft } from 'lucide-react';

const FormularioProveedorPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { proveedores, crearProveedor, actualizarProveedor } = useProveedores();

  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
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
    observaciones: '',
    estado: 'Activo'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEditing && id) {
      const proveedor = proveedores.find(p => p.id === parseInt(id));
      if (proveedor) {
        setFormData(proveedor);
      } else {
        navigate('/proveedores');
      }
    }
  }, [id, isEditing, proveedores, navigate]);

  const validateForm = () => {
    const newErrors = {};

    // Validar campos requeridos
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!formData.documento.trim()) newErrors.documento = 'El documento es requerido';
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es requerido';
    if (!formData.email.trim()) newErrors.email = 'El email es requerido';
    if (!formData.ciudad.trim()) newErrors.ciudad = 'La ciudad es requerida';
    if (!formData.direccion.trim()) newErrors.direccion = 'La dirección es requerida';

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    // Para jurídica, validar contacto
    if (formData.tipo === 'Jurídica') {
      if (!formData.nombreContacto.trim()) newErrors.nombreContacto = 'El nombre de contacto es requerido';
      if (!formData.telefonoContacto.trim()) newErrors.telefonoContacto = 'El teléfono de contacto es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      if (isEditing) {
        await actualizarProveedor(parseInt(id), formData);
      } else {
        await crearProveedor(formData);
      }
      navigate('/proveedores');
    } catch (error) {
      if (error.message.includes('documento')) {
        setErrors({ ...errors, documento: error.message });
      } else {
        alert('Error: ' + error.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const form = e.target.form;
      const index = Array.prototype.indexOf.call(form, e.target);
      if (form.elements[index + 1]) {
        form.elements[index + 1].focus();
      }
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto"> {/* Más ancho */}
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/proveedores')}
              className="text-gray-400 hover:text-white transition-colors p-2"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-bold text-white">
              {isEditing ? 'Editar Proveedor' : 'Registrar Proveedor'}
            </h1>
          </div>
        </div>

        {/* Form - Compacto y ancho */}
        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-xl shadow-xl p-6">
          {/* Primera fila - Tipo y Documento */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
            {/* Tipo de Persona */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tipo de Persona *
              </label>
              <select
                name="tipo"
                value={formData.tipo}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white"
                required
              >
                <option value="Jurídica">Persona Jurídica</option>
                <option value="Natural">Persona Natural</option>
              </select>
            </div>

            {/* Documento */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {formData.tipo === 'Jurídica' ? 'NIT *' : 'Documento *'}
              </label>
              {formData.tipo === 'Jurídica' ? (
                <input
                  type="text"
                  name="documento"
                  value={formData.documento}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  className={`w-full px-3 py-2 bg-gray-800 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white ${
                    errors.documento ? 'border-red-500' : 'border-gray-600'
                  }`}
                  placeholder="NIT"
                  required
                />
              ) : (
                <div className="flex gap-2">
                  <select
                    name="tipoDocumento"
                    value={formData.tipoDocumento}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    className="w-1/3 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="CC">CC</option>
                    <option value="CE">CE</option>
                    <option value="TI">TI</option>
                    <option value="Otro">Otro</option>
                  </select>
                  <input
                    type="text"
                    name="documento"
                    value={formData.documento}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    className={`w-2/3 bg-gray-800 border rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                      errors.documento ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="Número de documento"
                    required
                  />
                </div>
              )}
              {errors.documento && (
                <p className="text-red-400 text-xs mt-1">{errors.documento}</p>
              )}
            </div>
          </div>

          {/* Segunda fila - Nombre, Teléfono, Email */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nombre del Proveedor *
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className={`w-full px-3 py-2 bg-gray-800 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white ${
                  errors.nombre ? 'border-red-500' : 'border-gray-600'
                }`}
                placeholder="Nombre o razón social"
                required
              />
              {errors.nombre && (
                <p className="text-red-400 text-xs mt-1">{errors.nombre}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Teléfono Principal *
              </label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className={`w-full px-3 py-2 bg-gray-800 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white ${
                  errors.telefono ? 'border-red-500' : 'border-gray-600'
                }`}
                placeholder="555-0123"
                required
              />
              {errors.telefono && (
                <p className="text-red-400 text-xs mt-1">{errors.telefono}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className={`w-full px-3 py-2 bg-gray-800 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white ${
                  errors.email ? 'border-red-500' : 'border-gray-600'
                }`}
                placeholder="proveedor@empresa.com"
                required
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Tercera fila - Ciudad y Dirección */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Ciudad *
              </label>
              <input
                type="text"
                name="ciudad"
                value={formData.ciudad}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className={`w-full px-3 py-2 bg-gray-800 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white ${
                  errors.ciudad ? 'border-red-500' : 'border-gray-600'
                }`}
                placeholder="Bogotá, Medellín, Cali..."
                required
              />
              {errors.ciudad && (
                <p className="text-red-400 text-xs mt-1">{errors.ciudad}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Dirección *
              </label>
              <input
                type="text"
                name="direccion"
                value={formData.direccion}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className={`w-full px-3 py-2 bg-gray-800 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white ${
                  errors.direccion ? 'border-red-500' : 'border-gray-600'
                }`}
                placeholder="Dirección completa"
                required
              />
              {errors.direccion && (
                <p className="text-red-400 text-xs mt-1">{errors.direccion}</p>
              )}
            </div>
          </div>

          {/* Contacto Principal - Solo para Jurídica */}
          {formData.tipo === 'Jurídica' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nombre del Contacto *
                </label>
                <input
                  type="text"
                  name="nombreContacto"
                  value={formData.nombreContacto}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  className={`w-full px-3 py-2 bg-gray-800 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white ${
                    errors.nombreContacto ? 'border-red-500' : 'border-gray-600'
                  }`}
                  placeholder="Nombre del representante"
                  required
                />
                {errors.nombreContacto && (
                  <p className="text-red-400 text-xs mt-1">{errors.nombreContacto}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Teléfono del Contacto *
                </label>
                <input
                  type="tel"
                  name="telefonoContacto"
                  value={formData.telefonoContacto}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  className={`w-full px-3 py-2 bg-gray-800 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white ${
                    errors.telefonoContacto ? 'border-red-500' : 'border-gray-600'
                  }`}
                  placeholder="555-0456"
                  required
                />
                {errors.telefonoContacto && (
                  <p className="text-red-400 text-xs mt-1">{errors.telefonoContacto}</p>
                )}
              </div>
            </div>
          )}

          {/* Observaciones */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Observaciones
            </label>
            <textarea
              name="observaciones"
              value={formData.observaciones}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              rows={2}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white"
              placeholder="Notas adicionales sobre el proveedor..."
            />
          </div>

          {/* Estado - Solo mostrar en creación, no en edición */}
          {!isEditing && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Estado
              </label>
              <div className="flex gap-4">
                <label className="flex items-center cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={formData.estado === 'Activo'}
                      onChange={(e) => setFormData({
                        ...formData,
                        estado: e.target.checked ? 'Activo' : 'Inactivo'
                      })}
                      className="sr-only"
                    />
                    <div className={`w-10 h-5 rounded-full transition-colors ${
                      formData.estado === 'Activo' ? 'bg-green-600' : 'bg-gray-600'
                    }`}>
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                        formData.estado === 'Activo' ? 'transform translate-x-5' : 'transform translate-x-0.5'
                      }`} />
                    </div>
                  </div>
                  <span className="ml-2 text-gray-300 text-sm">
                    {formData.estado === 'Activo' ? 'Activo' : 'Inactivo'}
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-4 border-t border-gray-700">
            <button
              type="button"
              onClick={() => navigate('/proveedores')}
              className="px-4 py-2 text-gray-300 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
              disabled={isSubmitting}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Guardando...' : (isEditing ? 'Actualizar Proveedor' : 'Registrar Proveedor')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormularioProveedorPage;