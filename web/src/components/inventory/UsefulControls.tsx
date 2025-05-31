import React from 'react';
import { fetchNui } from '../../utils/fetchNui';
import { useInventoryContext } from './InventoryContext';

export const UsefulControls: React.FC = () => {
  const { state } = useInventoryContext();

  const handleSortInventory = () => {
    fetchNui('sortInventory', { inventory: 'player' });
  };

  const handleTransferAll = () => {
    fetchNui('transferAll', { 
      from: 'player',
      to: state.rightInventory.name 
    });
  };

  const handleCloseInventory = () => {
    fetchNui('closeInventory');
  };

  return (
    <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
      <h3 className="text-white text-lg font-semibold mb-4">Contrôles</h3>
      <div className="space-y-2">
        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors"
          onClick={handleSortInventory}
        >
          Trier l'inventaire
        </button>
        
        <button
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-colors"
          onClick={handleTransferAll}
        >
          Transférer tout
        </button>
        
        <button
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition-colors"
          onClick={handleCloseInventory}
        >
          Fermer
        </button>
      </div>
      
      <div className="mt-4 text-xs text-gray-400">
        <div>• Clic droit pour le menu contextuel</div>
        <div>• Glisser-déposer pour déplacer</div>
        <div>• Shift + clic pour déplacer rapidement</div>
        <div>• ESC pour fermer</div>
      </div>
    </div>
  );
};

export default InventoryApp;