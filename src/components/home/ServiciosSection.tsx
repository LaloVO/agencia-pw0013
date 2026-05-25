import { useEffect, useRef, useState } from 'react';
import { Home, Key, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const servicios = [
  {
    num: '01',
    icon: Home,
    title: 'Compra tu hogar',
    desc: 'Te guío en cada paso: búsqueda, negociación y cierre. Con acceso a preventas exclusivas y residencias seleccionadas que se ajustan a tu presupuesto y estilo de vida.',
    cta: 'Buscar propiedades',
    href: '/mapa',
  },
  {
    num: '02',
    icon: Key,
    title: 'Renta sin complicaciones',
    desc: 'Encuentra el inmueble ideal para rentar con asesoría en contratos, validación de propietarios y acompañamiento post-cierre. Rápido, seguro y transparente.',
    cta: 'Ver en renta',
    href: '/mapa?operacion=renta',
  },
  {
    num: '03',
    icon: FileText,
    title: 'Asesoría hipotecaria',
    desc: 'Te ayudo a conseguir el mejor crédito hipotecario: Infonavit, Fovissste o bancario. Análisis de tu perfil, precalificación y acompañamiento hasta el notario.',
    cta: 'Iniciar asesoría',
    href: '/solicita-inmueble',
  },
];

const ServiciosSection = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-[#111A0A] py-24 px-6 md:px-12">
      <div className="max-w-[90rem] mx-auto">
        {/* Header */}
        <div className={`mb-16 max-w-xl transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.35em] text-[#5BBF2A] mb-3 block">
            Nuestros Servicios
          </span>
          <h2 className="font-sans font-extrabold text-3xl md:text-4xl text-white leading-tight">
            Todo lo que necesitas
            <br />
            en un solo lugar.
          </h2>
        </div>

        {/* 3 columnas separadas por líneas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10 rounded-2xl overflow-hidden">
          {servicios.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className={`relative flex flex-col gap-6 p-8 md:p-10 border-r border-white/10 last:border-r-0 transition-all duration-700 hover:bg-white/5 group ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Número índice */}
                <span className="font-sans font-extrabold text-5xl md:text-6xl text-white/5 absolute top-6 right-8 leading-none select-none">
                  {s.num}
                </span>

                {/* Icono */}
                <div className="w-12 h-12 rounded-xl bg-[#5BBF2A]/10 border border-[#5BBF2A]/20 flex items-center justify-center group-hover:bg-[#5BBF2A]/20 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-[#5BBF2A]" />
                </div>

                {/* Texto */}
                <div className="space-y-3">
                  <h3 className="font-sans font-bold text-lg text-white">{s.title}</h3>
                  <p className="font-sans text-sm text-white/50 leading-relaxed">{s.desc}</p>
                </div>

                {/* CTA */}
                <Link
                  to={s.href}
                  className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#5BBF2A] hover:text-white transition-colors duration-300 mt-auto"
                >
                  {s.cta}
                  <span className="text-lg leading-none">→</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiciosSection;
