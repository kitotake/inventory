import React, { useEffect, useState } from 'react';
import { InventorySlot } from './InventorySlot';
import { Item } from '../types/Item';
import { useInventory } from '../context/InventoryContext';
import './../assets/styles/_inventory.scss';

export const Inventory: React.FC = () => {
  const { state, dispatch } = useInventory();
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  useEffect(() => {
    // Initialiser avec des données de test (45 slots = 5x9)
    const fakeItems = Array(45).fill(null);
    
    // Items avec nouveaux IDs basés sur les métadonnées
    fakeItems[0] = { id: 1, itemId: 'sandwich', quantity: 3 };
    fakeItems[2] = { id: 2, itemId: 'water', quantity: 2 };
    fakeItems[7] = { id: 3, itemId: 'phone', quantity: 1 };
    fakeItems[12] = { id: 4, itemId: 'keys', quantity: 1 };
    fakeItems[18] = { id: 5, itemId: 'dirty_money', quantity: 12500 };
    fakeItems[11] = { id: 6, itemId: 'bandage', quantity: 5 };
    fakeItems[1] = { id: 7, itemId: 'lockpick', quantity: 3 };
    fakeItems[3] = { id: 8, itemId: 'cannabis', quantity: 10 };
    fakeItems[4] = { id: 9, itemId: 'gun', quantity: 1 };
    fakeItems[5] = { id: 10, itemId: 'ammo', quantity: 50 };
    fakeItems[26] = { id: 11, itemId: 'phone', quantity: 1 };
    fakeItems[21] = { id: 12, itemId: 'bandage', quantity: 1 };
    fakeItems[8] = { id: 13, itemId: 'lockpick', quantity: 2 };
    fakeItems[9] = { id: 14, itemId: 'water', quantity: 1 };
    
    // Remplir plusieurs slots avec de l'essence
    for (let i = 22; i <= 32; i++) {
      fakeItems[i] = { id: 15, itemId: 'fuel', quantity: 3 };
    }

    // Simuler la mise à jour des slots dans le contexte
    dispatch({
      type: 'INITIALIZE_INVENTORY',
      inventory: 'main',
      items: fakeItems
    });
  }, [dispatch]);

  const handleDrop = (from: number, to: number) => {
    dispatch({
      type: 'MOVE_ITEM',
      from: { inventory: 'main', index: from },
      to: { inventory: 'main', index: to }
    });
  };

  const handleDragStart = (index: number) => {
    if (state.mainInventory[index]?.item) {
      setDragIndex(index);
      dispatch({
        type: 'START_DRAG',
        context: {
          sourceInventory: 'main',
          sourceIndex: index,
          item: state.mainInventory[index].item!
        }
      });
    }
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    dispatch({ type: 'END_DRAG' });
  };

  const handleItemClick = (item: Item | null) => {
    dispatch({ type: 'SELECT_ITEM', item });
  };

  const handleMouseEnter = (item: Item, event: React.MouseEvent) => {
    if (item) {
      dispatch({
        type: 'SHOW_TOOLTIP',
        item,
        x: event.clientX,
        y: event.clientY
      });
    }
  };

  const handleMouseLeave = () => {
    dispatch({ type: 'HIDE_TOOLTIP' });
  };

  return (
    <div className="inventory-container">
      <div className="inventory-header">
        <h3>Inventaire Principal</h3>
        <div className="inventory-info">
          <span>Poids: {state.mainInventory.filter(slot => slot.item !== null).length}/45</span>
        </div>
      </div>
      
      <div className="inventory-grid">
        {state.mainInventory.map((slot, index) => (
          <InventorySlot 
            key={index} 
            item={slot.item} 
            index={index} 
            onDrop={handleDrop}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onClick={handleItemClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            dragIndex={dragIndex}
            setDragIndex={setDragIndex}
            inventoryType="main"
          />
        ))}
      </div>
    </div>
  );
};