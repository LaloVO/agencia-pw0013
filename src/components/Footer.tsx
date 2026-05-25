import { Link } from 'react-router-dom';
import { Mail, Instagram, Facebook, MessageCircle, MapPin } from 'lucide-react';

const HouseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
    <path d="M12 3L3 10V21H9V15H15V21H21V10L12 3Z" fill="white" />
    <rect x="10" y="15" width="4" height="6" rx="0.5" fill="#5BBF2A" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-[#0D1A08] text-white pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">

          {/* Logo & tagline */}
          <div className="md:col-span-5 space-y-6">
            <Link to="/" className="flex items-center gap-3 select-none">
              <div className="w-10 h-10 bg-[#5BBF2A] rounded-xl flex items-center justify-center shrink-0">
                <HouseIcon />
              </div>
              <div className="w-px h-8 bg-[#5BBF2A]" />
              <div className="flex flex-col leading-tight">
                <span className="font-sans font-extrabold text-base text-white leading-tight">Good Choice</span>
                <span className="font-sans text-[10px] text-[#5BBF2A] uppercase tracking-[0.2em]">Bienes Raíces</span>
              </div>
            </Link>

            <p className="font-sans text-sm text-neutral-400 font-light max-w-xs leading-relaxed">
              Tu aliada inmobiliaria de confianza. Te ayudo a encontrar el hogar correcto con acompañamiento profesional en cada paso.
            </p>

            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=100071129507853" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#5BBF2A] hover:border-[#5BBF2A] transition-all duration-300 text-white" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#5BBF2A] hover:border-[#5BBF2A] transition-all duration-300 text-white" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://wa.me/5218001234567" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#5BBF2A] hover:border-[#5BBF2A] transition-all duration-300 text-white" aria-label="WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navegación */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans font-bold text-xs tracking-widest uppercase text-[#5BBF2A]">
              Navegación
            </h4>
            <div className="space-y-3">
              {[
                { href: '/', label: 'Inicio' },
                { href: '/mapa', label: 'Ver Propiedades' },
                { href: '/solicita-inmueble', label: 'Buscar Mi Hogar' },
              ].map(link => (
                <Link key={link.href} to={link.href}
                  className="block font-sans text-sm text-neutral-400 hover:text-[#5BBF2A] transition-colors duration-300">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans font-bold text-xs tracking-widest uppercase text-[#5BBF2A]">
              Contacto
            </h4>
            <div className="space-y-3 font-sans text-sm text-neutral-400">
              <a href="https://wa.me/5218001234567"
                className="flex items-center gap-3 hover:text-[#5BBF2A] transition-colors duration-300">
                <MessageCircle className="w-4 h-4 text-[#5BBF2A]" />
                <span>WhatsApp</span>
              </a>
              <a href="mailto:contacto@goodchoicebr.com"
                className="flex items-center gap-3 hover:text-[#5BBF2A] transition-colors duration-300">
                <Mail className="w-4 h-4 text-[#5BBF2A]" />
                <span>contacto@goodchoicebr.com</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#5BBF2A] shrink-0" />
                <span>México</span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-14 pt-8 border-t border-white/5 text-[10px] text-neutral-600 uppercase tracking-widest flex flex-col sm:flex-row justify-between gap-4">
          <span>© 2026 Good Choice Bienes Raíces • Todos los derechos reservados</span>
          <span>Aviso de Privacidad</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
