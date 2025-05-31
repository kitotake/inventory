export const onUse = async (slot: number, inventory: string) => {
    try {
      await fetchNui('useItem', { slot, inventory });
    } catch (error) {
      console.error('Erreur lors de l\'utilisation:', error);
    }
  };