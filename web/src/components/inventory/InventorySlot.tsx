import React from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { Slot } from '../../typings';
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

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={`
        relative w-16 h-16 bg-gray-700 border-2 rounded-lg cursor-pointer
        transition-all duration-200 hover:bg-gray-600
        ${isOver ? 'border-blue-400 bg-blue-900' : getItemRarityColor(item?.item?.rare || false)}
        ${isDragging ? 'opacity-50' : ''}
      `}
      onContextMenu={handleRightClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {item?.item && (
        <>
          <img
            src={`${imagePath}${item.item.name}.png`}
            alt={item.item.label}
            className="w-full h-full object-cover rounded"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/default.png';
            }}
          />
          {item.count > 1 && (
            <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1 rounded">
              {item.count}
            </div>
          )}
          {item.item.durability !== undefined && (
            <div className="absolute top-1 left-1 w-8 h-1 bg-gray-600 rounded">
              <div
                className={`h-full rounded ${getDurabilityColor(
                  item.item.durability,
                  item.item.maxDurability || 100
                )}`}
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