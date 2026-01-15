'use client';

import { CarouselProps } from './types';
import { useCarousel } from './useCarousel';
import { NavigationButton } from '../../atoms/NavigationButton';
import { Indicators } from '../../atoms/Indicators';
import { Thumbnails } from '../../molecules/Thumbnails';

// Main Carousel Component - Open/Closed Principle
export const Carousel = ({
  items,
  autoPlay = false,
  autoPlayInterval = 5000,
  showThumbnails = true,
  showIndicators = true,
  className = '',
}: CarouselProps) => {
  const { currentIndex, goToNext, goToPrevious, goToSlide } = useCarousel(
    items.length,
    autoPlay,
    autoPlayInterval
  );

  if (items.length === 0) {
    return (
      <div className="flex items-center justify-center p-12 bg-white/5">
        <p className="text-white/60">No items to display</p>
      </div>
    );
  }

  const currentItem = items[currentIndex];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Main Display */}
      <div className="relative aspect-video bg-white/5">
        {/* Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-500"
          style={{
            backgroundImage: `url(${currentItem.image})`,
          }}
        />
        
        {/* Overlay for text readability */}
        {(currentItem.title || currentItem.description) && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        )}

        {/* Navigation Buttons */}
        <div className="absolute inset-0 flex items-center justify-between p-4">
          <NavigationButton direction="left" onClick={goToPrevious} />
          <NavigationButton direction="right" onClick={goToNext} />
        </div>

        {/* Content */}
        {(currentItem.title || currentItem.description) && (
          <div className="absolute bottom-0 left-0 right-0 p-8">
            {currentItem.title && (
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {currentItem.title}
              </h3>
            )}
            {currentItem.description && (
              <p className="text-white/80 text-sm md:text-base">
                {currentItem.description}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {showThumbnails && items.length > 1 && (
        <Thumbnails
          items={items}
          currentIndex={currentIndex}
          onSelect={goToSlide}
        />
      )}

      {/* Indicators */}
      {showIndicators && items.length > 1 && !showThumbnails && (
        <Indicators
          count={items.length}
          currentIndex={currentIndex}
          onSelect={goToSlide}
          className="mt-6"
        />
      )}

      {/* Counter */}
      <div className="text-center">
        <p className="text-white/60 text-sm font-semibold tracking-widest uppercase">
          {currentIndex + 1} / {items.length}
        </p>
      </div>
    </div>
  );
};
