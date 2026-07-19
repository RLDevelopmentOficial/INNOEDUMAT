import { motion } from 'motion/react';
import { Users2, Beaker, FolderKanban, BookOpenCheck, ArrowRight, Lightbulb, Compass, Award, Gamepad, Laptop, Brain, HeartHandshake, Triangle } from 'lucide-react';

interface WorkLinesProps {
  onCardClick: (sectionId: string) => void;
}

export default function WorkLines({ onCardClick }: WorkLinesProps) {
  
  // 1. The 4 columns/cards from the screenshot
  const screenshotCards = [
    {
      id: 'sobre-nosotros',
      title: 'Quiénes somos',
      desc: 'Profesorado universitario unido por la pasión de transformar la educación matemática.',
      icon: Users2,
      iconColor: 'text-white',
      iconBg: 'bg-[#00A89F]',
      actionText: 'Más información',
      color: 'hover:border-[#00A89F]/30',
      textColor: 'text-[#00A89F]'
    },
    {
      id: 'lineas',
      title: 'Líneas de investigación',
      desc: 'Exploramos nuevas metodologías, tecnologías e ideas para afrontar los retos educativos actuales.',
      icon: Beaker,
      iconColor: 'text-white',
      iconBg: 'bg-[#7A288E]',
      actionText: 'Explorar líneas',
      color: 'hover:border-[#7A288E]/30',
      textColor: 'text-[#7A288E]'
    },
    {
      id: 'proyectos',
      title: 'Proyectos activos',
      desc: 'Desarrollamos proyectos innovadores con impacto real en aulas y comunidades educativas.',
      icon: FolderKanban,
      iconColor: 'text-white',
      iconBg: 'bg-[#F26522]',
      actionText: 'Ver proyectos',
      color: 'hover:border-[#F26522]/30',
      textColor: 'text-[#F26522]'
    },
    {
      id: 'publicaciones',
      title: 'Publicaciones',
      desc: 'Difundimos nuestro trabajo en revistas, congresos y otros medios académicos de referencia.',
      icon: BookOpenCheck,
      iconColor: 'text-white',
      iconBg: 'bg-[#0077b6]',
      actionText: 'Ver publicaciones',
      color: 'hover:border-[#0077b6]/30',
      textColor: 'text-[#00A89F]'
    }
  ];

  // 2. The research lines cards
  const linesOfWork = [
    {
      title: 'Innovación en Didáctica de las Matemáticas',
      desc: 'Diseño, implementación y evaluación de metodologías activas para la enseñanza y aprendizaje de las matemáticas en todos los niveles educativos.',
      features: ['Metodologías activas', 'Aprendizaje basado en problemas', 'Modelización matemática'],
      icon: Lightbulb,
      color: 'from-brand-teal/15 via-brand-teal/5 to-transparent',
      badgeColor: 'bg-brand-teal/10 text-brand-teal',
      targetId: '#sobre-nosotros'
    },
    {
      title: 'Geometría, Topología y Matemáticas Aplicadas',
      desc: 'Innovación en la enseñanza de la geometría, la topología y las matemáticas aplicadas mediante recursos manipulativos y digitales.',
      features: ['Geometría dinámica', 'Visualización 3D', 'Modelado topológico'],
      icon: Triangle,
      color: 'from-blue-100/50 via-blue-50/30 to-transparent',
      badgeColor: 'bg-blue-100 text-blue-700',
      targetId: '#sobre-nosotros'
    },
    {
      title: 'Gamificación y Aprendizaje Basado en Juegos',
      desc: 'Desarrollo de experiencias lúdicas, escape rooms y juegos serios para fomentar la motivación y el compromiso del alumnado con las matemáticas.',
      features: ['Escape rooms didácticos', 'Juegos serios', 'Narrativas gamificadas'],
      icon: Gamepad,
      color: 'from-brand-coral/15 via-brand-coral/5 to-transparent',
      badgeColor: 'bg-brand-coral/10 text-brand-coral',
      targetId: '#sobre-nosotros'
    },
    {
      title: 'Tecnología Educativa en Educación Superior',
      desc: 'Integración de herramientas digitales, plataformas interactivas y laboratorios virtuales para la enseñanza de las matemáticas en el ámbito universitario.',
      features: ['GeoGebra avanzado', 'Realidad aumentada', 'Laboratorios virtuales'],
      icon: Laptop,
      color: 'from-brand-purple/15 via-brand-purple/5 to-transparent',
      badgeColor: 'bg-brand-purple/10 text-brand-purple',
      targetId: '#sobre-nosotros'
    },
    {
      title: 'Inteligencia Artificial aplicada a la Educación Matemática',
      desc: 'Investigación y aplicación de técnicas de IA para personalizar el aprendizaje, generar feedback adaptativo y analizar el rendimiento matemático.',
      features: ['Tutores inteligentes', 'Feedback adaptativo', 'Analítica del aprendizaje'],
      icon: Brain,
      color: 'from-indigo-100/50 via-indigo-50/30 to-transparent',
      badgeColor: 'bg-indigo-100 text-indigo-700',
      targetId: '#sobre-nosotros'
    },
    {
      title: 'Atención a la diversidad en el aula de Matemáticas',
      desc: 'Diseño de estrategias y recursos inclusivos que atiendan a la diversidad del alumnado, garantizando la equidad en el aprendizaje matemático.',
      features: ['Educación inclusiva', 'Recursos adaptativos', 'Atención a NEAE'],
      icon: HeartHandshake,
      color: 'from-rose-100/50 via-rose-50/30 to-transparent',
      badgeColor: 'bg-rose-100 text-rose-700',
      targetId: '#sobre-nosotros'
    },
  ];

  return (
    <div className="space-y-24">
      
      {/* 1. ROW OF 4 CARDS (Exact match to screenshot structure) */}
      <section id="sobre-nosotros" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {screenshotCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => onCardClick(card.id)}
              className={`glass-card rounded-2xl p-6 flex flex-col justify-between text-left border border-slate-200 cursor-pointer glass-card-hover ${card.color}`}
            >
              <div className="space-y-4">
                {/* Icon wrapper - solid round circle */}
                <div className={`w-12 h-12 rounded-full ${card.iconBg} flex items-center justify-center ${card.iconColor} shadow-sm`}>
                  <card.icon className="w-5 h-5" />
                </div>
                {/* Title */}
                <h3 className="font-display font-bold text-base text-[#0B3056]">
                  {card.title}
                </h3>
                {/* Description */}
                <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-light">
                  {card.desc}
                </p>
              </div>

              {/* Action indicator */}
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider group">
                <span className={`text-[11px] group-hover:underline ${card.textColor}`}>
                  {card.actionText}
                </span>
                <ArrowRight className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-1 ${card.textColor}`} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. THE 3-COLUMN "NUESTRAS LÍNEAS DE TRABAJO" GRID */}
      <section id="lineas" className="relative py-20 bg-slate-100/50 border-y border-slate-200 scroll-mt-24">
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-brand-teal/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3056]">
              Nuestras <span className="text-brand-teal">Líneas de Trabajo</span>
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-brand-teal to-brand-purple mx-auto rounded-full" />
            <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed">
              Nuestra investigación se organiza en torno a seis líneas estratégicas que abordan desde la innovación didáctica y tecnológica hasta la atención a la diversidad y la formación del profesorado.
            </p>
          </div>

          {/* Grid Layout of 3 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {linesOfWork.map((line, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`glass-card rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between group hover:shadow-lg transition-all duration-300`}
              >
                {/* Header Banner color */}
                <div className={`p-8 bg-gradient-to-b ${line.color} flex-grow text-left space-y-5`}>
                  
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl ${line.badgeColor} flex items-center justify-center mb-6`}>
                    <line.icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#0B3056]">
                    {line.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed font-light">
                    {line.desc}
                  </p>

                  {/* Features Bullet List */}
                  <div className="pt-6 border-t border-slate-200">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                      Enfoques clave:
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                      {line.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F26522]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer click actions */}
                <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                  <a
                    href={line.targetId}
                    className="text-xs font-bold uppercase tracking-wider text-[#0B3056] group-hover:text-brand-teal transition-colors flex items-center gap-1.5"
                  >
                    Explorar más
                    <ArrowRight className="w-4 h-4 text-brand-teal" />
                  </a>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">
                    INNOEDUMAT · UEx
                  </span>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
