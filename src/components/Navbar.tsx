import { useState, useEffect } from 'react';
import { Menu, X, Users } from 'lucide-react';

interface NavbarProps {
  onJoinClick: () => void;
}

export default function Navbar({ onJoinClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre nosotros', href: '#sobre-nosotros' },
    { name: 'Líneas de investigación', href: '#lineas' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Publicaciones', href: '#publicaciones' },
    { name: 'Noticias', href: '#noticias' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 py-3 shadow-sm shadow-slate-100/50'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#inicio" className="flex items-center group">
              <img 
                src="/logo-topbar.png" 
                alt="INNOEDUMAT Logo" 
                className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-medium text-sm transition-colors duration-200 relative py-2 ${
                    idx === 0 
                      ? 'text-brand-teal' 
                      : 'text-[#0B3056] hover:text-brand-teal'
                  }`}
                >
                  {link.name}
                  {idx === 0 ? (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-1 bg-brand-teal rounded-full"></span>
                  ) : (
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-teal transition-all duration-300 group-hover:w-full"></span>
                  )}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <button
              id="cta-join-navbar"
              onClick={onJoinClick}
              className="flex items-center gap-2 bg-transparent hover:bg-brand-teal/5 text-[#0B3056] border border-slate-300 hover:border-brand-teal px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 cursor-pointer"
            >
              Únete al grupo
              <Users className="w-4 h-4 text-[#0B3056]/80" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:text-brand-teal hover:bg-slate-100 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
        } bg-white/95 backdrop-blur-lg border-b border-slate-200`}
      >
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-brand-teal hover:bg-slate-50 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 pb-2 px-3 border-t border-slate-100">
            <button
              onClick={() => {
                setIsOpen(false);
                onJoinClick();
              }}
              className="w-full flex items-center justify-center gap-2 bg-brand-coral hover:bg-brand-coral/95 text-white px-5 py-3 rounded-full font-medium text-base transition-colors shadow-lg shadow-brand-coral/10"
            >
              <Users className="w-5 h-5" />
              Únete al grupo
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
