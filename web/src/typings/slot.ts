import { Item } from "./Item";

export interface Slot {
    item?: Item;
    count: number;
    weight: number;
    slot: number;
    name?: string;
    inventory: string;
  }