import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProveedores } from '../../hooks/useProveedores';
import ListaProveedores from './ListaProveedores';
import ModalEliminar from './ModalEliminar';
import { Plus } from 'lucide-react';

const GestionProveedores = () => {
  const navigate = useNavigate();
  const { 
    proveedores, 
    eliminarProveedor,
    cambiarEstadoProveedor
  } = useProveedores();
  
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [filtros, setFiltros] = useState({ tipo: '', estado: '' });
  const [paginaActual, setPaginaActual] = useState(1);
  const [proveedorSeleccionado, setProveedorSeleccionado] = useState(null);
  const [mostrarEliminar, setMostrarEliminar] = useState(false);

  // Cambiar a 10 proveedores por página
  const proveedoresPorPagina = 6;

  // Filtrar y buscar proveedores
  const proveedoresFiltrados = useMemo(() => {
    return proveedores.filter(proveedor => {
      const coincideBusqueda = 
        proveedor.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase()) ||
        proveedor.documento.toLowerCase().includes(terminoBusqueda.toLowerCase()) ||
        (proveedor.nombreContacto && proveedor.nombreContacto.toLowerCase().includes(terminoBusqueda.toLowerCase())) ||
        proveedor.email.toLowerCase().includes(terminoBusqueda.toLowerCase()) ||
        proveedor.ciudad.toLowerCase().includes(terminoBusqueda.toLowerCase());
      
      const coincideTipo = !filtros.tipo || proveedor.tipo === filtros.tipo;
      const coincideEstado = !filtros.estado || proveedor.estado === filtros.estado;

      return coincideBusqueda && coincideTipo && coincideEstado;
    });
  }, [proveedores, terminoBusqueda, filtros]);

  // Paginación
  const proveedoresPaginados = useMemo(() => {
    const indiceInicio = (paginaActual - 1) * proveedoresPorPagina;
    return proveedoresFiltrados.slice(indiceInicio, indiceInicio + proveedoresPorPagina);
  }, [proveedoresFiltrados, paginaActual]);

  const totalPaginas = Math.ceil(proveedoresFiltrados.length / proveedoresPorPagina);

  const manejarCrear = () => {
    navigate('/proveedores/crear');
  };

  const manejarEliminar = (proveedor) => {
    setProveedorSeleccionado(proveedor);
    setMostrarEliminar(true);
  };

  const manejarCambiarEstado = (id) => {
    cambiarEstadoProveedor(id);
  };

  const manejarConfirmarEliminar = () => {
    if (proveedorSeleccionado) {
      eliminarProveedor(proveedorSeleccionado.id);
      setMostrarEliminar(false);
      setProveedorSeleccionado(null);
    }
  };

  const manejarCambioPagina = (pagina) => {
    setPaginaActual(pagina);
  };

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header con título y botón */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Gestión de Proveedores</h1>
            <p className="text-gray-400 mt-2">Administra proveedores y distribuidores de alimentos</p>
          </div>
          <button
            onClick={manejarCrear}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <Plus size={20} />
            Nuevo Proveedor
          </button>
        </div>

        {/* Barra de búsqueda integrada */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
            <div className="flex-1 relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🔍
              </div>
              <input
                type="text"
                placeholder="Buscar proveedores..."
                value={terminoBusqueda}
                onChange={(e) => setTerminoBusqueda(e.target.value)}
                className="w-full bg-gray-700 text-white border border-gray-600 pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filtros.tipo}
              onChange={(e) => setFiltros(prev => ({ ...prev, tipo: e.target.value }))}
              className="bg-gray-700 text-white border border-gray-600 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent min-w-[180px]"
            >
              <option value="">Todos los tipos</option>
              <option value="Jurídica">Jurídica</option>
              <option value="Natural">Natural</option>
            </select>

            <select
              value={filtros.estado}
              onChange={(e) => setFiltros(prev => ({ ...prev, estado: e.target.value }))}
              className="bg-gray-700 text-white border border-gray-600 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent min-w-[180px]"
            >
              <option value="">Todos los estados</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>
        </div>

        <ListaProveedores
          proveedores={proveedoresPaginados}
          alEliminar={manejarEliminar}
          alCambiarEstado={manejarCambiarEstado}
          paginaActual={paginaActual}
          totalPaginas={totalPaginas}
          alCambiarPagina={manejarCambioPagina}
        />

        {/* Solo mantenemos el modal de eliminación */}
        <ModalEliminar
          estaAbierto={mostrarEliminar}
          alCerrar={() => {
            setMostrarEliminar(false);
            setProveedorSeleccionado(null);
          }}
          alConfirmar={manejarConfirmarEliminar}
          proveedor={proveedorSeleccionado}
        />
      </div>
    </div>
  );
};

export default GestionProveedores;