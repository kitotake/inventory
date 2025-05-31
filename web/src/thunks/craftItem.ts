export const craftItem = async (recipe: string, amount: number) => {
    try {
      const result = await fetchNui('craftItem', { recipe, amount });
      return result;
    } catch (error) {
      console.error('Erreur lors du craft:', error);
      throw error;
    }
  };