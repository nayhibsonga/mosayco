interface ProjectShowcase {
  id: number;
  title: string;
  client: string;
  director: string;
  image: string;
  category: string;
}

const SHOWCASE_PROJECTS: ProjectShowcase[] = [
  {
    id: 1,
    title: 'Campaña Institucional 2024',
    client: 'Banco Popular',
    director: 'Kelvin Muñoz',
    category: 'Comercial',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071',
  },
  {
    id: 2,
    title: 'Video Corporativo',
    client: 'Grupo Universal',
    director: 'Nilka Pichardo',
    category: 'Corporativo',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070',
  },
  {
    id: 3,
    title: 'Lanzamiento de Producto',
    client: 'Tech Company',
    director: 'Manuel Ogando',
    category: 'Producto',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2064',
  },
  {
    id: 4,
    title: 'Brand Film',
    client: 'Fashion Brand',
    director: 'Nilka Pichardo',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2088',
  },
  {
    id: 5,
    title: 'Documental',
    client: 'Cultural Project',
    director: 'Kelvin Muñoz',
    category: 'Documental',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059',
  },
];

export default function Showreel() {
  return (
    <section id="showreel" className="bg-black">
      {SHOWCASE_PROJECTS.map((project, index) => (
        <div
          key={project.id}
          className="relative h-screen w-full group cursor-pointer"
        >
          {/* Background Image/Video */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url(${project.image})`,
              }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/50" />
            </div>
          </div>

          {/* Project Info - Top Left */}
          <div className="absolute top-8 left-8 z-10">
            <p className="text-[#FFD600] text-xs font-bold tracking-wider uppercase mb-2">
              {project.category}
            </p>
            <h3 className="text-white text-sm font-light mb-1 tracking-wide">
              {project.title}
            </h3>
            <p className="text-white/60 text-xs font-light tracking-wide">
              Cliente: {project.client}
            </p>
          </div>

          {/* Director Info - Top Right */}
          <div className="absolute top-8 right-8 z-10 text-right">
            <p className="text-white/60 text-xs font-light mb-1 tracking-wide">
              Director
            </p>
            <p className="text-white text-sm font-light tracking-wide">
              {project.director}
            </p>
          </div>

          {/* Play/View Button - Center */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <button className="w-20 h-20 border-2 border-[#FFD600] rounded-full flex items-center justify-center hover:bg-[#FFD600] transition-all duration-300 group">
              <svg 
                className="w-8 h-8 text-[#FFD600] group-hover:text-black transition-colors ml-1" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
          </div>

          {/* Project Number - Bottom Left */}
          <div className="absolute bottom-8 left-8 z-10">
            <span className="text-white/40 text-xs font-light tracking-wider">
              {String(project.id).padStart(2, '0')} / {String(SHOWCASE_PROJECTS.length).padStart(2, '0')}
            </span>
          </div>

          {/* View Project Link - Bottom Right */}
          <div className="absolute bottom-8 right-8 z-10">
            <a 
              href="#" 
              className="text-[#FFD600] text-xs font-bold tracking-wider uppercase hover:text-white transition-colors flex items-center gap-2"
            >
              Ver Proyecto
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      ))}

      {/* View All Projects CTA */}
      <div id="contacto" className="min-h-screen flex items-center justify-center bg-black px-6">
        <div className="max-w-4xl w-full text-center">
          <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            ¿TIENES UN <span className="text-[#FFD600]">PROYECTO</span>?
          </h3>
          <p className="text-white/70 text-lg mb-12 font-light">
            Contáctanos y hagamos algo extraordinario juntos
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <a
              href="mailto:info@mosayco.com"
              className="px-14 py-6 bg-[#FFD600] text-black font-bold text-sm uppercase tracking-wider hover:bg-white transition-all duration-300 hover:scale-105 text-center"
            >
              Enviar Email
            </a>
            <a
              href="tel:+18091234567"
              className="px-14 py-6 border-2 border-white text-white font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 text-center"
            >
              Llamar
            </a>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-10 text-left md:text-center">
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider mb-3 font-bold">Email</p>
              <a href="mailto:info@mosayco.com" className="text-white hover:text-[#FFD600] transition-colors font-light">
                info@mosayco.com
              </a>
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider mb-3 font-bold">Teléfono</p>
              <a href="tel:+18091234567" className="text-white hover:text-[#FFD600] transition-colors font-light">
                +1 (809) 123-4567
              </a>
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider mb-3 font-bold">Ubicación</p>
              <p className="text-white font-light">Santo Domingo, RD</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
