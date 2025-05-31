import { useEffect, useState, RefObject } from 'react';

export const useIntersection = (
  element: RefObject<Element>,
  rootMargin: string = '0px'
): boolean => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin }
    );

    element.current && observer.observe(element.current);

    return () => observer.disconnect();
  }, [element, rootMargin]);

  return isVisible;
};