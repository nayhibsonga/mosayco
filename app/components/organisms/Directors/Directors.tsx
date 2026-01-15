'use client';

interface Director {
  id: number;
  name: string;
  specialty: string;
  image: string;
  reel?: string;
}

const DIRECTORS: Director[] = [
  {
    id: 1,
    name: 'DIRECTOR 1',
    specialty: 'Comerciales & Branding',
    image: '/director-1.jpg',
  },
  {
    id: 2,
    name: 'DIRECTOR 2',
    specialty: 'Documentales & Corporativo',
    image: '/director-2.jpg',
  },
  {
    id: 3,
    name: 'DIRECTOR 3',
    specialty: 'Video Musical & Arte',
    image: '/director-3.jpg',
  },
  {
    id: 4,
    name: 'DIRECTOR 4',
    specialty: 'Fotografía & Producto',
    image: '/director-4.jpg',
  },
];

export default function Directors() {
  return (
    <section id="directores" className="py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header - CENTRADO */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight">
            NUESTROS <span className="text-[#FFD600]">DIRECTORES</span>
          </h2>
          <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Un equipo de creativos apasionados por contar historias visuales únicas.
          </p>
        </div>

        {/* Directors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIRECTORS.map((director) => (
            <div
              key={director.id}
              className="group relative aspect-[3/4] bg-[#0a0a0a] overflow-hidden cursor-pointer border border-white/5 hover:border-[#FFD600] transition-all duration-500"
            >
              {/* Placeholder for director photo */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFD600]/10 to-black flex items-center justify-center">
                <div className="text-6xl font-bold text-white/10">
                  {director.name[director.name.length - 1]}
                </div>
              </div>

              {/* Info overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold mb-2 text-white transform transition-all duration-300">
                  {director.name}
                </h3>
                <p className="text-[#FFD600] text-xs font-bold mb-6 tracking-widest uppercase transform transition-all duration-300">
                  {director.specialty}
                </p>
                
                <div className="flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <button className="px-4 py-2.5 bg-[#FFD600] text-black text-xs font-bold hover:bg-white transition-all duration-300 uppercase tracking-wide">
                    Ver Reel
                  </button>
                  <button className="px-4 py-2.5 border-2 border-white text-white text-xs font-bold hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-wide">
                    Proyectos
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
