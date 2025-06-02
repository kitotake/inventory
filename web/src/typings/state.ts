import { Inventory } from "./inventory";
import { Item } from "./Item";
import { Slot } from "./slot";

export interface InventoryState {
    leftInventory: Inventory;
    rightInventory: Inventory;
    clothingInventory: Slot[];
    itemsList: Record<string, Item>;
    hotbar: Record<number, Slot>;
    isBusy: boolean;
    shiftPressed: boolean;
    leftWeight: number;
    rightWeight: number;
  }
