import React from 'react';
import { useInventoryContext } from './InventoryContext';
import { Inventorysecond } from './inventorysecondary';
import { WeightBar } from '../utils/WeightBar';
import { Divider } from '../utils/Divider';

export const RightInventory: React.FC = () => {
  const { state } = useInventoryContext();
  const { rightInventory } = state;

  if (!rightInventory.name) return null;

  return (
    <div className="inventory-panel">
      <div className="inventory-panel__header">
        <h3 className="inventory-panel__title">{rightInventory.label}</h3>
        <span className="inventory-panel__slots-count">
          {Object.keys(rightInventory.items).length} / {rightInventory.slots}
        </span>
      </div>
      
      <WeightBar 
        currentWeight={rightInventory.weight} 
        maxWeight={rightInventory.maxWeight} 
      />
      
      <Divider />
      
      <Inventorysecond 
        inventory={rightInventory} 
        inventoryType={rightInventory.name} 
      />
    </div>
  );
};