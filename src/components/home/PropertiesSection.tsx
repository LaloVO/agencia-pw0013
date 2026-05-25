import { Link } from 'react-router-dom';
import { useProperties } from '@/hooks/useProperties';
import { useEffect, useRef, useState } from 'react';
import { formatPrice, actionLabel } from '@/lib/cbf';
import { Bed, Bath, Square, ArrowRight } from 'lucide-react';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop';

const BentoCard = ({
  property,
  big = false,
  visible,
  delay = 0,
}: {
  property: any;
  big?: boolean;
  visible: boolean;
  delay?: number;
}) => {
  const img = property.imagenes_propiedades?.[0]?.image_url ?? FALLBACK_IMG;

  return (
    <Link
      to={`/propiedad/${property.id}`}
      className={`relative overflow-hidden rounded-2xl group block transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${big ? 'md:row-span-2' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Imagen */}
      <div className={`w-full overflow-hidden ${big ? 'h-full min-h-[400px]' : 'h-52'}`}>
        <img
          src={img}
          alt={property.nombre}
          className="w-full h-full object-cover image-zoom"
        />
      </div>

      {/* Overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A08]/90 via-transparent to-transparent" />

      {/* Badge tipo acción */}
      <div className="absolute top-3 left-3">
        <span className="bg-[#5BBF2A] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
          {actionLabel(property.id_tipo_accion)}
        </span>
      </div>

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1.5">
        <p className="font-sans font-bold text-white text-sm leading-tight line-clamp-1">
          {property.nombre}
        </p>
        {property.colonia || property.ciudad_nombre ? (
          <p className="font-sans text-xs text-white/60">
            {[property.colonia, property.ciudad_nombre].filter(Boolean).join(', ')}
          </p>
        ) : null}
        <div className="flex items-center justify-between">
          <span className="font-sans font-extrabold text-[#5BBF2A] text-sm">
            {formatPrice(property.precio, property.moneda)}
          </span>
          <div className="flex gap-2 text-white/60">
            {property.habitaciones ? (
              <span className="flex items-center gap-1 text-[10px]">
                <Bed className="w-3 h-3" />{property.habitaciones}
              </span>
            ) : null}
            {property.banios ? (
              <span className="flex items-center gap-1 text-[10px]">
                <Bath className="w-3 h-3" />{property.banios}
              </span>
            ) : null}
            {property.area ? (
              <span className="flex items-center gap-1 text-[10px]">
                <Square className="w-3 h-3" />{property.area}m²
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Hover arrow */}
      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/0 group-hover:bg-[#5BBF2A] flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100">
        <ArrowRight className="w-4 h-4 text-white" />
      </div>
    </Link>
  );
};

const SkeletonBento = ({ big = false }: { big?: boolean }) => (
  <div className={`rounded-2xl bg-muted animate-pulse ${big ? 'md:row-span-2 min-h-[400px]' : 'h-52'}`} />
);

const PropertiesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { properties, isLoading } = useProperties({ limit: 5 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const [main, ...rest] = properties;

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-12 bg-[#F4FAF0]">
      <div className="max-w-[90rem] mx-auto">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.35em] text-[#5BBF2A] mb-2 block">
              Portafolio
            </span>
            <h2 className="font-sans font-extrabold text-3xl md:text-4xl text-[#111A0A]">
              Propiedades disponibles
            </h2>
          </div>
          <Link
            to="/mapa"
            className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#111A0A] hover:text-[#5BBF2A] transition-colors duration-300 border-b border-[#5BBF2A] pb-0.5"
          >
            Ver todas las propiedades
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Bento grid: 1 grande (col-span-2 row-span-2) + 4 medianas */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
            <SkeletonBento big />
            <SkeletonBento />
            <SkeletonBento />
            <SkeletonBento />
            <SkeletonBento />
          </div>
        ) : properties.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
            <p className="font-sans text-lg font-semibold text-[#111A0A]">Pronto más propiedades</p>
            <p className="font-sans text-sm text-neutral-500">Estamos preparando el portafolio. Mientras tanto, contáctame directamente.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:auto-rows-[200px]">
            {/* Tarjeta grande: ocupa col 1 y 2 filas en desktop */}
            {main && (
              <div className="md:col-span-1 md:row-span-2">
                <BentoCard property={main} big visible={isVisible} delay={0} />
              </div>
            )}
            {/* 4 tarjetas medianas */}
            {rest.slice(0, 4).map((p, i) => (
              <BentoCard key={p.id} property={p} visible={isVisible} delay={(i + 1) * 100} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PropertiesSection;
