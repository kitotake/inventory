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

  const getWeightBarClass = () => {
    if (isOverweight) return 'weight-bar__fill--overweight';
    if (percentage > 80) return 'weight-bar__fill--warning';
    return 'weight-bar__fill--normal';
  };

  return (
    <div className="weight-bar">
      <div className="weight-bar__track">
        <div
          className={`weight-bar__fill ${getWeightBarClass()}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <div className="weight-bar__text">
        {formatWeight(currentWeight)} / {formatWeight(maxWeight)} kg
      </div>
    </div>
  );
};