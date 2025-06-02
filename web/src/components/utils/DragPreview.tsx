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
      className="drag-preview"
      style={{
        left: currentOffset.x,
        top: currentOffset.y,
        transform: 'translate(-50%, -50%)'
      }}
    >
      <div className="drag-preview__container">
        <img
          src={item.image || '../src/images/default.png'}
          alt={item.label}
          className="drag-preview__image"
        />
      </div>
    </div>
  );
};