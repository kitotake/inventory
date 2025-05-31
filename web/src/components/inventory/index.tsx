import React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { InventoryProvider } from './InventoryContext';
import { InventoryControl } from './InventoryControl';
import { Menu } from '../menu/Menu';
import { Tooltip } from '../utils/Tooltip';
import { DragPreview } from '../utils/DragPreview';
import { ItemNotifications } from '../utils/ItemNotifications';

export const InventoryApp: React.FC = () => {
  return (
    <DndProvider backend={HTML5Backend}>
      <InventoryProvider>
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <InventoryControl />
          <Menu />
          <Tooltip />
          <DragPreview />
          <ItemNotifications />
        </div>
      </InventoryProvider>
    </DndProvider>
  );
};
