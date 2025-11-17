import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PaginaProveedores from '../pages/proveedores/PaginaProveedores';

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        {/* Ruta por defecto redirige a proveedores */}
        <Route path="/" element={<Navigate to="/proveedores" replace />} />
        
        {/* Ruta de proveedores */}
        <Route path="/proveedores" element={<PaginaProveedores />} />
        
        {/* Ruta de fallback - redirige a proveedores */}
        <Route path="*" element={<Navigate to="/proveedores" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;