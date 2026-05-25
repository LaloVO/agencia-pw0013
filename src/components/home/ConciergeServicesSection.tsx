import { useEffect, useRef, useState } from 'react';
import { Shield, Sparkles, Scale, FileText } from 'lucide-react';

const ConciergeServicesSection = () => {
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

  const services = [
    {
      icon: <Scale className="w-6 h-6 text-[#B76E4D]" />,
      title: "Dictamen Legal y Fiscal",
      description: "Análisis exhaustivo de la situación jurídica de la propiedad y planeación fiscal estratégica para optimizar el pago de impuestos y asegurar una firma notarial sin contratiempos."
    },
    {
      icon: <Shield className="w-6 h-6 text-[#B76E4D]" />,
      title: "Valuación Profesional",
      description: "Estudios detallados de mercado basados en plusvalía zonal e infraestructura para establecer el valor comercial óptimo que garantice una venta justa en tiempo récord."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#B76E4D]" />,
      title: "Staging & Marketing Premium",
      description: "Asesoría de diseño interior para maximizar el atractivo visual de tu hogar, sumado a fotografía editorial de alta gama y campañas ultra-selectivas off-market."
    },
    {
      icon: <FileText className="w-6 h-6 text-[#B76E4D]" />,
      title: "Gestión Notarial Integral",
      description: "Coordinación directa con las mejores notarías de la región de Coahuila para la recopilación, revisión y validación ágil de escrituras, avalúos y documentación legal."
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 bg-[#FAF7F2] relative overflow-hidden border-t border-[#E9DDCF]/35">
      {/* Dynamic ambient decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#B76E4D]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="luxury-container max-w-[90rem] mx-auto">
        
        {/* Header Block */}
        <div className="max-w-3xl space-y-4 mb-16 md:mb-24 text-left">
          <span className={`text-[#B76E4D] text-xs uppercase tracking-[0.3em] font-bold block transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            Servicios Exclusivos
          </span>
          <h2 className={`font-serif text-3xl md:text-5xl lg:text-6xl text-[#2E251E] leading-tight transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Atención personalizada de <br />
            <span className="italic font-light text-[#B76E4D]">guante blanco.</span>
          </h2>
          <p className={`font-sans text-sm md:text-base font-light text-neutral-600 leading-relaxed max-w-xl transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Cada etapa de tu compra o venta inmobiliaria es gestionada con un estándar de servicio impecable, eliminando el estrés y garantizando total seguridad jurídica.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-white/40 backdrop-blur-md border border-white/40 p-8 md:p-10 rounded-3xl hover:bg-white/95 hover:shadow-elegant transition-all duration-500 ease-out group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-[#B76E4D]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-[#2E251E] font-medium mb-3">
                {service.title}
              </h3>
              <p className="font-sans text-xs md:text-sm font-light text-neutral-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ConciergeServicesSection;
