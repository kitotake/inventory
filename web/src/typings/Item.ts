export interface Item {
  name: string;
  label: string;
  weight: number;
  count: number;
  type: 'item_standard' | 'item_weapon' | 'item_account';
  useable: boolean;
  rare: boolean;
  canRemove: boolean;
  image?: string;
  description?: string;
  metadata?: Record<string, any>;
  durability?: number;
  maxDurability?: number;
}
