import React from 'react';
import { useInventoryContext } from './InventoryContext';
import { InventorySlot } from './InventorySlot';

export const InventoryHotbar: React.FC = () => {
  const { state } = useInventoryContext();
  const { hotbar } = state;

  return (
    <div className="inventory-hotbar">
      <h3 className="inventory-hotbar__title">Barre d'actions</h3>
      <div className="inventory-hotbar__slots">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i + 1} className="inventory-hotbar__slot-wrapper">
            <InventorySlot
              slot={i + 1}
              inventory="hotbar"
              item={hotbar[i + 1]}
            />
            <div className="inventory-hotbar__slot-number">
              {i + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};