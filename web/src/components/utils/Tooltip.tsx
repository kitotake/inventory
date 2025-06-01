import React from 'react';
import { useTooltip } from '../../store/tooltip';

export const Tooltip: React.FC = () => {
  const { isVisible, content, x, y } = useTooltip();

  if (!isVisible) return null;

  return (
    <div
      className="tooltip"
      style={{ left: x, top: y }}
    >
      {content}
    </div>
  );
};
