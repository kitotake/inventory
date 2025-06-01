import { InventoryState } from '../typings/state';

export const setupInventory = (state: InventoryState, payload: any): InventoryState => {
  return {
    ...state,
    leftInventory: payload.leftInventory,
    rightInventory: payload.rightInventory,
    itemsList: payload.itemsList,
    hotbar: payload.hotbar
  };
};