import React, { useState, useEffect } from 'react';
import { Item, InventoryType } from '../types/Item';
import { getItemImageUrl, getItemIcon, getItemMetadata, getItemImageWithFallback } from '../data/itemMetadata';

interface InventorySlotProps {
  item: Item | null;
  index: number;
  onDrop: (from: number, to: number) => void;
  onDragStart?: (index: number) => void;
  onDragEnd?: () => void;
  onClick?: (item: Item | null) => void;
  onMouseEnter?: (item: Item, event: React.MouseEvent) => void;
  onMouseLeave?: () => void;
  dragIndex: number | null;
  setDragIndex: (index: number | null) => void;
  inventoryType: InventoryType;
  disabled?: boolean;
}

export const InventorySlot: React.FC<InventorySlotProps> = ({
  item,
  index,
  onDrop,
  onDragStart,
  onDragEnd,
  onClick,
  onMouseEnter,
  onMouseLeave,
  dragIndex,
  setDragIndex,
  inventoryType,
  disabled = false
}) => {
  const [imageUrl, setImageUrl] = useState('');
  const [useEmoji, setUseEmoji] = useState(true);

  useEffect(() => {
    if (item) {
      // Essayer de charger l'image réelle
      getItemImageWithFallback(item.itemId).then(url => {
        if (url) {
          setImageUrl(url);
          setUseEmoji(false);
        } else {
          setUseEmoji(true);
        }
      });
    }
  }, [item]);

  const handleDragStart = (e: React.DragEvent) => {
    if (item && !disabled) {
      setDragIndex(index);
      onDragStart?.(index);
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', JSON.stringify({
        sourceIndex: index,
        sourceInventory: inventoryType,
        item: item
      }));
    }
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    onDragEnd?.();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== index && !disabled) {
      onDrop(dragIndex, index);
    }
    setDragIndex(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleClick = () => {
    if (!disabled) {
      onClick?.(item);
    }
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (item && onMouseEnter) {
      onMouseEnter(item, e);
    }
  };

  const handleMouseLeave = () => {
    if (onMouseLeave) {
      onMouseLeave();
    }
  };

  const metadata = item ? getItemMetadata(item.itemId) : null;
  const icon = item ? getItemIcon(item.itemId) : null;

  const isDragging = dragIndex === index;
  const isDropTarget = dragIndex !== null && dragIndex !== index;

  return (
    <div
      className={`
        inventory-slot
        ${item ? 'has-item' : 'empty'}
        ${isDragging ? 'dragging' : ''}
        ${isDropTarget ? 'drop-target' : ''}
        ${disabled ? 'disabled' : ''}
        ${inventoryType}
      `}
      draggable={item && !disabled}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-slot-index={index}
      data-inventory-type={inventoryType}
    >
      {item && (
        <div className="item-content">
          {/* Image ou icône de l'item */}
          <div className="item-icon">
            {!useEmoji && imageUrl ? (
              <img
                src={imageUrl}
                alt={metadata?.name || item.itemId}
                className="item-image"
                onError={() => setUseEmoji(true)}
              />
            ) : (
              <span className="item-emoji">
                {icon || '📦'}
              </span>
            )}
          </div>

          {/* Quantité si applicable */}
          {item.quantity && item.quantity > 1 && (
            <div className="item-quantity">
              {item.quantity}
            </div>
          )}

          {/* Durabilité si applicable */}
          {item.durability !== undefined && (
            <div className="item-durability">
              <div 
                className="durability-bar"
                style={{
                  width: `${(item.durability / (item.maxDurability || 100)) * 100}%`
                }}
              />
            </div>
          )}

          {/* Qualité/Rareté si applicable */}
          {metadata?.rarity && (
            <div className={`item-rarity rarity-${metadata.rarity.toLowerCase()}`}>
              <div className="rarity-indicator" />
            </div>
          )}

          {/* Enchantements si applicable */}
          {item.enchantments && item.enchantments.length > 0 && (
            <div className="item-enchanted">
              ✨
            </div>
          )}
        </div>
      )}

      {/* Indicateur de slot vide */}
      {!item && (
        <div className="empty-slot-indicator">
          <div className="slot-border" />
        </div>
      )}

      {/* Overlay pour les états de drag & drop */}
      {isDragging && (
        <div className="drag-overlay" />
      )}

      {isDropTarget && (
        <div className="drop-overlay" />
      )}
    </div>
  );
};

