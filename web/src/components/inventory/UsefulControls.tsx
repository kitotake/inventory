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
    <div className="useful-controls">
      <h3 className="useful-controls__title">Contrôles</h3>
      <div className="useful-controls__buttons">
        <button
          className="useful-controls__button useful-controls__button--sort"
          onClick={handleSortInventory}
        >
          Trier l'inventaire
        </button>
        
        <button
          className="useful-controls__button useful-controls__button--transfer"
          onClick={handleTransferAll}
        >
          Transférer tout
        </button>
        
        <button
          className="useful-controls__button useful-controls__button--close"
          onClick={handleCloseInventory}
        >
          Fermer
        </button>
      </div>
      
      <div className="useful-controls__help">
        <div>• Clic droit pour le menu contextuel</div>
        <div>• Glisser-déposer pour déplacer</div>
        <div>• Shift + clic pour déplacer rapidement</div>
        <div>• ESC pour fermer</div>
      </div>
    </div>
  );
};