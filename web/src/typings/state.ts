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