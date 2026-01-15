import { CarouselItem } from '../organisms/Carousel/types';

interface ThumbnailsProps {
  items: CarouselItem[];
  currentIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}

export const Thumbnails = ({ items, currentIndex, onSelect, className = '' }: ThumbnailsProps) => {
  return (
    <div className={`grid grid-cols-6 gap-2 ${className}`}>
      {items.map((item, index) => (
        <button
          key={item.id}
          onClick={() => onSelect(index)}
          className={`relative aspect-video overflow-hidden transition-all duration-300 ${
            index === currentIndex
              ? 'ring-2 ring-[#FFD600] scale-105'
              : 'ring-1 ring-white/20 hover:ring-white/40'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${item.image})`,
            }}
          />
          <div className={`absolute inset-0 ${
            index === currentIndex ? 'bg-black/20' : 'bg-black/50'
          }`} />
        </button>
      ))}
    </div>
  );
};
