import React from 'react';
import { useTooltip } from '../../store/tooltip';

export const Tooltip: React.FC = () => {
  const { isVisible, content, x, y } = useTooltip();

  if (!isVisible) return null;

  return (
    <div
      className="fixed z-50 bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm pointer-events-none"
      style={{ left: x, top: y }}
    >
      {content}
    </div>
  );
};