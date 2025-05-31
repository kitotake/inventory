import React from 'react';
import { formatWeight } from '../../utils/misc';

interface WeightBarProps {
  currentWeight: number;
  maxWeight: number;
}

export const WeightBar: React.FC<WeightBarProps> = ({
  currentWeight,
  maxWeight
}) => {
  const percentage = (currentWeight / maxWeight) * 100;
  const isOverweight = percentage > 100;

  return (
    <div className="w-full bg-gray-700 rounded-full h-2">
      <div
        className={`h-2 rounded-full transition-all duration-300 ${
          isOverweight ? 'bg-red-500' : percentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
        }`}
        style={{ width: `${Math.min(percentage, 100)}%` }}
      />
      <div className="text-xs text-center mt-1 text-gray-300">
        {formatWeight(currentWeight)} / {formatWeight(maxWeight)} kg
      </div>
    </div>
  );
};