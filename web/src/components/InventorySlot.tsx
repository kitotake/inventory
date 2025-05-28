import React from 'react';
import { Item } from '../types/Item';

interface InventorySlotProps {
  item: Item | null;
  index: number;
  onDrop: (from: number, to: number) => void;
  dragIndex: number | null;
  setDragIndex: (index: number | null) => void;
}

const getItemIcon = (iconName: string) => {
  const iconMap: { [key: string]: string } = {
    'sandwich.png': '🥪',
    'water.png': '💧',
    'phone.png': '📱',
    'keys.png': '🔑',
    'dirty_money.png': '💵',
    'bandage.png': '🩹',
    'lockpick.png': '🔧',
    'cannabis.png': '🌿',
    'gun.png': '🔫',
    'ammo.png': '🔵',
    'id_card.png': '🆔',
    'radio.png': '📻',
    'handcuffs.png': '⛓️',
    'coca.png': '❄️',
    'fuel.png': '⛽'
  };
  return iconMap[iconName] || '📦';
};

export const InventorySlot: React.FC<InventorySlotProps> = ({ 
  item, 
  index, 
  onDrop, 
  dragIndex, 
  setDragIndex 
}) => {
  const handleDragStart = () => {
    if (item) {
      setDragIndex(index);
    }
  };

  const handleDragEnd = () => {
    setDragIndex(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== index) {
      onDrop(dragIndex, index);
    }
    setDragIndex(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className="inventory-slot"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{
        width: '80px',
        height: '80px',
        border: dragIndex === index ? '2px solid #00ff00' : '1px solid #555',
        backgroundColor: dragIndex !== null && dragIndex !== index ? '#333' : '#222',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      }}
    >
      {item && (
        <div className="item-container" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '100%',
          width: '100%',
          padding: '4px'
        }}>
          {/* Quantité en haut à droite */}
          <div className="item-quantity" style={{
            position: 'absolute',
            top: '2px',
            right: '4px',
            fontSize: '10px',
            color: '#fff',
            fontWeight: 'bold',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            padding: '1px 4px',
            borderRadius: '3px',
            border: '1px solid #333',
            zIndex: 10
          }}>
            {item.quantity}
          </div>
          
          <div
            className="item-image"
            draggable
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
         
            style={{
              width: '48px',
              height: '48px',
              backgroundColor: '#444',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              cursor: 'grab',
              transition: 'background-color 0.2s ease',
              marginTop: '8px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#555'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#444'}
          >
            {getItemIcon(item.icon)}
          </div>
          
          {/* Nom de l'objet en bas */}
          <span className="item-name" style={{
            fontSize: '9px',
            color: '#fff',
            textAlign: 'center',
            fontWeight: 'bold',
            textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)',
            lineHeight: '1.1',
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
  );
};