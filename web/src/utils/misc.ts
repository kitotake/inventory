export const isEnvBrowser = (): boolean => !(window as any).invokeNative;

export const formatWeight = (weight: number): string => {
  return (weight / 1000).toFixed(2);
};

export const canMoveItem = (
  item: Item,
  fromInventory: Inventory,
  toInventory: Inventory,
  count: number
): boolean => {
  const itemWeight = item.weight * count;
  return toInventory.weight + itemWeight <= toInventory.maxWeight;
};