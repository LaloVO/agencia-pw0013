import { useEffect, useRef, useState } from 'react';
import { useSiteUser } from '@/hooks/useSiteUser';
import { MessageCircle, Star } from 'lucide-react';

const AdvisoraStrip = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { user } = useSiteUser();

  const phone = user?.telefono_usuario?.replace(/\D/g, '') ?? '5218001234567';
  const nombre = user?.nombre_usuario ?? 'Tu Asesora';
  const foto = user?.imagen_perfil_usuario;

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative min-h-[520px] md:min-h-[580px] overflow-hidden flex items-center">
      {/* Background — foto de la asesora como fondo inmersivo */}
      <div className="absolute inset-0 z-0">
        {foto ? (
          <img
            src={foto}
            alt={nombre}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div
            className="w-full h-full bg-cover bg-center bg-[position:50%_20%]"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop')`,
            }}
          />
        )}
        {/* Gradiente de izquierda a derecha — textos en la derecha sobre oscuro */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0D1A08]/60 to-[#0D1A08]/95" />
        {/* Gradiente inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D1A08] to-transparent" />
      </div>

      {/* Contenido: panel derecho */}
      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-6 md:px-12 flex justify-end">
        <div className={`max-w-md w-full space-y-6 transition-all duration-800 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
          {/* Stars */}
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#5BBF2A] text-[#5BBF2A]" />
            ))}
          </div>

          {/* Quote */}
          <blockquote className="font-sans text-xl md:text-2xl font-semibold text-white leading-snug">
            "Mi misión es que encuentres el hogar correcto, al precio justo, con total tranquilidad."
          </blockquote>

          {/* Nombre */}
          <div className="space-y-1">
            <p className="font-sans font-extrabold text-base text-white">{nombre}</p>
            <p className="font-sans text-xs text-[#5BBF2A] uppercase tracking-widest font-medium">
              Asesora Inmobiliaria • Good Choice Bienes Raíces
            </p>
          </div>

          {/* Divider */}
          <div className="w-16 h-0.5 bg-[#5BBF2A]" />

          {/* Bio breve */}
          <p className="font-sans text-sm text-white/60 leading-relaxed">
            Especialista en compraventa residencial y asesoría hipotecaria. Con más de 8 años en el mercado inmobiliario, te ofrezco un servicio honesto, ágil y orientado a resultados.
          </p>

          {/* CTA */}
          <a
            href={`https://wa.me/${phone}?text=${encodeURIComponent('Hola, me interesa recibir asesoría inmobiliaria de Good Choice Bienes Raíces.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#5BBF2A] text-white font-sans font-bold text-sm hover:bg-[#4AAF1F] active:scale-95 transition-all duration-200 shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            Hablar con la asesora
          </a>
        </div>
      </div>
    </section>
  );
};

export default AdvisoraStrip;
