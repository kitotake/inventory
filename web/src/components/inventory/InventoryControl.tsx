import React from 'react';
import { useInventoryUI } from '../../store/inventory';
import { useExitListener } from '../../hooks/useExitListener';
import { fetchNui } from '../../utils/fetchNui';
import { LeftInventory } from './LeftInventory';
import { InventoryCentral } from './inventoryCentral';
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
      <div className="inventory-control">
        <div className="inventory-control__left">
          <LeftInventory />
          <InventoryHotbar />
        </div>
        <div className="inventory-control__center">
         <InventoryCentral />
        </div>
        <div className="inventory-control__right">
          <RightInventory />
          <UsefulControls />
        </div>
      </div>
    </Fade>
  );
};