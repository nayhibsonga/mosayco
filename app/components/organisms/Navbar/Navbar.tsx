'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1920px] mx-auto px-8 lg:px-16 xl:px-24">
        <div className="flex items-center justify-center h-24">
          <div className="flex items-center justify-between w-full max-w-7xl">
            {/* Left Menu Items */}
            <div className="hidden md:flex items-center gap-10 flex-[2] justify-center">
              <Link
                href="/co-creation"
                className={`px-8 py-2 text-sm font-semibold transition-colors tracking-wide ${
                  isActive('/co-creation') ? 'text-[#FFD600]' : 'text-white hover:text-[#FFD600]'
                }`}
              >
                CO-CREATION
              </Link>
              <Link
                href="/projects"
                className={`px-8 py-2 text-sm font-semibold transition-colors tracking-wide ${
                  isActive('/projects') ? 'text-[#FFD600]' : 'text-white hover:text-[#FFD600]'
                }`}
              >
                PROJECTS
              </Link>
            </div>

            {/* Logo - Center */}
            <Link href="/" className="group flex-shrink-0 mx-16">
              <div className="w-12 h-12 bg-[#FFD600] rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <div className="w-2.5 h-7 bg-black rounded-full"></div>
              </div>
            </Link>

            {/* Right Menu Items */}
            <div className="hidden md:flex items-center gap-10 flex-[2] justify-center">
              <Link
                href="/services"
                className={`px-8 py-2 text-sm font-semibold transition-colors tracking-wide ${
                  isActive('/services') ? 'text-[#FFD600]' : 'text-white hover:text-[#FFD600]'
                }`}
              >
                SERVICES
              </Link>
              <Link
                href="/contact"
                className="px-8 py-2 bg-[#FFD600] text-black font-bold text-sm hover:bg-white transition-all tracking-wide"
              >
                CONTACT
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 ml-auto"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-white transition-all ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white transition-all ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white transition-all ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-black/98 backdrop-blur-lg transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen border-t border-[#FFD600]/20' : 'max-h-0'
        }`}
      >
        <div className="px-8 py-8 flex flex-col gap-6">
          <Link
            href="/co-creation"
            className={`text-lg font-bold transition-colors tracking-wide ${
              isActive('/co-creation') ? 'text-[#FFD600]' : 'text-white hover:text-[#FFD600]'
            }`}
            onClick={() => setMenuOpen(false)}
          >
            CO-CREATION
          </Link>
          <Link
            href="/projects"
            className={`text-lg font-bold transition-colors tracking-wide ${
              isActive('/projects') ? 'text-[#FFD600]' : 'text-white hover:text-[#FFD600]'
            }`}
            onClick={() => setMenuOpen(false)}
          >
            PROJECTS
          </Link>
          <Link
            href="/services"
            className={`text-lg font-bold transition-colors tracking-wide ${
              isActive('/services') ? 'text-[#FFD600]' : 'text-white hover:text-[#FFD600]'
            }`}
            onClick={() => setMenuOpen(false)}
          >
            SERVICES
          </Link>
          <Link
            href="/contact"
            className="px-12 py-6 bg-[#FFD600] text-black font-bold text-center hover:bg-white transition-colors tracking-wide"
            onClick={() => setMenuOpen(false)}
          >
            CONTACT
          </Link>
        </div>
      </div>
    </nav>
  );
}
