import React from 'react';
import { useContextMenu } from '../../../store/contextMenu';
import { fetchNui } from '../../../utils/fetchNui';

export const Menu: React.FC = () => {
  const { isVisible, x, y, item, slot, inventory, setContextMenu } = useContextMenu();

  const handleUse = async () => {
    await fetchNui('useItem', { slot, inventory });
    setContextMenu({ isVisible: false });
  };

  const handleGive = async () => {
    await fetchNui('giveItem', { slot, inventory });
    setContextMenu({ isVisible: false });
  };

  const handleDrop = async () => {
    await fetchNui('dropItem', { slot, inventory });
    setContextMenu({ isVisible: false });
  };

  if (!isVisible) return null;

  return (
    <div
      className="context-menu"
      style={{ left: x, top: y }}
    >
      {item?.useable && (
        <button
          className="context-menu__item"
          onClick={handleUse}
        >
          Utiliser
        </button>
      )}
      <button
        className="context-menu__item"
        onClick={handleGive}
      >
        Donner
      </button>
      <button
        className="context-menu__item"
        onClick={handleDrop}
      >
        Jeter
      </button>
    </div>
  );
};