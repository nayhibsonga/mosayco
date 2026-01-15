import { Metadata } from 'next';
import PageTemplate from '../components/templates/PageTemplate';
import ContactForm from '../components/organisms/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto | Mosayco Studios',
  description: 'Ponte en contacto con Mosayco Studios. Hablemos de tu próximo proyecto audiovisual.',
};

export default function ContactPage() {
  return (
    <PageTemplate>
      <ContactForm />
    </PageTemplate>
  );
}
