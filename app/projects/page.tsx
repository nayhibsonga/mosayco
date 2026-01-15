import { Metadata } from 'next';
import PageTemplate from '../components/templates/PageTemplate';
import ProjectsGrid from '../components/organisms/ProjectsGrid';

export const metadata: Metadata = {
  title: 'Proyectos | Mosayco Studios',
  description: 'Explora nuestro portafolio de proyectos de publicidad audiovisual y fotografía. Trabajos realizados para marcas líderes.',
};

export default function ProjectsPage() {
  return (
    <PageTemplate>
      <ProjectsGrid />
    </PageTemplate>
  );
}
