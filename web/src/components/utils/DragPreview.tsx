import React from 'react';
import { useDragLayer } from 'react-dnd';

export const DragPreview: React.FC = () => {
  const { isDragging, item, currentOffset } = useDragLayer((monitor) => ({
    item: monitor.getItem(),
    currentOffset: monitor.getSourceClientOffset(),
    isDragging: monitor.isDragging()
  }));

  if (!isDragging || !currentOffset) {
    return null;
  }

  return (
    <div
      className="fixed z-50 pointer-events-none"
      style={{
        left: currentOffset.x,
        top: currentOffset.y,
        transform: 'translate(-50%, -50%)'
      }}
    >
      <div className="bg-gray-800 border border-gray-600 rounded-lg p-2 shadow-lg">
        <img
          src={item.image || '/images/default.png'}
          alt={item.label}
          className="w-12 h-12 object-cover rounded"
        />
      </div>
    </div>
  );
};