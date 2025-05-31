export const onBuy = async (itemName: string, amount: number) => {
    try {
      await fetchNui('buyItem', { item: itemName, amount });
    } catch (error) {
      console.error('Erreur lors de l\'achat:', error);
    }
  };