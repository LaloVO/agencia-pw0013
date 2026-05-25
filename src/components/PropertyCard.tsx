import { Link } from 'react-router-dom';
import { Bed, Bath, Square, ArrowUpRight } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';

interface PropertyCardProps {
  property: CBFProperty;
  variant?: 'default' | 'compact';
}

const PropertyCard = ({ property, variant = 'default' }: PropertyCardProps) => {
  const image = property.imagenes_propiedades?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = property.colonia || 'Saltillo, Coah.';

  // COMPACT VARIANT (Used in sidebar on MapPage)
  if (variant === 'compact') {
    return (
      <Link 
        to={`/properties/${property.id}`} 
        className="group block bg-white/40 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden shadow-sm hover:shadow-elegant hover:-translate-y-1 transition-all duration-500"
      >
        <div className="flex gap-4 p-3 items-center">
          {/* Image */}
          <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-muted">
            <img src={image} alt={property.nombre} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute top-2 left-2">
              <span className="px-2 py-0.5 bg-black/40 backdrop-blur-sm border border-white/10 text-white text-[9px] font-sans tracking-wider uppercase font-semibold rounded-full">
                {badge}
              </span>
            </div>
          </div>
          
          {/* Details */}
          <div className="flex-1 min-w-0 pr-2">
            <span className="font-sans text-[10px] tracking-widest text-neutral-500 uppercase font-bold">
              {location}
            </span>
            <h3 className="font-serif text-base text-foreground group-hover:text-primary transition-colors mb-1 truncate">
              {property.nombre}
            </h3>
            
            <div className="flex justify-between items-center mt-2">
              <span className="text-foreground font-serif font-bold text-sm">
                {formatPrice(property.precio)}
              </span>
              
              <div className="flex gap-2.5 text-[10px] text-muted-foreground font-sans">
                {property.habitaciones != null && (
                  <span className="flex items-center gap-0.5">
                    <Bed className="w-3 h-3 text-neutral-500" />
                    {property.habitaciones}R
                  </span>
                )}
                {property.area != null && (
                  <span className="flex items-center gap-0.5">
                    <Square className="w-3 h-3 text-neutral-500" />
                    {property.area}m²
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // DEFAULT VARIANT (Premium Editorial Asymmetrical Card)
  return (
    <Link 
      to={`/properties/${property.id}`} 
      className="min-w-[85vw] md:min-w-[36vw] lg:min-w-[28vw] group cursor-pointer snap-center block relative h-[450px] overflow-hidden rounded-[2.5rem] shadow-card hover:shadow-elegant hover:-translate-y-2 transition-all duration-500 ease-out border border-[#E9DDCF]/35"
    >
      {/* Full Bleed Visual Frame */}
      <div className="absolute inset-0 z-0 bg-neutral-100">
        <img 
          src={image} 
          alt={property.nombre} 
          className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110" 
        />
        {/* Subtle luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E251E]/95 via-[#2E251E]/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
      </div>

      {/* Floating Translucent Badges */}
      <div className="absolute top-4 left-4 flex gap-2 z-10">
        <span className="px-3.5 py-1.5 bg-[#2E251E]/80 backdrop-blur-md border border-white/10 text-white text-[9px] font-sans tracking-widest uppercase font-bold rounded-full">
          {badge}
        </span>
        {property.area && (
          <span className="px-3.5 py-1.5 bg-[#FAF7F2]/80 backdrop-blur-md border border-white/20 text-[#2E251E] text-[9px] font-sans tracking-widest uppercase font-bold rounded-full">
            {property.area} m²
          </span>
        )}
      </div>

      {/* Info Block - Floating Drawer */}
      <div className="absolute bottom-4 left-[4%] w-[92%] z-10 bg-white/20 backdrop-blur-lg border border-white/20 p-5 rounded-[1.8rem] shadow-elegant transition-all duration-500 ease-out group-hover:bg-white/95 group-hover:-translate-y-1">
        
        <div>
          <span className="font-italiana text-[10px] uppercase tracking-[0.25em] text-[#B76E4D] font-bold block mb-1">
            {location}
          </span>
          <h3 className="font-serif text-lg md:text-xl text-white group-hover:text-[#2E251E] transition-colors leading-tight mb-2 truncate">
            {property.nombre}
          </h3>
        </div>

        {/* Dynamic expandable metrics container */}
        <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-500 ease-in-out">
          {/* Minimal Thin-Border Stats Grid */}
          <div className="grid grid-cols-3 border-t border-b border-[#2E251E]/10 py-3 mt-1 mb-2 gap-2 text-center text-[11px] text-[#6E6259] font-sans tracking-wide">
            <div className="flex flex-col items-center justify-center border-r border-[#2E251E]/10">
              <span className="flex items-center gap-1 text-[#2E251E] font-bold">
                <Bed className="w-3 h-3 text-[#B76E4D] shrink-0" />
                {property.habitaciones ?? 0}
              </span>
              <span className="text-[8px] uppercase tracking-wider mt-0.5 text-neutral-500">Recámaras</span>
            </div>
            <div className="flex flex-col items-center justify-center border-r border-[#2E251E]/10">
              <span className="flex items-center gap-1 text-[#2E251E] font-bold">
                <Bath className="w-3 h-3 text-[#B76E4D] shrink-0" />
                {property.banios ?? 0}
              </span>
              <span className="text-[8px] uppercase tracking-wider mt-0.5 text-neutral-500">Baños</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="flex items-center gap-1 text-[#2E251E] font-bold">
                <Square className="w-3 h-3 text-[#B76E4D] shrink-0" />
                {property.area ?? 0}
              </span>
              <span className="text-[8px] uppercase tracking-wider mt-0.5 text-neutral-500">Mts const.</span>
            </div>
          </div>
        </div>

        {/* Footer Card Row */}
        <div className="flex justify-between items-center pt-1.5 border-t border-white/10 group-hover:border-[#2E251E]/10">
          <span className="font-serif text-base md:text-lg font-bold text-white group-hover:text-[#2E251E]">
            {formatPrice(property.precio)}
          </span>
          
          <span className="inline-flex items-center gap-1 font-sans font-bold text-[9px] tracking-widest uppercase text-[#FAF7F2] group-hover:text-[#B76E4D] transition-colors duration-300">
            Explorar
            <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );};

export default PropertyCard;
