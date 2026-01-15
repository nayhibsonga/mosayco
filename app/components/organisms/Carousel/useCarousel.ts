import { useState, useEffect, useCallback } from 'react';

// Custom hook for carousel logic - Separation of Concerns
export const useCarousel = (itemsCount: number, autoPlay = false, interval = 5000) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % itemsCount);
  }, [itemsCount]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + itemsCount) % itemsCount);
  }, [itemsCount]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || itemsCount === 0) return;

    const timer = setInterval(goToNext, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, goToNext, itemsCount]);

  return {
    currentIndex,
    goToNext,
    goToPrevious,
    goToSlide,
  };
};
