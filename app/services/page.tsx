import { Metadata } from 'next';
import PageTemplate from '../components/templates/PageTemplate';
import ServicesGrid from '../components/organisms/ServicesGrid';
import BtsGallery from '../components/organisms/BtsGallery';

export const metadata: Metadata = {
  title: 'Servicios | Mosayco Studios',
  description: 'Descubre nuestros servicios de producción audiovisual, fotografía y post-producción.',
};

export default function ServicesPage() {
  return (
    <PageTemplate>
      {/* Background wrapper para toda la página de servicios */}
      <div className="relative overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070)',
            }}
          />
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/90"></div>
          
          {/* Film strip pattern overlay */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="h-full w-full" style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 35px,
                #FFD600 35px,
                #FFD600 40px,
                transparent 40px,
                transparent 75px
              ), repeating-linear-gradient(
                90deg,
                transparent,
                transparent 35px,
                #FFD600 35px,
                #FFD600 40px,
                transparent 40px,
                transparent 75px
              )`
            }}></div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <ServicesGrid />
          <BtsGallery />
        </div>
      </div>
    </PageTemplate>
  );
}
