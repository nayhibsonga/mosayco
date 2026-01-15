import { ReactNode } from 'react';
import Navbar from '../organisms/Navbar';
import Footer from '../organisms/Footer';

interface PageTemplateProps {
  children: ReactNode;
  className?: string;
}

export default function PageTemplate({ children, className = '' }: PageTemplateProps) {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className={`pt-24 ${className}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
