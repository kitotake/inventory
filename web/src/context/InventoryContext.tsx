// context/InventoryContext.tsx
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Item, InventorySlot, PlayerSlot, InventoryType, DragDropContext } from '../types/Item';

interface InventoryState {
  mainInventory: InventorySlot[];
  playerInventory: {
    leftSlots: PlayerSlot[];
    rightSlots: PlayerSlot[];
  };
  secondaryInventory: InventorySlot[];
  dragContext: DragDropContext | null;
  selectedItem: Item | null;
  tooltip: {
    visible: boolean;
    x: number;
    y: number;
    item: Item | null;
  };
}

type InventoryAction =
  | { type: 'MOVE_ITEM'; from: { inventory: InventoryType; index: number }; to: { inventory: InventoryType; index: number } }
  | { type: 'START_DRAG'; context: DragDropContext }
  | { type: 'END_DRAG' }
  | { type: 'SELECT_ITEM'; item: Item | null }
  | { type: 'SHOW_TOOLTIP'; item: Item; x: number; y: number }
  | { type: 'HIDE_TOOLTIP' }
  | { type: 'USE_ITEM'; inventory: InventoryType; index: number; quantity?: number }
  | { type: 'SPLIT_STACK'; inventory: InventoryType; index: number; quantity: number }
  | { type: 'INITIALIZE_INVENTORY'; inventory: InventoryType; items: (Item | null)[] };

const initialState: InventoryState = {
  mainInventory: Array(45).fill(null).map(() => ({ item: null })),
  playerInventory: {
    leftSlots: Array(5).fill(null).map(() => ({ 
      item: null, 
      equipmentType: 'helmet' as const 
    })),
    rightSlots: Array(5).fill(null).map(() => ({ 
      item: null, 
      equipmentType: 'gloves' as const 
    }))
  },
  secondaryInventory: Array(45).fill(null).map(() => ({ item: null })),
  dragContext: null,
  selectedItem: null,
  tooltip: {
    visible: false,
    x: 0,
    y: 0,
    item: null
  }
};

const inventoryReducer = (state: InventoryState, action: InventoryAction): InventoryState => {
  switch (action.type) {
    case 'INITIALIZE_INVENTORY': {
      const { inventory, items } = action;
      
      const inventorySlots: InventorySlot[] = items.map(item => ({ item }));
      
      switch (inventory) {
        case 'main':
          return {
            ...state,
            mainInventory: inventorySlots
          };
        case 'secondary':
          return {
            ...state,
            secondaryInventory: inventorySlots
          };
        case 'player':
          // Pour l'inventaire du joueur, on pourrait diviser les items entre gauche et droite
          const leftItems = inventorySlots.slice(0, 5).map((slot, index) => ({
            ...slot,
            equipmentType: (['helmet', 'vest', 'gloves', 'shoes', 'weapon'] as const)[index] || 'helmet' as const
          }));
          const rightItems = inventorySlots.slice(5, 10).map((slot, index) => ({
            ...slot,
            equipmentType: (['gloves', 'shoes', 'weapon', 'accessory', 'accessory'] as const)[index] || 'accessory' as const
          }));
          
          return {
            ...state,
            playerInventory: {
              leftSlots: leftItems,
              rightSlots: rightItems
            }
          };
        default:
          return state;
      }
    }

    case 'MOVE_ITEM': {
      const { from, to } = action;
      
      // Obtenir les inventaires source et destination
      const getInventory = (type: InventoryType) => {
        switch (type) {
          case 'main': return state.mainInventory;
          case 'secondary': return state.secondaryInventory;
          case 'player': return [...state.playerInventory.leftSlots, ...state.playerInventory.rightSlots];
          default: return [];
        }
      };

      const sourceInventory = getInventory(from.inventory);
      const targetInventory = getInventory(to.inventory);
      
      if (!sourceInventory[from.index]?.item || from.index === to.index && from.inventory === to.inventory) {
        return state;
      }

      // Créer les nouveaux états des inventaires
      const newState = { ...state };
      
      // Échanger les items
      const sourceItem = sourceInventory[from.index].item;
      const targetItem = targetInventory[to.index]?.item || null;

      if (from.inventory === 'main') {
        newState.mainInventory = [...state.mainInventory];
        newState.mainInventory[from.index] = { item: targetItem };
      } else if (from.inventory === 'secondary') {
        newState.secondaryInventory = [...state.secondaryInventory];
        newState.secondaryInventory[from.index] = { item: targetItem };
      }

      if (to.inventory === 'main') {
        newState.mainInventory = newState.mainInventory || [...state.mainInventory];
        newState.mainInventory[to.index] = { item: sourceItem };
      } else if (to.inventory === 'secondary') {
        newState.secondaryInventory = newState.secondaryInventory || [...state.secondaryInventory];
        newState.secondaryInventory[to.index] = { item: sourceItem };
      }

      return newState;
    }

    case 'START_DRAG':
      return {
        ...state,
        dragContext: action.context
      };

    case 'END_DRAG':
      return {
        ...state,
        dragContext: null
      };

    case 'SELECT_ITEM':
      return {
        ...state,
        selectedItem: action.item
      };

    case 'SHOW_TOOLTIP':
      return {
        ...state,
        tooltip: {
          visible: true,
          x: action.x,
          y: action.y,
          item: action.item
        }
      };

    case 'HIDE_TOOLTIP':
      return {
        ...state,
        tooltip: {
          ...state.tooltip,
          visible: false
        }
      };

    case 'USE_ITEM': {
      // Logique d'utilisation d'item
      const { inventory, index, quantity = 1 } = action;
      
      let targetInventory: InventorySlot[];
      if (inventory === 'main') {
        targetInventory = [...state.mainInventory];
      } else if (inventory === 'secondary') {
        targetInventory = [...state.secondaryInventory];
      } else {
        return state; // Player inventory handling needed
      }

      const slot = targetInventory[index];
      if (!slot.item || slot.item.quantity < quantity) {
        return state;
      }

      // Réduire la quantité ou supprimer l'item
      if (slot.item.quantity > quantity) {
        slot.item = { ...slot.item, quantity: slot.item.quantity - quantity };
      } else {
        slot.item = null;
      }

      return {
        ...state,
        [inventory === 'main' ? 'mainInventory' : 'secondaryInventory']: targetInventory
      };
    }

    case 'SPLIT_STACK': {
      const { inventory, index, quantity } = action;
      
      let targetInventory: InventorySlot[];
      if (inventory === 'main') {
        targetInventory = [...state.mainInventory];
      } else if (inventory === 'secondary') {
        targetInventory = [...state.secondaryInventory];
      } else {
        return state;
      }

      const slot = targetInventory[index];
      if (!slot.item || slot.item.quantity <= quantity) {
        return state;
      }

      // Trouver un slot vide pour diviser la pile
      const emptySlotIndex = targetInventory.findIndex(s => !s.item);
      if (emptySlotIndex === -1) {
        return state; // Pas de slot vide disponible
      }

      // Créer le nouvel item avec la quantité divisée
      const newItem: Item = {
        ...slot.item,
        id: Date.now(), // Nouvel ID temporaire
        quantity: quantity
      };

      // Réduire la quantité de l'item original
      slot.item = { ...slot.item, quantity: slot.item.quantity - quantity };
      
      // Placer le nouvel item dans le slot vide
      targetInventory[emptySlotIndex] = { item: newItem };

      return {
        ...state,
        [inventory === 'main' ? 'mainInventory' : 'secondaryInventory']: targetInventory
      };
    }

    default:
      return state;
  }
};

const InventoryContext = createContext<{
  state: InventoryState;
  dispatch: React.Dispatch<InventoryAction>;
} | null>(null);

export const InventoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(inventoryReducer, initialState);

  return (
    <InventoryContext.Provider value={{ state, dispatch }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};