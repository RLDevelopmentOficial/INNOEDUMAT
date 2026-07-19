import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MEMBERS } from '../data';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  User, 
  ArrowRight,
  School
} from 'lucide-react';

interface ContactFormProps {
  showDirectJoinForm?: boolean;
}

export default function ContactForm({ showDirectJoinForm = false }: ContactFormProps) {
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [role, setRole] = useState('primaria');
  const [message, setMessage] = useState('');
  const [subscribe, setSubscribe] = useState(true);
  
  // Submit animation state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    // Simulate API call to register/contact
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form fields
      setName('');
      setEmail('');
      setInstitution('');
      setMessage('');
    }, 1200);
  };

  return (
    <section className="relative py-24 scroll-mt-24" id="contacto">
      
      {/* Glow overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ROW: Members Directory & Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Members Directory (5 cols) */}
          <div className="lg:col-span-5 text-left space-y-8" id="sobre-nosotros-detalle">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-teal">
                Nuestro Equipo
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B3056]">
                Investigadores <span className="text-brand-teal">INNOEDUMAT</span>
              </h2>
              <p className="text-slate-600 text-sm font-light leading-relaxed">
                Somos profesorado y doctores de la Universidad de Extremadura, de los campus de Cáceres y Badajoz, comprometidos con la transferencia de la investigación educativa a las aulas escolares.
              </p>
            </div>

            {/* Member list stacked */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scroll">
              {MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="bg-white border border-slate-200 p-4 rounded-xl flex items-start gap-4 hover:border-brand-teal/40 transition-all group shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-teal/15 text-brand-teal flex items-center justify-center flex-shrink-0 font-display font-extrabold text-sm group-hover:bg-brand-teal group-hover:text-white transition-all">
                    {member.name.split(' ').pop()?.substring(0, 1) || 'U'}
                  </div>
                  <div className="space-y-1 flex-grow">
                    <h4 className="font-display font-bold text-sm text-[#0B3056] group-hover:text-brand-teal transition-colors">
                      {member.name}
                    </h4>
                    <p className="text-slate-600 text-[11px] font-semibold leading-normal">
                      {member.role}
                    </p>
                    <p className="text-slate-500 text-[10px] flex items-center gap-1.5 font-light">
                      <School className="w-3 h-3 text-brand-purple flex-shrink-0" />
                      {member.department}
                    </p>
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-1 text-[10px] font-mono text-brand-teal hover:underline pt-1.5"
                      >
                        <Mail className="w-2.5 h-2.5" />
                        {member.email}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Form block (7 cols) */}
          <div className="lg:col-span-7" id="join-form-wrapper">
            <div className="glass-card rounded-3xl p-8 border border-slate-200 relative overflow-hidden text-left shadow-lg">
              
              {/* Form title */}
              <div className="space-y-2 mb-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-coral/10 text-xs font-semibold text-brand-coral border border-brand-coral/20">
                  <Sparkles className="w-3.5 h-3.5" />
                  Forma parte del cambio
                </div>
                <h3 className="font-display font-extrabold text-2xl text-[#0B3056]">
                  ¿Quieres colaborar o recibir recursos?
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm font-light">
                  Únete al Grupo como centro colaborador, docente innovador o entérate de nuestros próximos talleres y publicaciones en Extremadura.
                </p>
              </div>

              {/* Form body with status toggle */}
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    {/* Grid Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                          Nombre completo *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            required
                            placeholder="Ej. Ana Pérez"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                          Correo electrónico *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="email"
                            required
                            placeholder="Ej. aperez@colegio.es"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Institution */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Colegio, Instituto o Universidad
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Ej. IES Norba Caesarina (Cáceres)"
                          value={institution}
                          onChange={(e) => setInstitution(e.target.value)}
                          className="w-full bg-white border border-slate-300 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral"
                        />
                      </div>
                    </div>

                    {/* Role selector */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Tu perfil profesional
                      </label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl py-2.5 px-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral"
                      >
                        <option value="primaria">Maestro/a de Educación Primaria</option>
                        <option value="secundaria">Profesor/a de Educación Secundaria / Bachillerato</option>
                        <option value="universidad">Docente / Investigador Universitario</option>
                        <option value="estudiante">Estudiante (Grado / Máster / Doctorado)</option>
                        <option value="otro">Otro perfil interesado</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Cuéntanos en qué te gustaría colaborar o recibir apoyo
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Ej. Me gustaría participar en los talleres de GeoGebra o testear vuestro escape room virtual con mis estudiantes de 3º ESO..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl py-2.5 px-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral resize-none"
                      />
                    </div>

                    {/* Subscription Checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer group select-none">
                      <input
                        type="checkbox"
                        checked={subscribe}
                        onChange={() => setSubscribe(!subscribe)}
                        className="mt-1 rounded text-brand-coral focus:ring-brand-coral bg-white border-slate-300 w-4.5 h-4.5"
                      />
                      <span className="text-xs text-slate-600 leading-normal font-light group-hover:text-[#0B3056] transition-colors">
                        Deseo suscribirme al boletín de INNOEDUMAT para recibir alertas cuando se publiquen nuevos recursos didácticos interactivos.
                      </span>
                    </label>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-[#F26522] hover:bg-[#d85215] disabled:bg-slate-300 text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-md shadow-brand-coral/10 cursor-pointer text-sm"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Enviar solicitud de unión
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  // Success Message Animation
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-5 flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-display font-extrabold text-xl text-[#0B3056]">
                        ¡Solicitud recibida con éxito!
                      </h4>
                      <p className="text-slate-600 text-sm max-w-md mx-auto font-light">
                        Gracias por tu interés en INNOEDUMAT. Un investigador de nuestro grupo se pondrá en contacto contigo a la mayor brevedad posible para formalizar la colaboración.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="flex items-center gap-1 text-xs font-bold text-brand-teal hover:underline uppercase tracking-wider pt-4 cursor-pointer"
                    >
                      Enviar otro mensaje
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
