import React from 'react';
import { Item } from '../../typings';
import { ClockIcon } from '../icons/ClockIcon';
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
      className="fixed z-50 bg-gray-900 border border-gray-600 rounded-lg p-3 shadow-lg max-w-xs"
      style={{ left: x, top: y }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-white font-semibold">{item.label}</span>
        {item.rare && (
          <span className="bg-yellow-600 text-yellow-100 px-2 py-1 rounded text-xs">
            Rare
          </span>
        )}
      </div>
      
      <div className="text-gray-300 text-sm space-y-1">
        <div>Quantité: {count}</div>
        <div>Poids: {formatWeight(item.weight * count)} kg</div>
        <div>Type: {item.type}</div>
        
        {item.durability !== undefined && (
          <div className="flex items-center gap-1">
            <ClockIcon className="w-3 h-3" />
            Durabilité: {item.durability}/{item.maxDurability || 100}
          </div>
        )}
        
        {item.description && (
          <div className="text-gray-400 text-xs mt-2 pt-2 border-t border-gray-700">
            {item.description}
          </div>
        )}
      </div>
    </div>
  );
};