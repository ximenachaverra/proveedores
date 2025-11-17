import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PaginaProveedores from '../pages/proveedores/PaginaProveedores';
import DetalleProveedorPage from '../pages/proveedores/DetalleProveedorPage';
import FormularioProveedorPage from '../pages/proveedores/FormularioProveedorPage';

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        {/* Ruta por defecto redirige a proveedores */}
        <Route path="/" element={<Navigate to="/proveedores" replace />} />
        
        {/* Rutas de proveedores */}
        <Route path="/proveedores" element={<PaginaProveedores />} />
        <Route path="/proveedores/crear" element={<FormularioProveedorPage />} />
        <Route path="/proveedores/editar/:id" element={<FormularioProveedorPage />} />
        <Route path="/proveedores/:id" element={<DetalleProveedorPage />} />
        
        {/* Ruta de fallback - redirige a proveedores */}
        <Route path="*" element={<Navigate to="/proveedores" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;