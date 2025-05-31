import { useState, useCallback } from 'react';

export const useQueue = <T>() => {
  const [queue, setQueue] = useState<T[]>([]);

  const enqueue = useCallback((item: T) => {
    setQueue(prev => [...prev, item]);
  }, []);

  const dequeue = useCallback(() => {
    setQueue(prev => prev.slice(1));
    return queue[0];
  }, [queue]);

  const clear = useCallback(() => {
    setQueue([]);
  }, []);

  return { queue, enqueue, dequeue, clear };
};