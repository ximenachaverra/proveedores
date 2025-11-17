import React from 'react';
import { X } from 'lucide-react';

const Modal = ({ estaAbierto, alCerrar, titulo, children, tamaño = "max-w-2xl" }) => {
  if (!estaAbierto) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className={`bg-gray-800 rounded-lg w-full ${tamaño} max-h-[90vh] overflow-y-auto border border-gray-700`}>
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-white">{titulo}</h2>
          <button
            onClick={alCerrar}
            className="text-gray-400 hover:text-gray-300 transition-colors p-1 rounded hover:bg-gray-700"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;