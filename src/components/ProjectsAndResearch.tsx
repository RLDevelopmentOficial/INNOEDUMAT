import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, PUBLICATIONS, WORK_LINES } from '../data';
import { 
  FolderGit2, 
  BookOpen, 
  Search, 
  Sparkles, 
  ArrowUpRight, 
  BookMarked, 
  Download
} from 'lucide-react';

export default function ProjectsAndResearch() {
  const [activeTab, setActiveTab] = useState<'proyectos' | 'recursos' | 'publicaciones'>('proyectos');
  
  // Project filtering state
  const [projectFilter, setProjectFilter] = useState<string>('todos');
  const [projectSearch, setProjectSearch] = useState<string>('');

  // Publication filter
  const [publicationSearch, setPublicationSearch] = useState<string>('');

  // Resources Data (Light Mode styled)
  const resources = [
    {
      id: 'rec1',
      title: 'Cuaderno GeoGebra Interactivo: Geometría en 3D',
      level: 'Educación Secundaria (1º y 2º ESO)',
      desc: 'Material autodidáctico interactivo desarrollado para modelar poliedros regulares y calcular volúmenes mediante manipulación virtual en tiempo real.',
      views: 342,
      downloads: 129,
      link: 'https://www.geogebra.org',
    },
    {
      id: 'rec2',
      title: 'Escape Room Virtual: La Clave del Álgebra',
      level: 'Educación Secundaria (3º y 4º ESO)',
      desc: 'Secuencia gamificada para afianzar la resolución de sistemas de ecuaciones lineales mediante retos colaborativos online de misterio y lógica.',
      views: 512,
      downloads: 245,
      link: '#',
    },
    {
      id: 'rec3',
      title: 'Guía de Modelización Matemática Rural',
      level: 'Educación Primaria (5º y 6º Primaria)',
      desc: 'Unidad de aprendizaje práctico centrada en modelizar la dehesa de Extremadura, analizando la densidad del ganado y la distribución óptima de cultivos.',
      views: 189,
      downloads: 94,
      link: '#',
    }
  ];

  // Filtering projects
  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesCategory = projectFilter === 'todos' || proj.category === projectFilter;
    const matchesSearch = proj.title.toLowerCase().includes(projectSearch.toLowerCase()) ||
                          proj.description.toLowerCase().includes(projectSearch.toLowerCase()) ||
                          proj.tags.some(t => t.toLowerCase().includes(projectSearch.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Filtering publications
  const filteredPublications = PUBLICATIONS.filter((pub) => {
    return pub.title.toLowerCase().includes(publicationSearch.toLowerCase()) ||
           pub.authors.toLowerCase().includes(publicationSearch.toLowerCase()) ||
           pub.journal.toLowerCase().includes(publicationSearch.toLowerCase());
  });

  return (
    <section className="relative py-24 scroll-mt-24" id="proyectos-y-recursos">
      
      {/* Glow overlays adapted for Light Mode */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-brand-teal/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-brand-coral/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-coral">
            Investigación Aplicada y Práctica
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3056]">
            Resultados, Innovación y <span className="bg-gradient-to-r from-brand-teal to-brand-coral bg-clip-text text-transparent">Recursos Abiertos</span>
          </h2>
          <div className="h-1 w-20 bg-brand-teal mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base font-light">
            Consulta los proyectos que lideramos, descarga recursos didácticos validados en aulas reales o explora nuestras contribuciones científicas indexadas.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-100 border border-slate-200 p-1.5 rounded-full flex flex-wrap gap-1 sm:gap-2 justify-center max-w-2xl w-full">
            
            <button
              id="tab-projects"
              onClick={() => setActiveTab('proyectos')}
              className={`flex items-center gap-2 py-3 px-6 rounded-full font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'proyectos'
                  ? 'bg-brand-teal text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B3056] hover:bg-slate-200/50'
              }`}
            >
              <FolderGit2 className="w-4 h-4" />
              Proyectos
            </button>

            <button
              id="tab-resources"
              onClick={() => setActiveTab('recursos')}
              className={`flex items-center gap-2 py-3 px-6 rounded-full font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'recursos'
                  ? 'bg-brand-coral text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B3056] hover:bg-slate-200/50'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              Recursos Didácticos
            </button>

            <button
              id="tab-publications"
              onClick={() => setActiveTab('publicaciones')}
              className={`flex items-center gap-2 py-3 px-6 rounded-full font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'publicaciones'
                  ? 'bg-brand-purple text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B3056] hover:bg-slate-200/50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Publicaciones Científicas
            </button>

          </div>
        </div>

        {/* Dynamic Tab Content Area */}
        <div className="min-h-[450px]">
          <AnimatePresence mode="wait">
            
            {/* Tab 1: Proyectos */}
            {activeTab === 'proyectos' && (
              <motion.div
                key="proyectos"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
                id="proyectos"
              >
                {/* Search and Filters row */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50 p-5 rounded-2xl border border-slate-200">
                  
                  {/* Category Filter Pills */}
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
                    <button
                      onClick={() => setProjectFilter('todos')}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                        projectFilter === 'todos'
                          ? 'bg-[#00A89F]/10 text-[#00A89F] border-[#00A89F]/30'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Todos
                    </button>
                    {WORK_LINES.map((line) => (
                      <button
                        key={line.id}
                        onClick={() => setProjectFilter(line.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                          projectFilter === line.id
                            ? 'bg-[#00A89F]/10 text-[#00A89F] border-[#00A89F]/30'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {line.title.split(' ')[1] || line.title}
                      </button>
                    ))}
                  </div>

                  {/* Search Bar */}
                  <div className="relative w-full md:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Buscar por título, tag o coordinador..."
                      value={projectSearch}
                      onChange={(e) => setProjectSearch(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl py-2 px-10 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-teal/40"
                    />
                  </div>

                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((proj) => {
                    const lineInfo = WORK_LINES.find(l => l.id === proj.category);
                    return (
                      <motion.div
                        layout
                        key={proj.id}
                        className="glass-card rounded-2xl p-6 border border-slate-200 flex flex-col justify-between hover:border-brand-teal/40 transition-all group text-left"
                      >
                        <div className="space-y-4">
                          {/* Tag & Status */}
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#00A89F] bg-[#00A89F]/10 px-2.5 py-1 rounded-md">
                              {lineInfo?.title}
                            </span>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                              proj.status === 'active'
                                ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                                : 'bg-slate-500/10 text-slate-600 border border-slate-500/20'
                            }`}>
                              {proj.status === 'active' ? 'Activo' : 'Completado'}
                            </span>
                          </div>

                          {/* Title */}
                          <h4 className="font-display font-bold text-lg text-[#0B3056] group-hover:text-[#00A89F] transition-colors">
                            {proj.title}
                          </h4>

                          {/* Description */}
                          <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                            {proj.description}
                          </p>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {proj.tags.map((tag, tIdx) => (
                              <span key={tIdx} className="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Coordinator info */}
                        <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
                          <span className="text-slate-500">Coordinación:</span>
                          <span className="font-semibold text-[#0B3056]">{proj.coordinator}</span>
                        </div>
                      </motion.div>
                    );
                  })}

                  {filteredProjects.length === 0 && (
                    <div className="col-span-full py-16 text-center text-slate-500">
                      No se encontraron proyectos activos con los criterios seleccionados.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Tab 2: Recursos Didácticos */}
            {activeTab === 'recursos' && (
              <motion.div
                key="recursos"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 text-left"
                id="recursos"
              >
                <div className="bg-[#F26522]/5 border border-[#F26522]/20 rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-center justify-between">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F26522]/10 text-xs font-semibold text-[#F26522]">
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      Acceso Abierto (OER)
                    </span>
                    <h3 className="text-lg font-bold text-[#0B3056]">¿Eres docente en Extremadura o fuera?</h3>
                    <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                      Todos nuestros materiales didácticos son de libre descarga y uso pedagógico. Han sido testeados científicamente por investigadores de la UEx.
                    </p>
                  </div>
                  <a
                    href="#contacto"
                    className="flex-shrink-0 bg-[#F26522] hover:bg-[#d85215] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer"
                  >
                    Solicitar materiales físicos
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {resources.map((res) => (
                    <div
                      key={res.id}
                      className="glass-card rounded-2xl p-6 border border-slate-200 flex flex-col justify-between hover:border-[#F26522]/40 hover:shadow-md transition-all group"
                    >
                      <div className="space-y-4">
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#F26522] bg-[#F26522]/10 px-2 py-0.5 rounded">
                          {res.level}
                        </span>
                        <h4 className="font-display font-bold text-lg text-[#0B3056] group-hover:text-[#F26522] transition-colors">
                          {res.title}
                        </h4>
                        <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                          {res.desc}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200 space-y-4">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>Visualizaciones: <strong className="text-slate-700">{res.views}</strong></span>
                          <span>Descargas: <strong className="text-slate-700">{res.downloads}</strong></span>
                        </div>
                        
                        <a
                          href={res.link}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full flex items-center justify-center gap-2 bg-slate-50 hover:bg-[#F26522]/10 hover:text-[#F26522] text-[#0B3056] font-semibold text-xs py-2.5 rounded-xl border border-slate-200 hover:border-[#F26522]/40 transition-all cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Descargar recurso
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab 3: Publicaciones Científicas */}
            {activeTab === 'publicaciones' && (
              <motion.div
                key="publicaciones"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
                id="publicaciones"
              >
                {/* Search controls */}
                <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left gap-4">
                  <div>
                    <h3 className="font-display font-bold text-[#0B3056]">Buscador Académico</h3>
                    <p className="text-slate-600 text-xs font-light">Explora referencias de nuestro grupo indexadas en bases internacionales.</p>
                  </div>
                  <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Filtrar por autores, título de paper o revista..."
                      value={publicationSearch}
                      onChange={(e) => setPublicationSearch(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl py-2 px-10 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-purple/40"
                    />
                  </div>
                </div>

                {/* Publications Stack */}
                <div className="space-y-4">
                  {filteredPublications.map((pub) => (
                    <div
                      key={pub.id}
                      className="glass-card rounded-xl p-5 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left hover:border-[#7A288E]/40 transition-colors"
                    >
                      <div className="space-y-2 flex-grow">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            pub.category === 'revista'
                              ? 'bg-[#7A288E]/10 text-[#7A288E] border border-[#7A288E]/20'
                              : pub.category === 'congreso'
                              ? 'bg-[#00A89F]/10 text-[#00A89F] border border-[#00A89F]/20'
                              : 'bg-[#F26522]/10 text-[#F26522] border border-[#F26522]/20'
                          }`}>
                            {pub.category}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500">Año {pub.year}</span>
                        </div>
                        <h4 className="font-display font-bold text-[#0B3056] text-base sm:text-lg leading-snug">
                          {pub.title}
                        </h4>
                        <p className="text-slate-600 text-xs sm:text-sm">
                          <strong className="text-slate-500">Autores:</strong> {pub.authors}
                        </p>
                        <p className="text-slate-500 text-xs font-light">
                          <strong className="text-slate-600 font-normal">Publicado en:</strong> {pub.journal}
                        </p>
                      </div>

                      {/* DOI click actions */}
                      {pub.doi ? (
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-shrink-0 flex items-center gap-1.5 bg-[#7A288E]/10 hover:bg-[#7A288E]/20 text-[#7A288E] border border-[#7A288E]/20 px-4 py-2 rounded-lg text-xs font-bold transition-all w-full sm:w-auto justify-center cursor-pointer"
                        >
                          Ver DOI
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <div className="flex-shrink-0 px-4 py-2 text-xs font-semibold text-slate-500 border border-transparent">
                          Acceso Abierto
                        </div>
                      )}
                    </div>
                  ))}

                  {filteredPublications.length === 0 && (
                    <div className="py-16 text-center text-slate-500">
                      No se encontraron artículos con la búsqueda especificada.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
