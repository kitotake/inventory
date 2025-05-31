import React from 'react';
import { useContextMenu } from '../../store/contextMenu';
import { fetchNui } from '../../utils/fetchNui';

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
      className="fixed z-50 bg-gray-800 border border-gray-600 rounded-lg shadow-lg py-2 min-w-32"
      style={{ left: x, top: y }}
    >
      {item?.useable && (
        <button
          className="w-full px-4 py-2 text-left text-white hover:bg-gray-700 transition-colors"
          onClick={handleUse}
        >
          Utiliser
        </button>
      )}
      <button
        className="w-full px-4 py-2 text-left text-white hover:bg-gray-700 transition-colors"
        onClick={handleGive}
      >
        Donner
      </button>
      <button
        className="w-full px-4 py-2 text-left text-white hover:bg-gray-700 transition-colors"
        onClick={handleDrop}
      >
        Jeter
      </button>
    </div>
  );
};