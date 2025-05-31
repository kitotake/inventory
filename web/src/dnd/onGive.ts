export const onGive = async (slot: number, inventory: string) => {
    try {
      await fetchNui('giveItem', { slot, inventory });
    } catch (error) {
      console.error('Erreur lors du don:', error);
    }
  };