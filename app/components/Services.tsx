'use client';

const SERVICES = [
  {
    title: 'PRODUCCIÓN AUDIOVISUAL',
    description: 'Comerciales, videos corporativos, documentales y contenido para redes sociales.',
    icon: '🎬',
  },
  {
    title: 'FOTOGRAFÍA PUBLICITARIA',
    description: 'Fotografía de producto, moda, arquitectura y eventos corporativos.',
    icon: '📸',
  },
  {
    title: 'POST-PRODUCCIÓN',
    description: 'Edición, color grading, motion graphics y efectos visuales.',
    icon: '✂️',
  },
  {
    title: 'DIRECCIÓN CREATIVA',
    description: 'Conceptualización, storyboarding y dirección de arte para tus campañas.',
    icon: '🎨',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header - CENTRADO */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight">
            NUESTROS <span className="text-[#FFD600]">SERVICIOS</span>
          </h2>
          <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Soluciones integrales de producción audiovisual y fotografía para tu marca.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white/[0.02] p-10 lg:p-12 hover:bg-[#FFD600] transition-all duration-500 cursor-pointer border border-white/5 hover:border-[#FFD600]"
            >
              {/* Icon */}
              <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-black transition-colors duration-300 tracking-tight">
                {service.title}
              </h3>
              <p className="text-white/70 group-hover:text-black/80 transition-colors duration-300 leading-relaxed font-light text-base">
                {service.description}
              </p>

              {/* Hover arrow */}
              <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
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
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* CTA - CENTRADO */}
        <div className="text-center">
          <p className="text-white/70 mb-8 text-lg font-light">
            ¿Tienes un proyecto en mente?
          </p>
          <a
            href="#contacto"
            className="inline-block px-12 py-4 bg-[#FFD600] text-black font-bold text-sm uppercase tracking-wide hover:bg-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl shadow-[#FFD600]/40"
          >
            Hablemos de tu Proyecto
          </a>
        </div>
      </div>
    </section>
  );
}
