interface IndicatorsProps {
  count: number;
  currentIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}

export const Indicators = ({ count, currentIndex, onSelect, className = '' }: IndicatorsProps) => {
  return (
    <div className={`flex justify-center gap-2 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          className={`h-1 transition-all duration-300 ${
            index === currentIndex
              ? 'w-12 bg-[#FFD600]'
              : 'w-8 bg-white/30 hover:bg-white/50'
          }`}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
};
