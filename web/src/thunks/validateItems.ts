export const validateItems = async (items: any[]) => {
    try {
      const result = await fetchNui('validateItems', { items });
      return result;
    } catch (error) {
      console.error('Erreur lors de la validation:', error);
      throw error;
    }
  };