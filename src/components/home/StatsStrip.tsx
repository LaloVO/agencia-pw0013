import { useEffect, useRef, useState } from 'react';

const stats = [
  { number: '500+', label: 'Familias asesoradas' },
  { number: '8', label: 'Años de experiencia' },
  { number: '200+', label: 'Propiedades activas' },
  { number: '98%', label: 'Clientes satisfechos' },
];

const StatsStrip = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-[#0D1A08] py-16 px-6 md:px-12">
      <div className="max-w-[90rem] mx-auto grid grid-cols-2 md:grid-cols-4 gap-0">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center justify-center py-8 px-4 border-r border-white/10 last:border-r-0 text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <span className="font-sans font-extrabold text-4xl md:text-5xl text-[#5BBF2A] leading-none mb-2">
              {stat.number}
            </span>
            <span className="font-sans text-xs uppercase tracking-widest text-white/50 font-medium">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsStrip;
