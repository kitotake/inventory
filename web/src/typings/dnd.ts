import { Item } from "./Item";

export interface DragItem {
    inventory: string;
    slot: number;
    item?: Item;
  }
  
  export interface DropResult {
    inventory: string;
    slot: number;
  }