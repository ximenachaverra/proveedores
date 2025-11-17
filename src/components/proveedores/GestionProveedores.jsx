import React, { useState, useMemo } from 'react';
import { useProveedores } from '../../hooks/useProveedores';
// ELIMINAR esta línea: import BarraBusqueda from './BarraBusqueda';
import ListaProveedores from './ListaProveedores';
import FormularioProveedor from './FormularioProveedor';
import DetalleProveedor from './DetalleProveedor';
import ModalEliminar from './ModalEliminar';

const GestionProveedores = () => {
  const { 
    proveedores, 
    crearProveedor, 
    actualizarProveedor, 
    eliminarProveedor,
    cambiarEstadoProveedor
  } = useProveedores();
  
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [filtros, setFiltros] = useState({ tipo: '', estado: '' });
  const [paginaActual, setPaginaActual] = useState(1);
  const [proveedorSeleccionado, setProveedorSeleccionado] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mostrarDetalle, setMostrarDetalle] = useState(false);
  const [mostrarEliminar, setMostrarEliminar] = useState(false);

  const proveedoresPorPagina = 5;

  // Filtrar y buscar proveedores
  const proveedoresFiltrados = useMemo(() => {
    return proveedores.filter(proveedor => {
      const coincideBusqueda = proveedor.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase()) ||
                           proveedor.documento.toLowerCase().includes(terminoBusqueda.toLowerCase()) ||
                           proveedor.nombreContacto.toLowerCase().includes(terminoBusqueda.toLowerCase()) ||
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
    setProveedorSeleccionado(null);
    setMostrarFormulario(true);
  };

  const manejarEditar = (proveedor) => {
    setProveedorSeleccionado(proveedor);
    setMostrarFormulario(true);
  };

  const manejarVer = (proveedor) => {
    setProveedorSeleccionado(proveedor);
    setMostrarDetalle(true);
  };

  const manejarEliminar = (proveedor) => {
    setProveedorSeleccionado(proveedor);
    setMostrarEliminar(true);
  };

  const manejarCambiarEstado = (id) => {
    cambiarEstadoProveedor(id);
  };

  const manejarEnvio = (datosProveedor) => {
    if (proveedorSeleccionado) {
      actualizarProveedor(proveedorSeleccionado.id, datosProveedor);
    } else {
      crearProveedor(datosProveedor);
    }
    setMostrarFormulario(false);
    setProveedorSeleccionado(null);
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
    <div className="min-h-screen bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header con título y botón */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Gestión de Proveedores
            </h1>
            <p className="text-gray-400">
              Administra proveedores y distribuidores de alimentos
            </p>
          </div>
          <button
            onClick={manejarCrear}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors mt-4 sm:mt-0"
          >
            <span className="text-lg">+</span>
            <span>Nuevo Proveedor</span>
          </button>
        </div>

        {/* Barra de búsqueda - AHORA INTEGRADA DIRECTAMENTE */}
        <div className="bg-gray-800 p-4 rounded-lg mb-6">
          <p className="text-gray-400 text-sm mb-3">
            Buscar proveedores por nombre, email, teléfono, ciudad...
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
              <input
                type="text"
                placeholder="Buscar proveedores..."
                value={terminoBusqueda}
                onChange={(e) => setTerminoBusqueda(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
              />
            </div>
            
            <select
              value={filtros.tipo}
              onChange={(e) => setFiltros({ ...filtros, tipo: e.target.value })}
              className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Todos los tipos</option>
              <option value="Jurídica">Jurídica</option>
              <option value="Natural">Natural</option>
            </select>

            <select
              value={filtros.estado}
              onChange={(e) => setFiltros({ ...filtros, estado: e.target.value })}
              className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Todos los estados</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>
        </div>

        <ListaProveedores
          proveedores={proveedoresPaginados}
          alEditar={manejarEditar}
          alVer={manejarVer}
          alEliminar={manejarEliminar}
          alCambiarEstado={manejarCambiarEstado}
          paginaActual={paginaActual}
          totalPaginas={totalPaginas}
          alCambiarPagina={manejarCambioPagina}
        />

        {/* Modales */}
        <FormularioProveedor
          estaAbierto={mostrarFormulario}
          alCerrar={() => {
            setMostrarFormulario(false);
            setProveedorSeleccionado(null);
          }}
          alEnviar={manejarEnvio}
          datosIniciales={proveedorSeleccionado}
          estaEditando={!!proveedorSeleccionado}
        />

        <DetalleProveedor
          estaAbierto={mostrarDetalle}
          alCerrar={() => {
            setMostrarDetalle(false);
            setProveedorSeleccionado(null);
          }}
          proveedor={proveedorSeleccionado}
          alEditar={() => {
            setMostrarDetalle(false);
            manejarEditar(proveedorSeleccionado);
          }}
        />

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