import React from 'react';
import Modal from '../ui/Modal';
import { AlertTriangle } from 'lucide-react';

const ModalEliminar = ({ estaAbierto, alCerrar, alConfirmar, proveedor }) => {
  if (!proveedor) return null;

  return (
    <Modal
      estaAbierto={estaAbierto}
      alCerrar={alCerrar}
      titulo="Confirmar Eliminación"
      tamaño="max-w-md"
    >
      <div className="text-center text-white">
        <AlertTriangle className="mx-auto text-yellow-500 mb-4" size={48} />
        <h3 className="text-lg font-medium text-white mb-2">
          ¿Está seguro de eliminar este proveedor?
        </h3>
        <p className="text-sm text-gray-300 mb-4">
          Esta acción no se puede deshacer. Se eliminará permanentemente el proveedor{' '}
          <strong>{proveedor.nombre}</strong>.
        </p>
        
        <div className="flex justify-center space-x-3">
          <button
            onClick={alCerrar}
            className="px-4 py-2 border border-gray-600 rounded-md text-gray-300 hover:bg-gray-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={alConfirmar}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ModalEliminar;