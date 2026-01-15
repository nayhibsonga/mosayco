import { Metadata } from 'next';
import PageTemplate from '../components/templates/PageTemplate';
import ManifestoSection from '../components/organisms/ManifestoSection';
import ReelSection from '../components/organisms/ReelSection';
import GalleryCarousel from '../components/organisms/GalleryCarousel';

export const metadata: Metadata = {
  title: 'Co-Creation | Mosayco Studios',
  description: 'Descubre nuestro manifiesto, proyectos clave y el detrás de cámaras de nuestro trabajo creativo.',
};

export default function CoCreationPage() {
  return (
    <PageTemplate>
      <ManifestoSection />
      <ReelSection />
      <GalleryCarousel />
    </PageTemplate>
  );
}
