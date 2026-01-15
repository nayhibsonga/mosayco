import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import ProjectsGrid from '../components/ProjectsGrid';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Proyectos | Mosayco Studios',
  description: 'Explora nuestro portafolio de proyectos de publicidad audiovisual y fotografía. Trabajos realizados para marcas líderes.',
};

export default function ProyectosPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="pt-24">
        <ProjectsGrid />
      </main>
      <Footer />
    </div>
  );
}
