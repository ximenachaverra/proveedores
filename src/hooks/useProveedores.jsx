import React, { createContext, useContext, useState, useEffect } from 'react';
import { datosInicialesProveedores } from '../data/datosProveedores';

const ProveedorContext = createContext();

export const useProveedores = () => {
  const context = useContext(ProveedorContext);
  if (!context) {
    throw new Error('useProveedores debe ser usado dentro de ProveedorProvider');
  }
  return context;
};

export const ProveedorProvider = ({ children }) => {
  const [proveedores, setProveedores] = useState([]);

  useEffect(() => {
    setProveedores(datosInicialesProveedores);
  }, []);

  // Función para verificar si ya existe un documento
  const documentoExiste = (documento, idExcluir = null) => {
    return proveedores.some(proveedor => 
      proveedor.documento === documento && 
      proveedor.id !== idExcluir
    );
  };

  const crearProveedor = (datosProveedor) => {
    // Validar que no exista el documento
    if (documentoExiste(datosProveedor.documento)) {
      throw new Error('Ya existe un proveedor con este documento');
    }

    const nuevoProveedor = {
      ...datosProveedor,
      id: Date.now(),
    };
    setProveedores(prev => [...prev, nuevoProveedor]);
    return nuevoProveedor;
  };

  const actualizarProveedor = (id, datosProveedor) => {
    // Validar que no exista el documento en otros proveedores
    if (documentoExiste(datosProveedor.documento, id)) {
      throw new Error('Ya existe un proveedor con este documento');
    }

    setProveedores(prev => 
      prev.map(proveedor => 
        proveedor.id === id ? { ...datosProveedor, id } : proveedor
      )
    );
  };

  const eliminarProveedor = (id) => {
    setProveedores(prev => prev.filter(proveedor => proveedor.id !== id));
  };

  const cambiarEstadoProveedor = (id) => {
    setProveedores(prev => 
      prev.map(proveedor => 
        proveedor.id === id 
          ? { 
              ...proveedor, 
              estado: proveedor.estado === 'Activo' ? 'Inactivo' : 'Activo' 
            }
          : proveedor
      )
    );
  };

  const value = {
    proveedores,
    crearProveedor,
    actualizarProveedor,
    eliminarProveedor,
    cambiarEstadoProveedor,
    documentoExiste
  };

  return (
    <ProveedorContext.Provider value={value}>
      {children}
    </ProveedorContext.Provider>
  );
};