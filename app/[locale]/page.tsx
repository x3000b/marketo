import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import { setRequestLocale } from 'next-intl/server';

export default function HomePage({
  params: { locale }
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Contact />
    </>
  );
}
