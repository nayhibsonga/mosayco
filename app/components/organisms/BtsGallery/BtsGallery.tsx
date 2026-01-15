'use client';

import { Carousel, CarouselItem } from '../Carousel';

const BTS_GALLERY: CarouselItem[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059',
    title: 'Behind the Scenes - Producción Comercial',
    description: 'Set de grabación para campaña institucional 2024',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070',
    title: 'Equipo en Acción',
    description: 'Nuestro equipo trabajando en una sesión de fotografía de producto',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070',
    title: 'Post-Producción',
    description: 'Proceso de color grading en nuestro estudio',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070',
    title: 'Dirección de Arte',
    description: 'Planificación creativa para nuevo proyecto',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2062',
    title: 'Grabación Musical',
    description: 'Sesión de grabación para video musical',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070',
    title: 'Fotografía de Evento',
    description: 'Cobertura profesional de eventos corporativos',
  },
];

export default function BtsGallery() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
            CARRUSEL GALERÍA
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-[#FFD600] mb-8 tracking-tight">
            DE VIDEOS E IMÁGENES BTS
          </h3>
          <p className="text-white/60 text-lg md:text-xl font-light max-w-3xl mx-auto">
            Un vistazo detrás de cámaras de nuestros proyectos
          </p>
        </div>

        {/* Carousel */}
        <Carousel
          items={BTS_GALLERY}
          autoPlay={true}
          autoPlayInterval={5000}
          showThumbnails={true}
          showIndicators={false}
        />
      </div>
    </section>
  );
}
