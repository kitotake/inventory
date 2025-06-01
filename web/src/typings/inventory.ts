import { Slot } from "./slot";

export interface Inventory {
    type: string;
    slots: number;
    name: string;
    label: string;
    weight: number;
    maxWeight: number;
    items: Record<number, Slot>;
  }