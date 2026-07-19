import { motion } from 'motion/react';
import { Users, GraduationCap, FileText, Globe } from 'lucide-react';

export default function Stats() {
  const metrics = [
    {
      value: '25+',
      label: 'Miembros',
      icon: Users,
      iconBg: 'bg-[#0077b6]'
    },
    {
      value: '15+',
      label: 'Proyectos activos',
      icon: GraduationCap,
      iconBg: 'bg-[#9d4edd]'
    },
    {
      value: '40+',
      label: 'Publicaciones',
      icon: FileText,
      iconBg: 'bg-[#ff6b35]'
    },
    {
      value: '10+',
      label: 'Colaboraciones internacionales',
      icon: Globe,
      iconBg: 'bg-[#00D2C4]'
    }
  ];

  return (
    <section className="relative py-6 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl py-6 px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 items-center justify-between border border-slate-200"
        >
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-4 text-left ${
                idx !== 3 ? 'lg:border-r lg:border-slate-200 lg:pr-4' : ''
              }`}
            >
              {/* Circular Icon with solid background and white icon */}
              <div className={`w-10 h-10 rounded-full ${metric.iconBg} flex items-center justify-center flex-shrink-0 text-white shadow-sm`}>
                <metric.icon className="w-5 h-5" />
              </div>

              {/* Stacked Value and Label */}
              <div className="flex flex-col justify-center">
                <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B3056] leading-none">
                  {metric.value}
                </span>
                <span className="text-xs sm:text-[13px] font-semibold text-slate-600 mt-1 leading-tight">
                  {metric.label}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
