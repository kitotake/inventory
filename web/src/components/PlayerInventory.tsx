import React, { useState, useEffect } from 'react';
import { Item } from '../types/Item';
import { InventorySlot } from './InventorySlot';

interface PlayerSlot extends Item {
  slotType: 'left' | 'right';
}

export const PlayerInventory: React.FC = () => {
  const [leftSlots, setLeftSlots] = useState<(PlayerSlot | null)[]>(Array(9).fill(null));
  const [rightSlots, setRightSlots] = useState<(PlayerSlot | null)[]>(Array(9).fill(null));
  const [selectedItem, setSelectedItem] = useState<PlayerSlot | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    // Items d'équipement par défaut
    const defaultLeftItems = Array(9).fill(null);
    const defaultRightItems = Array(9).fill(null);
    
    defaultLeftItems[0] = { id: 101, name: 'Casque', icon: 'helmet.png', quantity: 1, slotType: 'left' as 'left' };
    defaultLeftItems[2] = { id: 102, name: 'Gilet pare-balles', icon: 'vest.png', quantity: 1, slotType: 'left' as 'left' };
    defaultRightItems[1] = { id: 103, name: 'Gants', icon: 'gloves.png', quantity: 1, slotType: 'right' as 'right' };
    defaultRightItems[3] = { id: 104, name: 'Chaussures', icon: 'shoes.png', quantity: 1, slotType: 'right' as 'right' };
    
    setLeftSlots(defaultLeftItems);
    setRightSlots(defaultRightItems);
  }, []);

  const moveItemWithin = (from: number, to: number, isLeft: boolean) => {
    if (isLeft) {
      setLeftSlots(prevItems => {
        const newItems = [...prevItems];
        [newItems[to], newItems[from]] = [newItems[from], newItems[to]];
        return newItems;
      });
    } else {
      setRightSlots(prevItems => {
        const newItems = [...prevItems];
        [newItems[to], newItems[from]] = [newItems[from], newItems[to]];
        return newItems;
      });
    }
  };

  const handleSlotClick = (item: PlayerSlot | null, isLeft: boolean, index: number) => {
    if (item) {
      setSelectedItem(item);
      setQuantity(Math.min(item.quantity, 1));
    }
  };

  const handleGive = () => {
    if (selectedItem && quantity > 0) {
      console.log(`Donner ${quantity} ${selectedItem.name}`);
      // Logique pour donner l'objet
      alert(`Vous donnez ${quantity} ${selectedItem.name}`);
    }
  };

  const handleUse = () => {
    if (selectedItem) {
      console.log(`Utiliser ${selectedItem.name}`);
      // Logique pour utiliser l'objet
      alert(`Vous utilisez ${selectedItem.name}`);
    }
  };

  const getEquipmentIcon = (iconName: string) => {
    const iconMap: { [key: string]: string } = {
      'helmet.png': '⛑️',
      'vest.png': '🦺',
      'gloves.png': '🧤',
      'shoes.png': '👟',
      'weapon.png': '🔫',
      'mask.png': '😷'
    };
    return iconMap[iconName] || '📦';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      {/* Configuration en forme de croix */}
      <div style={{ 
        display: 'flex', 
        gap: '20px',
        alignItems: 'flex-start'
      }}>
        {/* Slots gauche (verticaux) */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          {leftSlots.map((item, index) => (
            <div
              key={`left-${index}`}
              onClick={() => handleSlotClick(item, true, index)}
              style={{
                width: '70px',
                height: '70px',
                border: selectedItem === item ? '2px solid #00ff00' : '1px solid #555',
                backgroundColor: '#222',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#777'}
              onMouseLeave={(e) => {
                if (selectedItem !== item) {
                  e.currentTarget.style.borderColor = '#555';
                }
              }}
            >
              {item && (
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  width: '100%',
                  padding: '4px'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '2px',
                    right: '4px',
                    fontSize: '9px',
                    color: '#fff',
                    fontWeight: 'bold',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    padding: '1px 3px',
                    borderRadius: '2px',
                    zIndex: 10
                  }}>
                    {item.quantity}
                  </div>
                  
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#444',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    marginBottom: '4px'
                  }}>
                    {getEquipmentIcon(item.icon)}
                  </div>
                  
                  <span style={{
                    fontSize: '8px',
                    color: '#fff',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    lineHeight: '1',
                    maxWidth: '100%',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.name}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Avatar central (placeholder) */}
        <div style={{
          width: '120px',
          height: '200px',
          border: '2px solid #666',
          borderRadius: '8px',
          backgroundColor: '#333',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '60px',
          color: '#666'
        }}>
          🧍
        </div>

        {/* Slots droite (verticaux) */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          {rightSlots.map((item, index) => (
            <div
              key={`right-${index}`}
              onClick={() => handleSlotClick(item, false, index)}
              style={{
                width: '70px',
                height: '70px',
                border: selectedItem === item ? '2px solid #00ff00' : '1px solid #555',
                backgroundColor: '#222',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#777'}
              onMouseLeave={(e) => {
                if (selectedItem !== item) {
                  e.currentTarget.style.borderColor = '#555';
                }
              }}
            >
              {item && (
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  width: '100%',
                  padding: '4px'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '2px',
                    right: '4px',
                    fontSize: '9px',
                    color: '#fff',
                    fontWeight: 'bold',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    padding: '1px 3px',
                    borderRadius: '2px',
                    zIndex: 10
                  }}>
                    {item.quantity}
                  </div>
                  
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#444',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    marginBottom: '4px'
                  }}>
                    {getEquipmentIcon(item.icon)}
                  </div>
                  
                  <span style={{
                    fontSize: '8px',
                    color: '#fff',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    lineHeight: '1',
                    maxWidth: '100%',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.name}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Panneau de contrôle en bas */}
      {selectedItem && (
        <div style={{
          border: '1px solid #555',
          borderRadius: '6px',
          backgroundColor: '#2a2a2a',
          padding: '15px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          minWidth: '200px'
        }}>
          <div style={{
            textAlign: 'center',
            fontSize: '14px',
            fontWeight: 'bold',
            color: '#ffaa00'
          }}>
            {selectedItem.name}
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            justifyContent: 'center'
          }}>
            <label style={{ fontSize: '12px', color: '#ccc' }}>Quantité:</label>
            <input
              type="number"
              min="1"
              max={selectedItem.quantity}
              value={quantity}
              onChange={(e) => setQuantity(Math.min(parseInt(e.target.value) || 1, selectedItem.quantity))}
              style={{
                width: '60px',
                padding: '4px',
                backgroundColor: '#333',
                border: '1px solid #555',
                borderRadius: '4px',
                color: 'white',
                textAlign: 'center'
              }}
            />
            <span style={{ fontSize: '12px', color: '#888' }}>/ {selectedItem.quantity}</span>
          </div>
          
          <div style={{
            display: 'flex',
            gap: '10px',
            justifyContent: 'center'
          }}>
            <button
              onClick={handleUse}
              style={{
                padding: '8px 16px',
                backgroundColor: '#00aa00',
                border: 'none',
                borderRadius: '4px',
                color: 'white',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 'bold',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#00cc00'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00aa00'}
            >
              Utiliser
            </button>
            
            <button
              onClick={handleGive}
              style={{
                padding: '8px 16px',
                backgroundColor: '#0066cc',
                border: 'none',
                borderRadius: '4px',
                color: 'white',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 'bold',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0088ff'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0066cc'}
            >
              Donner
            </button>
          </div>
        </div>
      )}
    </div>
  );
};