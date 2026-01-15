import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import ManifestoSection from '../components/ManifestoSection';
import ReelSection from '../components/ReelSection';
import GalleryCarousel from '../components/GalleryCarousel';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Co-Creation | Mosayco Studios',
  description: 'Descubre nuestro manifiesto, proyectos clave y el detrás de cámaras de nuestro trabajo creativo.',
};

export default function CoCreationPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="pt-24">
        <ManifestoSection />
        <ReelSection />
        <GalleryCarousel />
      </main>
      <Footer />
    </div>
  );
}
