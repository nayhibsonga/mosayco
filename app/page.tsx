import PageTemplate from './components/templates/PageTemplate';
import Hero from './components/organisms/Hero';
import Showreel from './components/organisms/Showreel';

export default function Home() {
  return (
    <PageTemplate>
      <Hero />
      <Showreel />
    </PageTemplate>
  );
}
