import React, { useEffect, useState } from 'react';
import { InventorySlot } from './InventorySlot';
import { Item } from '../types/Item';

export const Inventory: React.FC = () => {
  const [items, setItems] = useState<(Item | null)[]>(Array(80).fill(null));
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  useEffect(() => {
    const fakeItems = Array(80).fill(null);
    
    fakeItems[0] = { id: 1, name: 'Sandwich', icon: 'sandwich.png', quantity: 3 };
    fakeItems[2] = { id: 2, name: 'Eau', icon: 'water.png', quantity: 2 };
    fakeItems[7] = { id: 3, name: 'Téléphone', icon: 'phone.png', quantity: 1 };
    fakeItems[12] = { id: 4, name: 'Clés de voiture', icon: 'keys.png', quantity: 1 };
    fakeItems[18] = { id: 5, name: 'Argent sale', icon: 'dirty_money.png', quantity: 1250 };
    fakeItems[11] = { id: 6, name: 'Bandage', icon: 'bandage.png', quantity: 5 };
    fakeItems[1] = { id: 7, name: 'Lockpick', icon: 'lockpick.png', quantity: 3 };
    fakeItems[3] = { id: 8, name: 'Cannabis', icon: 'cannabis.png', quantity: 10 };
    fakeItems[4] = { id: 9, name: 'Pistolet', icon: 'gun.png', quantity: 1 };
    fakeItems[5] = { id: 10, name: 'Munitions', icon: 'ammo.png', quantity: 50 };
    fakeItems[26] = { id: 11, name: 'Carte ID', icon: 'id_card.png', quantity: 1 };
    fakeItems[21] = { id: 12, name: 'Radio', icon: 'radio.png', quantity: 1 };
    fakeItems[8] = { id: 13, name: 'Menottes', icon: 'handcuffs.png', quantity: 2 };
    fakeItems[9] = { id: 14, name: 'Coca', icon: 'coca.png', quantity: 1 };
    fakeItems[22] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[23] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[24] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[25] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[26] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[27] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[28] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[29] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[30] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[31] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    fakeItems[32] = { id: 15, name: 'Essence', icon: 'fuel.png', quantity: 3 };
    setItems(fakeItems);
  }, []);

  const moveItem = (from: number, to: number) => {
    setItems(prevItems => {
      const newItems = [...prevItems];
      [newItems[to], newItems[from]] = [newItems[from], newItems[to]];
      return newItems;
    });
  };

  return (
    <div className="inventory-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(10, 80px)',
      gap: '12px',
      maxHeight: '70vh',
      overflowY: 'auto',
      padding: '10px',
        
     
    }}>
      {items.map((item, index) => (
        <InventorySlot 
          key={index} 
          item={item} 
          index={index} 
          onDrop={moveItem}
          dragIndex={dragIndex}
          setDragIndex={setDragIndex}
        />
      ))}
    </div>
  );
};