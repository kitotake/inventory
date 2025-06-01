import { Inventory } from "./inventory";
import { Item } from "./Item";
import { Slot } from "./slot";

export interface InventoryState {
    leftInventory: Inventory;
    rightInventory: Inventory;
    itemsList: Record<string, Item>;
    hotbar: Record<number, Slot>;
    isBusy: boolean;
    shiftPressed: boolean;
    leftWeight: number;
    rightWeight: number;
  }
