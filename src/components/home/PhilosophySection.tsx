import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Target } from 'lucide-react';

const PhilosophySection = () => {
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
    <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 bg-background relative overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#FAF7F2] blur-3xl opacity-60 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Columna Izquierda: Editorial Dark Card de Yolanda Morales (5 columnas) */}
          <div 
            className={`lg:col-span-5 bg-[#2E251E] text-[#FAF7F2] p-8 md:p-12 rounded-[2.5rem] shadow-elegant flex flex-col justify-between relative overflow-hidden transition-all duration-1000 transform ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            {/* Background absolute abstract lines */}
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <path d="M0,30 Q25,80 50,30 T100,30" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </svg>
            </div>

            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-3">
                <span className="text-[#B76E4D] text-xs uppercase tracking-[0.2em] font-bold">
                  Compromiso Humano
                </span>
                <div className="h-[1px] flex-grow bg-[#B76E4D]/30" />
              </div>

              <h2 className="font-serif text-3xl md:text-4xl leading-tight font-medium tracking-tight">
                Un legado familiar se construye sobre bases firmes de <span className="italic text-[#B76E4D]">confianza</span> y claridad legal.
              </h2>
            </div>

            <div className="relative z-10 mt-12 pt-8 border-t border-white/10 space-y-4">
              <p className="font-serif text-base italic text-[#FAF7F2]/90 leading-relaxed font-light">
                &ldquo;Mi propósito no es solo cerrar una operación comercial, sino guiarte con absoluta seguridad jurídica y calidez humana para proteger lo más valioso: el patrimonio de tu familia.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#B76E4D] flex items-center justify-center font-serif text-xs text-white font-bold">
                  YM
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs tracking-wider uppercase text-white">Yolanda Morales</h4>
                  <span className="text-[10px] text-[#FAF7F2]/60 block font-light">Asesor Inmobiliario Profesional</span>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Tarjetas Asimétricas de Servicios Reales (7 columnas) */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-8 text-left">
            
            {/* Tarjeta 1: Compradores - Gestoría & Créditos */}
            <div
              className={`bg-[#FAF7F2]/80 backdrop-blur-md border border-[#E9DDCF] p-8 md:p-10 rounded-[2.5rem] shadow-elegant hover:-translate-y-1 transition-all duration-300 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-[#B76E4D]/10 flex items-center justify-center text-[#B76E4D] shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-xl md:text-2xl text-[#2E251E] font-medium">
                    Para Compradores: Gestoría e Integridad Financiera
                  </h3>
                  <p className="font-sans text-neutral-600 text-sm md:text-base font-light leading-relaxed">
                    Te acompañamos de principio a fin en la obtención de tu crédito hipotecario. Analizamos tu viabilidad financiera, gestionamos los trámites bancarios y notariales, y te aseguramos el mejor camino para adquirir tu hogar ideal sin sorpresas jurídicas.
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs font-sans font-semibold text-[#B76E4D]">
                    <span>✓ Perfilamiento de Viabilidad</span>
                    <span>✓ Alianzas Bancarias</span>
                    <span>✓ Seguridad Legal</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta 2: Vendedores - Promoción Activa & Ágil */}
            <div
              className={`bg-white border border-[#E9DDCF] p-8 md:p-10 rounded-[2.5rem] shadow-elegant hover:-translate-y-1 transition-all duration-300 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-[#2E251E]/5 flex items-center justify-center text-[#2E251E] shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-serif text-xl md:text-2xl text-[#2E251E] font-medium">
                    Para Vendedores: Promoción Activa y Segmentación
                  </h3>
                  <p className="font-sans text-neutral-600 text-sm md:text-base font-light leading-relaxed">
                    Diseñamos estrategias de difusión personalizadas y altamente dirigidas. Realizamos un filtro riguroso de prospectos compradores interesados para proteger tu privacidad, optimizar tu tiempo y concretar transacciones exitosas al mejor valor de mercado.
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs font-sans font-semibold text-[#2E251E]">
                    <span>✓ Marketing Digital Segmentado</span>
                    <span>✓ Filtro de Prospectos</span>
                    <span>✓ Negociación Experta</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
