// src/App.tsx
import React, { useEffect } from 'react';
import { InventoryApp } from './components/inventory';
import { useInventoryUI } from './store/inventory';
import { useNuiEvent } from './hooks/useNuiEvent';

function App() {
  const { setVisible } = useInventoryUI();

  useNuiEvent('setVisible', (data: { visible: boolean }) => {
    setVisible(data.visible);
  });

  // Pour le développement, ouvrir automatiquement l'inventaire
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      setTimeout(() => {
        setVisible(true);
      }, 1000);
    }
  }, [setVisible]);

  return (
    <div className="App">
      <InventoryApp />
    </div>
  );
}

export default App;