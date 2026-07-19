import { motion } from 'motion/react';
import { Lightbulb, Laptop, Gamepad, BarChart2, ArrowRight, LayoutGrid } from 'lucide-react';

interface HeroProps {
  onLearnMoreClick: () => void;
  onProjectsClick: () => void;
  heroImageSrc: string; // compatibility
}

export default function Hero({ onLearnMoreClick, onProjectsClick }: HeroProps) {
  // Mini badges below the CTA buttons (aligned horizontally matching light theme)
  const badges = [
    { label: 'Innovación Metodológica', icon: Lightbulb, iconColor: 'text-[#00A89F]' },
    { label: 'Tecnología Educativa', icon: Laptop, iconColor: 'text-[#00A89F]' },
    { label: 'Gamificación e IA', icon: Gamepad, iconColor: 'text-[#7A288E]' },
    { label: 'Investigación y Evidencia', icon: BarChart2, iconColor: 'text-[#F26522]' },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
        <div className="absolute inset-0 bg-[#F8FAFC] net-grid" />
      </div>

      {/* Perspective grid terrain wave at the bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[350px] perspective-grid z-0 opacity-90 pointer-events-none">
        <div className="w-full h-full perspective-grid-inner" />
        <div className="absolute inset-0 glow-wave" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-7">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center px-4 py-1 rounded-full border border-[#00A89F]/30 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#00A89F] bg-[#00A89F]/5 backdrop-blur-sm"
            >
              Grupo de Innovación Docente
            </motion.div>

            {/* Slogan */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#0B3056] leading-[1.12]"
            >
              Innovamos hoy <br />
              la <span className="bg-gradient-to-r from-[#00A89F] to-[#7A288E] bg-clip-text text-transparent">educación matemática</span> <br />
              del mañana
            </motion.h1>

            {/* Slogan Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-light"
            >
              Investigamos, diseñamos y aplicamos metodologías, tecnologías y recursos
              innovadores para mejorar la enseñanza y el aprendizaje de las matemáticas.
            </motion.p>

            {/* CTA Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              {/* Conoce nuestras líneas */}
              <button
                id="cta-learn-lines"
                onClick={onLearnMoreClick}
                className="group relative flex items-center gap-3 bg-[#F26522] hover:bg-[#d85215] text-white font-bold py-2.5 px-6 rounded-full transition-all duration-300 shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20 cursor-pointer text-sm"
              >
                Conoce nuestras líneas
                <span className="w-6 h-6 bg-white text-[#F26522] rounded-full flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              {/* Ver proyectos */}
              <button
                id="cta-view-projects"
                onClick={onProjectsClick}
                className="flex items-center gap-2 border border-slate-300 hover:border-brand-teal bg-white hover:bg-slate-50 text-[#0B3056] font-medium py-2.5 px-6 rounded-full transition-all duration-300 cursor-pointer text-sm"
              >
                Ver proyectos
                <LayoutGrid className="w-4 h-4 text-slate-500" />
              </button>
            </motion.div>

            {/* Horizontal Pillar Items matching screenshot */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-10 border-t border-slate-200"
            >
              {badges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2 text-slate-700">
                  <badge.icon className={`w-5 h-5 ${badge.iconColor}`} />
                  <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
                    {badge.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="relative w-full max-w-[500px] aspect-square flex items-center justify-center cursor-pointer"
            >
              {/* Floating Mathematical equations (absolute positioned) */}
              
              {/* y = mx + b */}
              <div className="absolute top-[35%] -left-[10%] font-serif text-sm italic text-slate-400 select-none pointer-events-none animate-bounce" style={{ animationDuration: '6s' }}>
                y = mx + b
              </div>

              {/* a^2 + b^2 = c^2 */}
              <div className="absolute bottom-[28%] -right-[5%] font-serif text-sm italic text-slate-400 select-none pointer-events-none animate-bounce" style={{ animationDuration: '8s' }}>
                a² + b² = c²
              </div>

              {/* Coordinates graph drawing (Bottom Left) */}
              <div className="absolute bottom-[10%] left-[5%] opacity-40 text-slate-400 select-none pointer-events-none">
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 5V55H55" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M5 45C15 45 20 20 35 15C50 10 52 5 55 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3"/>
                  <circle cx="35" cy="15" r="3" fill="currentColor"/>
                </svg>
              </div>

              {/* Geometry right-triangle drawing (Middle Right) */}
              <div className="absolute top-[20%] right-[0%] opacity-40 text-slate-400 select-none pointer-events-none">
                <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polygon points="10,60 60,60 60,10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                  <rect x="52" y="52" width="8" height="8" stroke="currentColor" strokeWidth="1"/>
                  <text x="32" y="68" fill="currentColor" fontSize="10" fontFamily="serif" fontStyle="italic">a</text>
                  <text x="64" y="38" fill="currentColor" fontSize="10" fontFamily="serif" fontStyle="italic">b</text>
                  <text x="30" y="30" fill="currentColor" fontSize="10" fontFamily="serif" fontStyle="italic">c</text>
                </svg>
              </div>

              {/* The 3D M Logo Image */}
              <img
                src="/imagen-web.png"
                alt="INNOEDUMAT - Innovación en Educación Matemática"
                className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,168,159,0.15)] select-none pointer-events-none"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
