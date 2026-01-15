'use client';

'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-[1920px] mx-auto px-8 lg:px-16 xl:px-24 py-16">
        {/* Logo & Description */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#FFD600] rounded-full flex items-center justify-center">
              <div className="w-3 h-7 bg-black rounded-full"></div>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              MOSAYCO <span className="text-[#FFD600]">STUDIOS</span>
            </span>
          </div>
          <p className="text-white/50 text-sm font-light tracking-wider">
            Film & Post Production
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 justify-center mb-12">
          <a
            href="#"
            className="w-14 h-14 border border-white/20 flex items-center justify-center hover:bg-[#FFD600] hover:border-[#FFD600] hover:text-black transition-all duration-300 text-sm font-bold tracking-wider"
            aria-label="Instagram"
          >
            IG
          </a>
          <a
            href="#"
            className="w-14 h-14 border border-white/20 flex items-center justify-center hover:bg-[#FFD600] hover:border-[#FFD600] hover:text-black transition-all duration-300 text-sm font-bold tracking-wider"
            aria-label="Vimeo"
          >
            VI
          </a>
          <a
            href="#"
            className="w-14 h-14 border border-white/20 flex items-center justify-center hover:bg-[#FFD600] hover:border-[#FFD600] hover:text-black transition-all duration-300 text-sm font-bold tracking-wider"
            aria-label="LinkedIn"
          >
            LI
          </a>
        </div>

        {/* Copyright */}
        <p className="text-center text-white/40 text-xs font-light tracking-wide">
          © {new Date().getFullYear()} Mosayco Studios. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
