import React from 'react';
import { useInventoryContext } from './InventoryContext';
import { InventoryGrid } from './InventoryGrid';
import { WeightBar } from '../utils/WeightBar';
import { Divider } from '../utils/Divider';

export const RightInventory: React.FC = () => {
  const { state } = useInventoryContext();
  const { rightInventory } = state;

  if (!rightInventory.name) return null;

  return (
    <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white text-lg font-semibold">{rightInventory.label}</h3>
        <span className="text-gray-400 text-sm">
          {Object.keys(rightInventory.items).length} / {rightInventory.slots}
        </span>
      </div>
      
      <WeightBar 
        currentWeight={rightInventory.weight} 
        maxWeight={rightInventory.maxWeight} 
      />
      
      <Divider />
      
      <InventoryGrid 
        inventory={rightInventory} 
        inventoryType={rightInventory.name} 
      />
    </div>
  );
};