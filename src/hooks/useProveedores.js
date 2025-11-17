import { useState, useEffect } from 'react';
import { datosInicialesProveedores } from '../data/datosProveedores';

export const useProveedores = () => {
  const [proveedores, setProveedores] = useState([]);

  useEffect(() => {
    // Cargar datos iniciales
    setProveedores(datosInicialesProveedores);
  }, []);

  const crearProveedor = (datosProveedor) => {
    const nuevoProveedor = {
      ...datosProveedor,
      id: Date.now(), // ID temporal
    };
    setProveedores(prev => [...prev, nuevoProveedor]);
  };

  const actualizarProveedor = (id, datosProveedor) => {
    setProveedores(prev => 
      prev.map(proveedor => 
        proveedor.id === id ? { ...datosProveedor, id } : proveedor
      )
    );
  };

  const eliminarProveedor = (id) => {
    setProveedores(prev => prev.filter(proveedor => proveedor.id !== id));
  };

  // Nueva función para cambiar solo el estado
  const cambiarEstadoProveedor = (id) => {
    setProveedores(prev => 
      prev.map(proveedor => 
        proveedor.id === id 
          ? { ...proveedor, estado: proveedor.estado === 'Activo' ? 'Inactivo' : 'Activo' }
          : proveedor
      )
    );
  };

  return {
    proveedores,
    crearProveedor,
    actualizarProveedor,
    eliminarProveedor,
    cambiarEstadoProveedor, // Exportar la nueva función
  };
};