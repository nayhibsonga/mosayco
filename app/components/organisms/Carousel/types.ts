// Types for the Carousel - Single Responsibility
export interface CarouselItem {
  id: number;
  image: string;
  title?: string;
  description?: string;
}

export interface CarouselProps {
  items: CarouselItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showThumbnails?: boolean;
  showIndicators?: boolean;
  className?: string;
}

export interface CarouselControls {
  currentIndex: number;
  goToNext: () => void;
  goToPrevious: () => void;
  goToSlide: (index: number) => void;
}
