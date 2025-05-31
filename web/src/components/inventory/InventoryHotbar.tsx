import React from 'react';
import { useInventoryContext } from './InventoryContext';
import { InventorySlot } from './InventorySlot';

export const InventoryHotbar: React.FC = () => {
  const { state } = useInventoryContext();
  const { hotbar } = state;

  return (
    <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
      <h3 className="text-white text-lg font-semibold mb-4">Barre d'actions</h3>
      <div className="flex gap-2">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i + 1} className="relative">
            <InventorySlot
              slot={i + 1}
              inventory="hotbar"
              item={hotbar[i + 1]}
            />
            <div className="absolute -top-2 -left-2 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {i + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};