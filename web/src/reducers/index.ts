import { InventoryState } from '../typings/state';
import { setupInventory } from '../reducers/setupInventory';
import { moveSlots } from '../reducers/moveSlots';
import { swapSlots } from '../reducers/swapSlots';
import { stackSlots } from '../reducers/stackSlots';
import { refreshSlots } from '../reducers/refreshSlots';

export interface Action {
  type: string;
  payload?: any;
}

export const inventoryReducer = (state: InventoryState, action: Action): InventoryState => {
  switch (action.type) {
    case 'SETUP_INVENTORY':
      return setupInventory(state, action.payload);
    case 'MOVE_SLOTS':
      return moveSlots(state, action.payload);
    case 'SWAP_SLOTS':
      return swapSlots(state, action.payload);
    case 'STACK_SLOTS':
      return stackSlots(state, action.payload);
    case 'REFRESH_SLOTS':
      return refreshSlots(state, action.payload);
    default:
      return state;
  }
};