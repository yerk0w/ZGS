import { About } from '@/components/About';
import { Brands } from '@/components/Brands';
import { Contact } from '@/components/Contact';
import { Directions } from '@/components/Directions';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { RequestProvider } from '@/components/request';
import { Steps } from '@/components/Steps';
import { company } from '@/lib/data';

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'Organization', name: 'ZetGlobalSupport', legalName: company.name, url: 'https://zgs.kz',
  email: company.email, telephone: company.tel, foundingDate: '2012', taxID: company.bin,
  address: { '@type': 'PostalAddress', addressCountry: 'KZ', addressLocality: 'Атырау', streetAddress: 'ул. Гагарина 107, офис 101' },
};

export default function Page() {
  return (
    <RequestProvider>
      <a className="skip" href="#main">Перейти к содержанию</a>
      <Header />
      <main id="main">
        <Hero />
        <Directions />
        <Brands />
        <About />
        <Steps />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </RequestProvider>
  );
}
