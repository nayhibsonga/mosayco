interface Project {
  id: number;
  title: string;
  client: string;
  category: string;
  image: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Campaña Institucional',
    client: 'Banco Popular',
    category: 'Comercial',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071',
  },
  {
    id: 2,
    title: 'Video Corporativo',
    client: 'Grupo Universal',
    category: 'Corporativo',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070',
  },
  {
    id: 3,
    title: 'Lanzamiento de Producto',
    client: 'Tech Company',
    category: 'Producto',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2064',
  },
  {
    id: 4,
    title: 'Brand Film',
    client: 'Fashion Brand',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2088',
  },
  {
    id: 5,
    title: 'Documental Cultural',
    client: 'Cultural Project',
    category: 'Documental',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059',
  },
  {
    id: 6,
    title: 'Spot Publicitario',
    client: 'Retail Chain',
    category: 'Comercial',
    image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070',
  },
  {
    id: 7,
    title: 'Video Musical',
    client: 'Artista Local',
    category: 'Musical',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070',
  },
  {
    id: 8,
    title: 'Campaña Digital',
    client: 'Startup Tech',
    category: 'Digital',
    image: 'https://images.unsplash.com/photo-1551817958-11e0f7bbbc4b?q=80&w=2071',
  },
];

export default function ProjectsGrid() {
  return (
    <section id="proyectos" className="py-32 bg-black">
      <div className="max-w-[1920px] mx-auto px-8 lg:px-16 xl:px-24">
        {/* Header */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            PROYECTOS
          </h2>
          <p className="text-white/60 text-lg font-light tracking-wide max-w-2xl mx-auto">
            Nuestro trabajo reciente en publicidad audiovisual y fotografía
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <a
              key={project.id}
              href="#"
              className="group relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#FFD600]/10 via-[#1a1a1a] to-black"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${project.image})`,
                }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                {/* Category tag */}
                <span className="inline-block self-start px-4 py-1.5 bg-[#FFD600] text-black text-xs font-bold uppercase tracking-wider mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {project.category}
                </span>

                {/* Project info */}
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-white/70 text-sm tracking-wide font-light">
                    {project.client}
                  </p>
                </div>

                {/* Arrow icon */}
                <div className="absolute bottom-8 right-8 w-12 h-12 border-2 border-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:border-[#FFD600] group-hover:bg-[#FFD600]/10">
                  <svg 
                    className="w-5 h-5 text-white group-hover:text-[#FFD600] transition-colors"
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>

              {/* Border effect on hover */}
              <div className="absolute inset-0 border-2 border-[#FFD600] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </a>
          ))}
        </div>

        {/* Load More Button */}
        <div className="mt-20 text-center">
          <button className="px-14 py-6 border-2 border-white text-white font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 active:scale-95">
            Ver Más Proyectos
          </button>
        </div>
      </div>
    </section>
  );
}
