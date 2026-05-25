import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/home/HeroSection';
import StatsStrip from '@/components/home/StatsStrip';
import ServiciosSection from '@/components/home/ServiciosSection';
import PropertiesSection from '@/components/home/PropertiesSection';
import AdvisoraStrip from '@/components/home/AdvisoraStrip';
import ContactoCTA from '@/components/home/ContactoCTA';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Good Choice Bienes Raíces | Tu Elección Correcta</title>
        <meta
          name="description"
          content="Encuentra tu hogar ideal con Good Choice Bienes Raíces. Compra, renta y asesoría hipotecaria con la guía de una experta comprometida con tu tranquilidad."
        />
      </Helmet>

      <Navbar />

      <main>
        {/* 1. Hero full-bleed cinematic */}
        <HeroSection />
        {/* 2. Stats strip oscuro */}
        <StatsStrip />
        {/* 3. Servicios 3 columnas dark */}
        <ServiciosSection />
        {/* 4. Propiedades bento grid */}
        <PropertiesSection />
        {/* 5. Asesora strip inmersivo */}
        <AdvisoraStrip />
        {/* 6. CTA verde */}
        <ContactoCTA />
      </main>

      <Footer />
    </>
  );
};

export default Index;
