interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

const SERVICES: Service[] = [
  {
    id: 1,
    title: 'PRODUCCIÓN AUDIOVISUAL',
    description: 'Creamos contenido audiovisual de alta calidad para marcas, eventos y campañas publicitarias.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071',
  },
  {
    id: 2,
    title: 'FOTOGRAFÍA COMERCIAL',
    description: 'Sesiones fotográficas profesionales para productos, retratos corporativos y eventos.',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070',
  },
  {
    id: 3,
    title: 'POST-PRODUCCIÓN',
    description: 'Edición, color grading, efectos visuales y diseño de sonido para elevar tu contenido.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070',
  },
  {
    id: 4,
    title: 'DIRECCIÓN CREATIVA',
    description: 'Desarrollamos conceptos creativos únicos que conectan con tu audiencia.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059',
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
            NUESTROS
          </h1>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#FFD600] mb-8 tracking-tight">
            SERVICIOS
          </h2>
          <p className="text-white/60 text-lg md:text-xl font-light max-w-3xl mx-auto">
            Soluciones integrales para todas tus necesidades audiovisuales
          </p>
        </div>

        {/* Services Grid 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group relative aspect-[4/3] overflow-hidden bg-white/5"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${service.image})`,
                }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/70 group-hover:bg-black/50 transition-colors duration-500" />

              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center p-12 text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-white/80 text-sm md:text-base max-w-md leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {service.description}
                </p>
                
                {/* Hover indicator */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-16 h-px bg-[#FFD600] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
