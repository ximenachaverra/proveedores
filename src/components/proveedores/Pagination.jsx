import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  items, 
  itemsPerPage,
  onPageChange, 
  onNextPage, 
  onPrevPage 
}) => {
  if (totalPages <= 1) return null;

  // Calcular números de página a mostrar
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-gray-700 bg-gray-800">
      {/* Información de la página */}
      <div className="text-sm text-gray-300">
        Mostrando{' '}
        <span className="font-medium text-white">
          {Math.min((currentPage - 1) * itemsPerPage + 1, items.length)}
        </span>{' '}
        a{' '}
        <span className="font-medium text-white">
          {Math.min(currentPage * itemsPerPage, items.length)}
        </span>{' '}
        de <span className="font-medium text-white">{items.length}</span> proveedores
      </div>

      {/* Controles de paginación */}
      <div className="flex items-center space-x-2">
        {/* Botón Anterior */}
        <button
          onClick={onPrevPage}
          disabled={currentPage === 1}
          className={`p-2 rounded-lg border transition-colors ${
            currentPage === 1
              ? 'text-gray-600 border-gray-600 cursor-not-allowed'
              : 'text-gray-300 border-gray-500 hover:bg-gray-700'
          }`}
        >
          <ChevronLeft size={16} />
        </button>

        {/* Números de página */}
        {getPageNumbers().map(number => (
          <button
            key={number}
            onClick={() => onPageChange(number)}
            className={`px-3 py-1 text-sm rounded-lg border transition-colors ${
              currentPage === number
                ? 'bg-green-600 text-white border-green-600'
                : 'text-gray-300 border-gray-500 hover:bg-gray-700'
            }`}
          >
            {number}
          </button>
        ))}

        {/* Botón Siguiente */}
        <button
          onClick={onNextPage}
          disabled={currentPage === totalPages}
          className={`p-2 rounded-lg border transition-colors ${
            currentPage === totalPages
              ? 'text-gray-600 border-gray-600 cursor-not-allowed'
              : 'text-gray-300 border-gray-500 hover:bg-gray-700'
          }`}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;