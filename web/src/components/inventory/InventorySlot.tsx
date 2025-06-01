import React from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { Slot } from '../../typings/slot';
import { useImagePath } from '../../store/imagepath';
import { useContextMenu } from '../../store/contextMenu';
import { useTooltip } from '../../store/tooltip';
import { getItemRarityColor, getDurabilityColor } from '../../helpers/Helpers';

interface InventorySlotProps {
  slot: number;
  inventory: string;
  item?: Slot;
}

export const InventorySlot: React.FC<InventorySlotProps> = ({
  slot,
  inventory,
  item
}) => {
  const { imagePath } = useImagePath();
  const { setContextMenu } = useContextMenu();
  const { setTooltip } = useTooltip();

  const [{ isDragging }, drag] = useDrag({
    type: 'item',
    item: { slot, inventory, item },
    canDrag: !!item?.item,
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  });

  const [{ isOver }, drop] = useDrop({
    accept: 'item',
    drop: () => ({ slot, inventory }),
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  });

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (item?.item) {
      setContextMenu({
        isVisible: true,
        x: e.clientX,
        y: e.clientY,
        item: item.item,
        slot,
        inventory
      });
    }
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (item?.item) {
      const rect = e.currentTarget.getBoundingClientRect();
      setTooltip({
        isVisible: true,
        content: `${item.item.label} x${item.count}`,
        x: rect.right + 10,
        y: rect.top
      });
    }
  };

  const handleMouseLeave = () => {
    setTooltip({ isVisible: false });
  };

  // Generate dynamic classes based on state
  const slotClasses = [
    'inventory-slot',
    isOver && 'inventory-slot--drop-target',
    isDragging && 'inventory-slot--dragging',
    item?.item?.rare && 'inventory-slot--rare'
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={slotClasses}
      onContextMenu={handleRightClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {item?.item && (
        <>
          <img
            src={`${imagePath}${item.item.name}.png`}
            alt={item.item.label}
            className="inventory-slot__image"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '../src/images/default.png';
            }}
          />
          {item.count > 1 && (
            <div className="inventory-slot__count">
              {item.count}
            </div>
          )}
          {item.item.durability !== undefined && (
            <div className="inventory-slot__durability">
              <div
                className="inventory-slot__durability-bar"
                style={{
                  width: `${(item.item.durability / (item.item.maxDurability || 100)) * 100}%`
                }}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};