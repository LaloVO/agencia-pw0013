import { useEffect, useRef, useState } from 'react';
import { Phone, MessageSquare, ArrowUpRight } from 'lucide-react';

const YolandaProfileSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="mision" className="py-24 md:py-32 px-6 md:px-12 bg-background border-t border-[#E9DDCF]/40 relative overflow-hidden">
      {/* Decorative subtle ambient glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#B76E4D]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[#FAF7F2]/40 rounded-full blur-[80px] pointer-events-none" />

      <div className="luxury-container max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Columna Izquierda: Retrato de Autor */}
          <div className="lg:col-span-5 relative group">
            <div className={`relative rounded-3xl overflow-hidden shadow-elegant transition-all duration-[1200ms] ${
              isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
            }`}>
              {/* Elegant decorative frame */}
              <div className="absolute inset-0 border border-white/20 rounded-3xl z-10 pointer-events-none" />
              <img
                src="/yolanda-profile.png"
                alt="Yolanda Morales"
                className="w-full h-[460px] md:h-[560px] object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E251E]/60 via-transparent to-transparent z-5" />
              
              {/* Overlaid minimal tag */}
              <div className="absolute bottom-6 left-6 z-10 bg-white/40 backdrop-blur-md border border-white/30 px-6 py-3 rounded-full">
                <span className="font-serif italic text-xs md:text-sm text-[#2E251E] font-medium">
                  Yolanda Morales Asesora
                </span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Contenido Editorial */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="space-y-3">
              <span className={`text-[#B76E4D] text-xs uppercase tracking-[0.3em] font-bold block transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}>
                Tu Asesora de Confianza
              </span>
              <h2 className={`font-serif text-3xl md:text-5xl lg:text-6xl text-[#2E251E] leading-tight transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                El arte de habitar <br />
                <span className="italic font-light text-[#B76E4D]">y trascender.</span>
              </h2>
            </div>

            <div className={`h-[1px] bg-[#E9DDCF] transition-all duration-1000 delay-300 ${
              isVisible ? 'w-full' : 'w-0'
            }`} />

            <div className={`space-y-4 font-sans text-sm md:text-base font-light text-neutral-600 leading-relaxed transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}>
              <p>
                Con más de 15 años de trayectoria en el sector residencial de alta gama en Saltillo y Ramos Arizpe, mi filosofía se basa en la <strong>confianza absoluta</strong>, la transparencia legal y una curaduría quirúrgica del patrimonio inmobiliario.
              </p>
              <p>
                Entiendo que adquirir o vender una propiedad no es simplemente una transacción monetaria; es la consolidación de un legado familiar y una decisión de inversión estratégica. Por ello, ofrezco un acompañamiento personalizado donde cada detalle es cuidadosamente custodiado.
              </p>
            </div>

            {/* Confidence Pillars Grid */}
            <div className={`grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="bg-[#FAF7F2]/60 backdrop-blur-sm border border-[#E9DDCF]/40 p-5 rounded-2xl">
                <span className="text-[#B76E4D] font-serif text-2xl font-bold block mb-1">15+</span>
                <span className="font-sans text-[10px] tracking-wider uppercase text-[#2E251E] font-bold">Años de Trayectoria</span>
              </div>
              <div className="bg-[#FAF7F2]/60 backdrop-blur-sm border border-[#E9DDCF]/40 p-5 rounded-2xl">
                <span className="text-[#B76E4D] font-serif text-2xl font-bold block mb-1">100%</span>
                <span className="font-sans text-[10px] tracking-wider uppercase text-[#2E251E] font-bold">Seguridad Legal</span>
              </div>
              <div className="bg-[#FAF7F2]/60 backdrop-blur-sm border border-[#E9DDCF]/40 p-5 rounded-2xl">
                <span className="text-[#B76E4D] font-serif text-2xl font-bold block mb-1">Off-Market</span>
                <span className="font-sans text-[10px] tracking-wider uppercase text-[#2E251E] font-bold">Acceso Exclusivo</span>
              </div>
            </div>

            {/* Direct Contact Actions */}
            <div className={`flex flex-col sm:flex-row gap-4 pt-6 transition-all duration-1000 delay-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <a
                href="https://wa.me/528448699388"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#B76E4D] text-white font-sans text-xs tracking-widest uppercase hover:bg-[#a05e3f] active:scale-95 transition-all duration-300 shadow-md font-bold group"
              >
                <MessageSquare className="w-4 h-4" />
                Contactar por WhatsApp
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href="tel:8448699388"
                className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-white/40 backdrop-blur-md border border-[#E9DDCF] text-[#2E251E] font-sans text-xs tracking-widest uppercase hover:bg-white hover:border-[#B76E4D] active:scale-95 transition-all duration-300 font-bold"
              >
                <Phone className="w-4 h-4 text-[#B76E4D]" />
                Llamar Directo
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default YolandaProfileSection;
