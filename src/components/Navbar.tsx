import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';

const HouseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
    <path d="M12 3L3 10V21H9V15H15V21H21V10L12 3Z" fill="white" />
    <rect x="10" y="15" width="4" height="6" rx="0.5" fill="#5BBF2A" />
  </svg>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/mapa', label: 'Ver Propiedades' },
    { href: '/solicita-inmueble', label: 'Buscar Mi Hogar' },
  ];

  const onDark = !isScrolled && isHomePage;

  return (
    <div className="fixed top-0 left-0 w-full z-50 transition-all duration-500 flex justify-center px-4 py-4 md:px-6">
      <nav
        className={`w-full max-w-[92%] md:max-w-[88%] flex justify-between items-center transition-all duration-500 px-6 py-3 md:px-10 ${
          isScrolled || !isHomePage
            ? 'rounded-2xl bg-white/95 backdrop-blur-xl border border-[#5BBF2A]/20 shadow-[0_4px_24px_rgba(0,0,0,0.08)] mt-2'
            : 'bg-transparent border-transparent'
        }`}
      >
        {/* Logo Good Choice */}
        <Link to="/" className="flex items-center gap-2.5 z-50 select-none">
          <div className="w-8 h-8 bg-[#5BBF2A] rounded-lg flex items-center justify-center shrink-0">
            <HouseIcon />
          </div>
          <div className="w-px h-7 bg-[#5BBF2A]" />
          <div className="flex flex-col leading-tight">
            <span className={`font-sans font-extrabold text-sm leading-tight tracking-tight ${onDark ? 'text-white' : 'text-[#111A0A]'}`}>
              Good Choice
            </span>
            <span className="font-sans font-medium text-[10px] leading-none tracking-[0.2em] uppercase text-[#5BBF2A]">
              Bienes Raíces
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className={`hidden md:flex gap-8 text-[11px] uppercase tracking-widest font-sans font-semibold items-center ${onDark ? 'text-white/90' : 'text-[#111A0A]/80'}`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="hover:text-[#5BBF2A] transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#5BBF2A] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA WhatsApp */}
        <div className="hidden md:flex items-center">
          <a
            href="https://wa.me/5218001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5BBF2A] text-white hover:bg-[#4AAF1F] active:scale-95 transition-all duration-300 text-xs font-sans font-bold tracking-wider shadow-md"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Botón hamburguesa */}
        {!isMobileMenuOpen && (
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className={`md:hidden p-1 transition-colors ${onDark ? 'text-white' : 'text-[#111A0A]'} hover:text-[#5BBF2A]`}
            aria-label="Abrir menú"
          >
            <Menu className="w-6 h-6" />
          </button>
        )}
      </nav>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 w-screen h-screen bg-white z-[999] flex flex-col items-center justify-center gap-8 px-6">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-4 text-[#111A0A] hover:text-[#5BBF2A] transition-colors"
            aria-label="Cerrar menú"
          >
            <X className="w-7 h-7" />
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#5BBF2A] rounded-xl flex items-center justify-center">
              <HouseIcon />
            </div>
            <div className="w-px h-8 bg-[#5BBF2A]" />
            <div className="flex flex-col leading-tight">
              <span className="font-sans font-extrabold text-lg text-[#111A0A]">Good Choice</span>
              <span className="font-sans text-xs text-[#5BBF2A] uppercase tracking-[0.2em]">Bienes Raíces</span>
            </div>
          </div>

          <div className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-sans font-bold text-2xl text-[#111A0A] hover:text-[#5BBF2A] transition-colors uppercase tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href="https://wa.me/5218001234567"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-[#5BBF2A] text-white hover:bg-[#4AAF1F] transition-all duration-300 text-sm font-sans font-bold tracking-wider mt-4"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
