import { fetchNui } from '../utils/fetchNui';

export const buyItem = async (itemName: string, amount: number) => {
  try {
    const result = await fetchNui('buyItem', { item: itemName, amount });
    return result;
  } catch (error) {
    console.error('Erreur lors de l\'achat:', error);
    throw error;
  }
};