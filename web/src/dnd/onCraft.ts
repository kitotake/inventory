export const onCraft = async (recipe: string, amount: number) => {
    try {
      await fetchNui('craftItem', { recipe, amount });
    } catch (error) {
      console.error('Erreur lors du craft:', error);
    }
  };