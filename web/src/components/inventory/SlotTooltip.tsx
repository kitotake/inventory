import React from 'react';
import { Item } from '../../typings/Item';
import { ClockIcon } from '../utils/icons/ClockIcon';
import { formatWeight } from '../../utils/misc';

interface SlotTooltipProps {
  item: Item;
  count: number;
  isVisible: boolean;
  x: number;
  y: number;
}

export const SlotTooltip: React.FC<SlotTooltipProps> = ({
  item,
  count,
  isVisible,
  x,
  y
}) => {
  if (!isVisible) return null;

  return (
    <div
      className="slot-tooltip"
      style={{ left: x, top: y }}
    >
      <div className="slot-tooltip__header">
        <span className="slot-tooltip__title">{item.label}</span>
        {item.rare && (
          <span className="slot-tooltip__rare-badge">
            Rare
          </span>
        )}
      </div>
      
      <div className="slot-tooltip__content">
        <div>Quantité: {count}</div>
        <div>Poids: {formatWeight(item.weight * count)} kg</div>
        <div>Type: {item.type}</div>
        
        {item.durability !== undefined && (
          <div className="slot-tooltip__durability">
            <ClockIcon className="slot-tooltip__durability-icon" />
            Durabilité: {item.durability}/{item.maxDurability || 100}
          </div>
        )}
        
        {item.description && (
          <div className="slot-tooltip__description">
            {item.description}
          </div>
        )}
      </div>
    </div>
  );
};