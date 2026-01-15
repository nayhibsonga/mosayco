interface ReelProject {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
}

const REEL_PROJECTS: ReelProject[] = [
  {
    id: 1,
    title: 'Campaña Institucional 2024',
    category: 'Comercial',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071',
  },
  {
    id: 2,
    title: 'Lanzamiento de Producto',
    category: 'Producto',
    thumbnail: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2064',
  },
  {
    id: 3,
    title: 'Brand Film',
    category: 'Branding',
    thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2088',
  },
  {
    id: 4,
    title: 'Video Corporativo',
    category: 'Corporativo',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070',
  },
];

export default function ReelSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black py-32">
      {/* Content */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
            VIDEO REEL
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-[#FFD600] mb-8 tracking-tight">
            PROYECTOS CLAVE
          </h3>
          <p className="text-white/70 text-lg md:text-xl font-light max-w-3xl mx-auto">
            Una selección de nuestros trabajos más representativos
          </p>
        </div>

        {/* Grid of video thumbnails */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REEL_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group relative aspect-video overflow-hidden bg-gradient-to-br from-[#FFD600]/10 to-black border border-white/10 cursor-pointer"
            >
              {/* Thumbnail */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${project.thumbnail})`,
                }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />

              {/* Play button on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-20 h-20 rounded-full bg-[#FFD600] flex items-center justify-center">
                  <svg 
                    className="w-8 h-8 text-black ml-1" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                <span className="inline-block px-3 py-1 bg-[#FFD600] text-black text-xs font-bold uppercase tracking-wider mb-3">
                  {project.category}
                </span>
                <h4 className="text-xl font-bold text-white">{project.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
