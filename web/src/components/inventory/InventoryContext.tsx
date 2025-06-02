import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { InventoryState } from '../../typings/state';
import { inventoryReducer } from '../../reducers';
import { useNuiEvent } from '../../hooks/useNuiEvent';

const initialState: InventoryState = {
  leftInventory: {} as any,
  rightInventory: {} as any,
  clothingInventory: [],
  itemsList: {},
  hotbar: {},
  isBusy: false,
  shiftPressed: false,
  leftWeight: 0,
  rightWeight: 0,
};

const InventoryContext = createContext<{
  state: InventoryState;
  dispatch: React.Dispatch<any>;
} | null>(null);

export const InventoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(inventoryReducer, initialState);

  useNuiEvent('setupInventory', (data) => {
    dispatch({ type: 'SETUP_INVENTORY', payload: data });
  });

  useNuiEvent('refreshSlots', (data) => {
    dispatch({ type: 'REFRESH_SLOTS', payload: data });
  });

  return (
    <InventoryContext.Provider value={{ state, dispatch }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventoryContext = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventoryContext must be used within InventoryProvider');
  }
  return context;
};