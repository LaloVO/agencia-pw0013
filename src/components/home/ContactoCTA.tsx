import { Link } from 'react-router-dom';
import { useSiteUser } from '@/hooks/useSiteUser';
import { MessageCircle, Search } from 'lucide-react';

const ContactoCTA = () => {
  const { user } = useSiteUser();
  const phone = user?.telefono_usuario?.replace(/\D/g, '') ?? '5218001234567';
  const msg = encodeURIComponent('Hola, me interesa recibir asesoría inmobiliaria con Good Choice Bienes Raíces.');

  return (
    <section className="bg-[#5BBF2A] py-20 px-6 md:px-12">
      <div className="max-w-[90rem] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 text-center md:text-left">
          <h2 className="font-sans font-extrabold text-3xl md:text-4xl text-white leading-tight">
            ¿Listo para hacer
            <br />
            la elección correcta?
          </h2>
          <p className="font-sans text-sm text-white/80 leading-relaxed max-w-md">
            Cuéntame lo que buscas y juntos encontraremos la propiedad perfecta para ti.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <a
            href={`https://wa.me/${phone}?text=${msg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-7 py-4 rounded-xl bg-white text-[#5BBF2A] font-sans font-bold text-sm hover:bg-[#F4FAF0] active:scale-95 transition-all duration-200 shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <Link
            to="/solicita-inmueble"
            className="flex items-center gap-2 px-7 py-4 rounded-xl bg-[#0D1A08] text-white font-sans font-bold text-sm hover:bg-black active:scale-95 transition-all duration-200"
          >
            <Search className="w-4 h-4" />
            Buscar mi hogar
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactoCTA;
