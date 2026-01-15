'use client';

const STATS = [
  { number: '150+', label: 'Proyectos Completados' },
  { number: '50+', label: 'Clientes Satisfechos' },
  { number: '10+', label: 'Años de Experiencia' },
  { number: '25+', label: 'Premios Ganados' },
];

export default function About() {
  return (
    <section id="nosotros" className="py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 text-white leading-tight">
              SOBRE <span className="text-[#FFD600]">NOSOTROS</span>
            </h2>
            <div className="space-y-6 text-white/70 text-base md:text-lg leading-relaxed font-light">
              <p>
                En <span className="text-[#FFD600] font-bold">Mosayco Studios</span>, 
                somos un equipo apasionado de creativos, directores y productores dedicados 
                a crear contenido visual impactante que conecta con las audiencias.
              </p>
              <p>
                Nos especializamos en publicidad audiovisual y fotografía, trabajando con 
                marcas líderes para dar vida a sus historias a través de imágenes poderosas 
                y narrativas cautivadoras.
              </p>
              <p>
                Desde conceptualización hasta post-producción, cada proyecto es una 
                oportunidad para superar expectativas y crear algo memorable.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#reel"
                className="px-10 py-4 bg-[#FFD600] text-black font-bold text-sm uppercase tracking-wide text-center hover:bg-white transition-all duration-300"
              >
                Ver Nuestro Trabajo
              </a>
              <a
                href="#contacto"
                className="px-10 py-4 border-2 border-white text-white font-bold text-sm uppercase tracking-wide text-center hover:bg-white hover:text-black transition-all duration-300"
              >
                Trabajemos Juntos
              </a>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-6">
            {STATS.map((stat, index) => (
              <div
                key={index}
                className="bg-white/[0.02] p-10 text-center hover:bg-[#FFD600] group transition-all duration-500 cursor-default border border-white/5 hover:border-[#FFD600]"
              >
                <div className="text-4xl md:text-5xl font-bold text-white group-hover:text-black transition-colors mb-3">
                  {stat.number}
                </div>
                <div className="text-white/70 group-hover:text-black transition-colors font-bold text-xs uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team values or philosophy - CENTRADO */}
        <div className="grid md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="text-5xl mb-6">💡</div>
            <h3 className="text-xl font-bold mb-3 text-white uppercase tracking-wide">CREATIVIDAD</h3>
            <p className="text-white/60 font-light leading-relaxed">
              Ideas frescas y originales para cada proyecto
            </p>
          </div>
          <div>
            <div className="text-5xl mb-6">⚡</div>
            <h3 className="text-xl font-bold mb-3 text-white uppercase tracking-wide">EXCELENCIA</h3>
            <p className="text-white/60 font-light leading-relaxed">
              Calidad profesional en cada detalle
            </p>
          </div>
          <div>
            <div className="text-5xl mb-6">🤝</div>
            <h3 className="text-xl font-bold mb-3 text-white uppercase tracking-wide">COLABORACIÓN</h3>
            <p className="text-white/60 font-light leading-relaxed">
              Trabajo en equipo con nuestros clientes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
