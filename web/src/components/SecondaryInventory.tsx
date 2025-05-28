import React, { useEffect, useState } from 'react';
import { InventorySlot } from './InventorySlot';
import { Item } from '../types/Item';

export const SecondaryInventory: React.FC = () => {
  const [items, setItems] = useState<(Item | null)[]>(Array(20).fill(null));
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  useEffect(() => {
    const secondaryItems = Array(20).fill(null);
    // Items typiques d'un coffre ou véhicule
    secondaryItems[0] = { id: 201, name: 'Réparation Kit', icon: 'repair_kit.png', quantity: 2 };
    secondaryItems[3] = { id: 202, name: 'Jumelles', icon: 'binoculars.png', quantity: 1 };
    secondaryItems[5] = { id: 203, name: 'Masque', icon: 'mask.png', quantity: 3 };
    secondaryItems[8] = { id: 204, name: 'Sac à dos', icon: 'backpack.png', quantity: 1 };
    secondaryItems[12] = { id: 205, name: 'Lampe torche', icon: 'flashlight.png', quantity: 2 };
    secondaryItems[15] = { id: 206, name: 'Corde', icon: 'rope.png', quantity: 5 };
    secondaryItems[7] = { id: 207, name: 'Piles', icon: 'battery.png', quantity: 8 };
    secondaryItems[2] = { id: 208, name: 'Couteau', icon: 'knife.png', quantity: 1 };
    secondaryItems[11] = { id: 209, name: 'Grappin', icon: 'grappling_hook.png', quantity: 1 };
    secondaryItems[18] = { id: 210, name: 'Carte', icon: 'map.png', quantity: 1 };
    
    setItems(secondaryItems);
  }, []);

  const moveItem = (from: number, to: number) => {
    setItems(prevItems => {
      const newItems = [...prevItems];
      [newItems[to], newItems[from]] = [newItems[from], newItems[to]];
      return newItems;
    });
  };

  const getSecondaryIcon = (iconName: string) => {
    const iconMap: { [key: string]: string } = {
      'repair_kit.png': '🔧',
      'binoculars.png': '🔭',
      'mask.png': '😷',
      'backpack.png': '🎒',
      'flashlight.png': '🔦',
      'rope.png': '🪢',
      'battery.png': '🔋',
      'knife.png': '🔪',
      'grappling_hook.png': '🪝',
      'map.png': '🗺️',
      'first_aid.png': '🏥',
      'toolkit.png': '🧰'
    };
    return iconMap[iconName] || '📦';
  };

  return (
    <div>
      {/* Titre avec informations */}
      <div style={{
        marginBottom: '15px',
        padding: '10px',
        backgroundColor: '#333',
        borderRadius: '6px',
        border: '1px solid #555'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '12px',
          color: '#ccc'
        }}>
          <span>Poids: {items.filter(item => item !== null).length}/20</span>
          <span>Capacité: 85%</span>
        </div>
        <div style={{
          width: '100%',
          height: '4px',
          backgroundColor: '#444',
          borderRadius: '2px',
          marginTop: '5px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: '85%',
            height: '100%',
            backgroundColor: '#aa00ff',
            borderRadius: '2px',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>

      {/* Grille d'inventaire */}
      <div 
        className="inventory-grid-secondary"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 70px)',
          gap: '8px',
          maxHeight: '60vh',
          overflowY: 'auto',
          padding: '5px'
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="inventory-slot"
            style={{
              width: '70px',
              height: '70px',
              border: dragIndex === index ? '2px solid #aa00ff' : '1px solid #555',
              backgroundColor: dragIndex !== null && dragIndex !== index ? '#333' : '#222',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#aa00ff'}
            onMouseLeave={(e) => {
              if (dragIndex !== index) {
                e.currentTarget.style.borderColor = '#555';
              }
            }}
          >
            {item && (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '100%',
                width: '100%',
                padding: '3px'
              }}>
                {/* Quantité */}
                <div style={{
                  position: 'absolute',
                  top: '2px',
                  right: '3px',
                  fontSize: '9px',
                  color: '#fff',
                  fontWeight: 'bold',
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                  padding: '1px 3px',
                  borderRadius: '2px',
                  border: '1px solid #333',
                  zIndex: 10
                }}>
                  {item.quantity}
                </div>
                
                {/* Icône */}
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#444',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    cursor: 'grab',
                    transition: 'background-color 0.2s ease',
                    marginTop: '6px'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#555'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#444'}
                >
                  {getSecondaryIcon(item.icon)}
                </div>
                
                {/* Nom */}
                <span style={{
                  fontSize: '8px',
                  color: '#fff',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)',
                  lineHeight: '1',
                  maxWidth: '100%',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  marginBottom: '2px'
                }}>
                  {item.name}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Actions rapides */}
      <div style={{
        marginTop: '15px',
        display: 'flex',
        gap: '8px',
        justifyContent: 'center'
      }}>
        <button
          style={{
            padding: '6px 12px',
            backgroundColor: '#aa00ff',
            border: 'none',
            borderRadius: '4px',
            color: 'white',
            cursor: 'pointer',
            fontSize: '11px',
            fontWeight: 'bold',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#cc33ff'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#aa00ff'}
          onClick={() => alert('Trier l\'inventaire')}
        >
          Trier
        </button>
        
        <button
          style={{
            padding: '6px 12px',
            backgroundColor: '#666',
            border: 'none',
            borderRadius: '4px',
            color: 'white',
            cursor: 'pointer',
            fontSize: '11px',
            fontWeight: 'bold',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#888'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#666'}
          onClick={() => alert('Fermer le coffre')}
        >
          Fermer
        </button>
      </div>
    </div>
  );
};