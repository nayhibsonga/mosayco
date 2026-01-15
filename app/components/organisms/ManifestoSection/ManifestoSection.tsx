export default function ManifestoSection() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-black via-[#1a1a1a] to-black">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071')] bg-cover bg-center opacity-10" />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 text-center">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-12 tracking-tight">
          VIDEO MANIFESTO
        </h2>
        <h3 className="text-3xl md:text-5xl font-bold text-[#FFD600] mb-16 tracking-tight">
          MOSAYCO
        </h3>

        {/* Video Player Placeholder */}
        <div className="relative aspect-video bg-gradient-to-br from-[#FFD600]/20 to-black border-2 border-[#FFD600] overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Play Button */}
            <div className="w-24 h-24 rounded-full bg-[#FFD600] flex items-center justify-center transition-all duration-300 group-hover:scale-110">
              <svg 
                className="w-10 h-10 text-black ml-2" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          
          {/* Placeholder text */}
          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-white/60 text-sm uppercase tracking-widest">
              Nuestro manifiesto creativo
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="mt-12 text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto">
          Creemos en la co-creación como el camino hacia la excelencia audiovisual. 
          Trabajamos mano a mano con nuestros clientes para dar vida a historias únicas.
        </p>
      </div>
    </section>
  );
}
