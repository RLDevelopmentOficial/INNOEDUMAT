import { ArrowUp, Mail, MapPin, ExternalLink, School } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-100 border-t border-slate-200 pt-16 pb-8 text-left relative z-10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          
          {/* Column 1: Institutional Intro (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center">
              <img 
                src="/logo-topbar.png" 
                alt="INNOEDUMAT Logo" 
                className="h-10 w-auto object-contain"
              />
            </div>

            <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed max-w-md">
              INNOEDUMAT es un Grupo de Innovación Docente reconocido oficialmente por la Universidad de Extremadura (UEx), dedicado a la investigación, desarrollo y transferencia de innovación en Educación Matemática. Nuestro trabajo se centra en el diseño, implementación y evaluación de metodologías, tecnologías y recursos educativos que contribuyen a mejorar la enseñanza y el aprendizaje de las matemáticas, promoviendo una educación más innovadora, inclusiva y basada en la evidencia.
            </p>

          </div>

          {/* Column 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm text-[#0B3056] uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <a href="#inicio" className="hover:text-brand-teal transition-colors">Inicio</a>
              </li>
              <li>
                <a href="#sobre-nosotros" className="hover:text-brand-teal transition-colors">Quiénes somos</a>
              </li>
              <li>
                <a href="#lineas" className="hover:text-brand-teal transition-colors">Líneas de investigación</a>
              </li>
              <li>
                <a href="#proyectos-y-recursos" className="hover:text-brand-teal transition-colors">Proyectos y Recursos</a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-brand-teal transition-colors">Unirse al Grupo / Contacto</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Institutional Resources (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm text-[#0B3056] uppercase tracking-wider">
              Enlaces Institucionales
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li>
                <a
                  href="https://www.unex.es"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brand-teal transition-colors"
                >
                  Universidad de Extremadura (UEx)
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://sofd.unex.es/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brand-teal transition-colors"
                >
                  Servicio de Orientación y Formación Docente (SOFD)
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.seiem.es"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brand-teal transition-colors"
                >
                  Sociedad Española de Investigación en Educación Matemática (SEIEM)
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Facultades del GID */}
        <div className="py-6 border-b border-slate-200 flex flex-row flex-wrap gap-x-8 gap-y-3 justify-center text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <School className="w-4 h-4 text-brand-teal flex-shrink-0" />
            <span>Facultad de Educación y Psicología · Avda. de Elvas s/n, 06006 Badajoz</span>
          </div>
          <div className="flex items-center gap-2">
            <School className="w-4 h-4 text-brand-purple flex-shrink-0" />
            <span>Escuela de Ingenierías Industriales · Avda. de Elvas s/n, 06006 Badajoz</span>
          </div>
          <div className="flex items-center gap-2">
            <School className="w-4 h-4 text-brand-purple flex-shrink-0" />
            <span>Facultad de Ciencias · Avda. de Elvas s/n, 06071 Badajoz</span>
          </div>
          <div className="flex items-center gap-2">
            <School className="w-4 h-4 text-brand-teal flex-shrink-0" />
            <span>Facultad de Formación del Profesorado · Avda. de la Universidad s/n, 10003 Cáceres</span>
          </div>
        </div>

        {/* BOTTOM: Rights and Scroll-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} INNOEDUMAT | Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={handleScrollToTop}
              className="bg-white hover:bg-brand-teal hover:text-white p-2.5 rounded-xl border border-slate-200 text-slate-700 shadow-sm transition-all cursor-pointer"
              aria-label="Volver arriba"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </footer>
  );
}
