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
    <div className="inventory-panel">
      <div className="inventory-panel__header">
        <h3 className="inventory-panel__title">{leftInventory.label}</h3>
        <span className="inventory-panel__slots-count">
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