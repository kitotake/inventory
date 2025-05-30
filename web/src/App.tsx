import React from 'react';
import { InventoryProvider } from './context/InventoryContext';
import { Inventory } from './components/Inventory';

function App() {
  return (
    <div className="App">
      <InventoryProvider>
        <Inventory />
      </InventoryProvider>
    </div>
  );
}

export default App;