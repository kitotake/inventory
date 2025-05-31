import React from 'react';
import { useInventoryContext } from './InventoryContext';
import { InventoryGrid } from './InventoryGrid';
import { WeightBar } from '../utils/WeightBar';
import { Divider } from '../utils/Divider';

export const LeftInventory: React.FC = () => {
  const { state } = useInventoryContext();
  const { leftInventory } = state;

  if (!leftInventory.name) return null;

  return (
    <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white text-lg font-semibold">{leftInventory.label}</h3>
        <span className="text-gray-400 text-sm">
          {Object.keys(leftInventory.items).length} / {leftInventory.slots}
        </span>
      </div>
      
      <WeightBar 
        currentWeight={leftInventory.weight} 
        maxWeight={leftInventory.maxWeight} 
      />
      
      <Divider />
      
      <InventoryGrid 
        inventory={leftInventory} 
        inventoryType="player" 
      />
    </div>
  );
};
