import React from 'react';
import { useDrop } from 'react-dnd';
import { Inventory } from '../../typings/inventory';
import { InventorySlot } from './InventorySlot';

interface InventorysecondProps {
  inventory: Inventory;
  inventoryType: string;
}

export const Inventorysecond: React.FC<InventorysecondProps> = ({ 
  inventory, 
  inventoryType 
}) => {
  const [, drop] = useDrop({
    accept: 'item',
    drop: (item: any) => ({
      inventory: inventoryType,
      slot: null
    })
  });

  const renderSlots = () => {
    const slots = [];
    for (let i = 1; i <= inventory.slots; i++) {
      slots.push(
        <InventorySlot
          key={i}
          slot={i}
          inventory={inventoryType}
          item={inventory.items[i]}
        />
      );
    }
    return slots;
  };

  return (
    <div 
      ref={drop}
      className="inventory-second"
    >
      {renderSlots()}
    </div>
  );
};