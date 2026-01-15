interface NavigationButtonProps {
  direction: 'left' | 'right';
  onClick: () => void;
  className?: string;
}

export const NavigationButton = ({ direction, onClick, className = '' }: NavigationButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`w-12 h-12 bg-[#FFD600] hover:bg-white flex items-center justify-center transition-colors duration-300 ${className}`}
      aria-label={direction === 'left' ? 'Previous' : 'Next'}
    >
      <svg 
        className="w-6 h-6 text-black" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d={direction === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} 
        />
      </svg>
    </button>
  );
};
