import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Heart, Shield } from "lucide-react";

export default function SmartSearchCTA() {
  return (
    <section className="py-24 bg-background border-t border-border/40 relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-neutral-900/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-neutral-900/5 blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Columna Izquierda: Luxury Floating Card Mockup (5 cols in grid) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Imagen Principal */}
            <div className="aspect-[4/3] w-full max-w-lg rounded-[2rem] overflow-hidden shadow-elegant border border-white/40 relative">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"
                alt="Luxury Estate Lifestyle"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E251E]/50 via-transparent to-transparent" />
            </div>

            {/* Tarjeta Glassmorphic Flotante (Mockup del Funnel) */}
            <div className="absolute -bottom-6 left-6 md:-left-6 max-w-xs bg-white/40 backdrop-blur-xl border border-white/30 rounded-2xl p-5 shadow-elegant animate-float text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#B76E4D] flex items-center justify-center font-serif text-sm text-white font-bold">
                  YM
                </div>
                <div>
                  <h5 className="font-sans font-bold text-xs text-[#2E251E]">Perfil de Estilo de Vida</h5>
                  <span className="text-[9px] text-[#6E6259] block">Curaduría Personalizada</span>
                </div>
              </div>

              <p className="font-sans text-[11px] text-[#2E251E] italic leading-relaxed bg-white/60 p-2.5 rounded-xl border border-white/20">
                &ldquo;Familia buscando residencia en zona residencial de Saltillo. Requiere jardín amplio, estricta seguridad 24/7 y apoyo integral en la gestoría de su crédito hipotecario.&rdquo;
              </p>

              <div className="flex items-center justify-between mt-3 text-[10px] font-sans font-semibold text-[#2E251E]">
                <span>✓ Crédito: Aprobado</span>
                <span className="text-[#B76E4D]">Match: 98%</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Editorial Revista Lujo (6 cols in grid) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h2 className="font-serif text-3xl md:text-5xl text-[#2E251E] font-medium tracking-tight leading-tight">
              Encuentra la residencia ideal según tu estilo de vida
            </h2>
            
            <p className="font-sans text-sm md:text-base text-neutral-600 leading-relaxed font-light">
              Deja de buscar propiedades en listas rígidas. A través de nuestro perfilamiento de estilo de vida de 6 pasos, define tus necesidades reales, tu presupuesto viable, tus métodos de financiamiento y documentación.
            </p>
            
            <p className="font-sans text-xs md:text-sm text-neutral-500 leading-relaxed font-light">
              Nuestro motor inteligente conecta tus requerimientos familiares con residencias exclusivas y preventas selectas en Saltillo y Ramos Arizpe.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#E9DDCF]">
              <div className="flex gap-2">
                <Heart className="w-5 h-5 text-[#B76E4D] shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-xs text-[#2E251E]">Perfil de Legado</h4>
                  <p className="text-[10px] text-neutral-500 mt-0.5 font-light">Analizamos tu visión patrimonial a largo plazo.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Shield className="w-5 h-5 text-[#B76E4D] shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-xs text-[#2E251E]">Gestoría de Crédito</h4>
                  <p className="text-[10px] text-neutral-500 mt-0.5 font-light">Acompañamiento completo en trámites bancarios.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/solicita-inmueble"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#B76E4D] hover:bg-[#a05e3f] text-white rounded-full font-sans font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-elegant hover:scale-105"
              >
                Comenzar Perfilamiento
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
