import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [location, setLocation] = useState('');
  const [operacion, setOperacion] = useState<'venta' | 'renta'>('venta');
  const [tipo, setTipo] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lng: number; name: string } | null>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { site } = useSiteUser();
  const mapboxToken = (site?.platform_config?.mapbox_token ?? '').trim();

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node))
        setShowSuggestions(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    if (!location.trim() || !mapboxToken) { setSuggestions([]); return; }
    if (selectedCoords && location === selectedCoords.name) return;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(location)}.json?access_token=${mapboxToken}&limit=5&types=neighborhood,locality,place,address&country=mx`
        );
        if (res.ok) { const d = await res.json(); setSuggestions(d.features ?? []); setShowSuggestions(true); }
      } catch (_) {}
    }, 300);
    return () => clearTimeout(timer);
  }, [location, mapboxToken, selectedCoords]);

  const handleSuggestionClick = (feat: any) => {
    const [lng, lat] = feat.center;
    setLocation(feat.place_name);
    setSelectedCoords({ lat, lng, name: feat.place_name });
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set('ubicacion', location);
    if (tipo) params.set('tipo', tipo);
    params.set('operacion', operacion);
    if (selectedCoords) {
      params.set('lat', String(selectedCoords.lat));
      params.set('lng', String(selectedCoords.lng));
    } else if (location.trim() && mapboxToken) {
      try {
        const res = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(location)}.json?access_token=${mapboxToken}&limit=1&country=mx`
        );
        if (res.ok) { const d = await res.json(); const f = d.features?.[0]; if (f) { const [lng, lat] = f.center; params.set('lat', String(lat)); params.set('lng', String(lng)); } }
      } catch (_) {}
    }
    navigate(`/mapa?${params.toString()}`);
  };

  return (
    <header className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden flex flex-col">
      {/* Background con parallax suave */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-[115%] bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop')`,
            transform: `translateY(${scrollY * 0.18}px)`,
          }}
        />
        {/* Gradient: oscuro abajo (donde va el texto) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A08]/92 via-[#0D1A08]/45 to-[#0D1A08]/15" />
        {/* Strip verde en el borde inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#5BBF2A]" />
      </div>

      {/* Contenido — anclado al tercio inferior */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-14 px-6 md:px-16 max-w-[90rem] mx-auto w-full">
        {/* Badge de marca */}
        <div className={`inline-flex items-center gap-2 mb-5 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="w-2 h-2 rounded-full bg-[#5BBF2A] animate-pulse" />
          <span className="font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[#5BBF2A]">
            Good Choice Bienes Raíces
          </span>
        </div>

        {/* Headline */}
        <h1 className={`font-sans font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] max-w-2xl mb-4 transition-all duration-900 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          La elección
          <br />
          <span className="text-[#5BBF2A]">correcta</span>
          <br />
          para tu hogar.
        </h1>

        <p className={`font-sans text-sm md:text-base text-white/65 max-w-lg mb-10 leading-relaxed transition-all duration-700 delay-350 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Compra, renta o invierte con una asesora comprometida con tu tranquilidad. Propiedades en todo México.
        </p>

        {/* Buscador horizontal */}
        <form
          onSubmit={handleSearch}
          className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex flex-col md:flex-row gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 max-w-3xl">
            {/* Toggle venta/renta */}
            <div className="flex bg-white/10 rounded-xl p-1 gap-1 shrink-0">
              {(['venta', 'renta'] as const).map(op => (
                <button
                  key={op}
                  type="button"
                  onClick={() => setOperacion(op)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    operacion === op ? 'bg-[#5BBF2A] text-white shadow' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {op === 'venta' ? 'Comprar' : 'Rentar'}
                </button>
              ))}
            </div>

            {/* Tipo de propiedad */}
            <select
              value={tipo}
              onChange={e => setTipo(e.target.value)}
              className="flex-1 bg-transparent text-white text-xs font-sans outline-none border-none px-2 py-2 min-w-0"
            >
              <option value="" className="text-black">Tipo de propiedad</option>
              <option value="casa" className="text-black">Casa</option>
              <option value="departamento" className="text-black">Departamento</option>
              <option value="terreno" className="text-black">Terreno</option>
              <option value="oficina" className="text-black">Oficina</option>
              <option value="local" className="text-black">Local</option>
              <option value="bodega" className="text-black">Bodega</option>
            </select>

            {/* Ubicación con autocomplete */}
            <div className="relative flex-1 min-w-0" ref={suggestionsRef}>
              <div className="flex items-center bg-white/10 rounded-xl px-3 py-2 gap-2">
                <Search className="w-4 h-4 text-white/60 shrink-0" />
                <input
                  type="text"
                  value={location}
                  onChange={e => { setLocation(e.target.value); setSelectedCoords(null); }}
                  onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                  placeholder="Ciudad o colonia..."
                  autoComplete="off"
                  className="bg-transparent text-white placeholder-white/50 text-xs font-sans outline-none w-full"
                />
              </div>
              {showSuggestions && suggestions.length > 0 && (
                <ul className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl z-50 shadow-2xl overflow-hidden">
                  {suggestions.map(feat => (
                    <li
                      key={feat.id}
                      onMouseDown={() => handleSuggestionClick(feat)}
                      className="px-4 py-3 hover:bg-[#F4FAF0] cursor-pointer text-xs text-[#111A0A] truncate border-b border-gray-50 last:border-0"
                    >
                      {feat.place_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#5BBF2A] text-white font-sans font-bold text-xs tracking-wider hover:bg-[#4AAF1F] active:scale-95 transition-all duration-200 whitespace-nowrap shadow-lg"
            >
              Buscar
            </button>
          </div>
        </form>
      </div>

      {/* Scroll hint */}
      <div className={`absolute bottom-6 right-8 flex flex-col items-center gap-1 text-white/40 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </header>
  );
};

export default HeroSection;
