export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video/Image background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2070)',
            opacity: 0.35
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col">
        {/* Top padding for navbar */}
        <div className="flex-1 flex items-center justify-center px-6 lg:px-12">
          <div className="text-center max-w-5xl">
            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <div className="w-20 h-20 bg-[#FFD600] rounded-full flex items-center justify-center">
                <div className="w-5 h-14 bg-black rounded-full"></div>
              </div>
            </div>

            {/* Main title */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6">
              MOSAYCO
            </h1>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-[#FFD600] mb-8">
              STUDIOS
            </h2>

            {/* Tagline */}
            <p className="text-lg md:text-xl text-white/80 tracking-widest uppercase">
              Film & Post
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="pb-12 flex justify-center">
          <a href="#showreel" className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-white/60 rounded-full" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
