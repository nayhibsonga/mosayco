'use client';

import { useState } from 'react';

interface GalleryItem {
  id: number;
  type: 'video' | 'image';
  thumbnail: string;
  title: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059',
    title: 'Behind the Scenes - Documental',
  },
  {
    id: 2,
    type: 'image',
    thumbnail: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070',
    title: 'Set de Grabación',
  },
  {
    id: 3,
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070',
    title: 'Proceso Creativo',
  },
  {
    id: 4,
    type: 'image',
    thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070',
    title: 'Equipo en Acción',
  },
  {
    id: 5,
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2062',
    title: 'Producción Musical',
  },
  {
    id: 6,
    type: 'image',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070',
    title: 'Sesión de Fotos',
  },
];

export default function GalleryCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-[#1a1a1a] to-black py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
            CARRUSEL GALERÍA
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-[#FFD600] mb-8 tracking-tight">
            DE VIDEOS E IMÁGENES BTS
          </h3>
          <p className="text-white/70 text-lg md:text-xl font-light max-w-3xl mx-auto">
            Un vistazo detrás de cámaras de nuestros proyectos
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Main Display */}
          <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#FFD600]/10 to-black border-2 border-[#FFD600]">
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-500"
              style={{
                backgroundImage: `url(${GALLERY_ITEMS[currentIndex].thumbnail})`,
              }}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Video indicator */}
            {GALLERY_ITEMS[currentIndex].type === 'video' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-[#FFD600]/90 flex items-center justify-center">
                  <svg 
                    className="w-10 h-10 text-black ml-2" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            )}

            {/* Title */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent">
              <h4 className="text-2xl md:text-3xl font-bold text-white">
                {GALLERY_ITEMS[currentIndex].title}
              </h4>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#FFD600] flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110"
              aria-label="Previous"
            >
              <svg 
                className="w-6 h-6 text-black" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#FFD600] flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110"
              aria-label="Next"
            >
              <svg 
                className="w-6 h-6 text-black" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Thumbnails */}
          <div className="mt-8 grid grid-cols-6 gap-4">
            {GALLERY_ITEMS.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(index)}
                className={`relative aspect-video overflow-hidden transition-all duration-300 ${
                  index === currentIndex
                    ? 'ring-4 ring-[#FFD600] scale-105'
                    : 'ring-1 ring-white/20 hover:ring-white/40'
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${item.thumbnail})`,
                  }}
                />
                <div className={`absolute inset-0 ${
                  index === currentIndex ? 'bg-black/20' : 'bg-black/50'
                }`} />
                
                {/* Video icon */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-[#FFD600]/90 flex items-center justify-center">
                      <svg 
                        className="w-3 h-3 text-black ml-0.5" 
                        fill="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Counter */}
          <div className="mt-8 text-center">
            <p className="text-white/60 text-sm font-semibold tracking-widest uppercase">
              {currentIndex + 1} / {GALLERY_ITEMS.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
