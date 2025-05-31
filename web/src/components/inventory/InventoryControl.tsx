import React from 'react';
import { useInventoryUI } from '../../store/inventory';
import { useExitListener } from '../../hooks/useExitListener';
import { fetchNui } from '../../utils/fetchNui';
import { LeftInventory } from './LeftInventory';
import { RightInventory } from './RightInventory';
import { InventoryHotbar } from './InventoryHotbar';
import { UsefulControls } from './UsefulControls';
import { Fade } from '../transitions/Fade';

export const InventoryControl: React.FC = () => {
  const { isVisible, setVisible } = useInventoryUI();

  const handleClose = () => {
    setVisible(false);
    fetchNui('closeInventory');
  };

  useExitListener(handleClose);

  if (!isVisible) return null;

  return (
    <Fade isVisible={isVisible}>
      <div className="flex gap-4 max-w-6xl w-full h-full max-h-screen p-4">
        <div className="flex flex-col gap-4 flex-1">
          <LeftInventory />
          <InventoryHotbar />
        </div>
        <div className="flex flex-col gap-4 flex-1">
          <RightInventory />
          <UsefulControls />
        </div>
      </div>
    </Fade>
  );
};