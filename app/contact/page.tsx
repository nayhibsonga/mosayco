import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Contacto | Mosayco Studios',
  description: 'Ponte en contacto con Mosayco Studios. Hablemos de tu próximo proyecto audiovisual.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="pt-24">
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
