import { Project, Publication, Member, WorkLine, NewsItem } from './types';

export const WORK_LINES: WorkLine[] = [
  {
    id: 'metodologia',
    title: 'Innovación Metodológica',
    description: 'Investigamos y aplicamos el aprendizaje basado en problemas, modelización matemática, aula invertida (flipped classroom) y metodologías activas en las aulas de primaria, secundaria y universidad.',
    iconName: 'lightbulb',
    color: '#00A89F'
  },
  {
    id: 'tecnologia',
    title: 'Tecnología Educativa',
    description: 'Integramos recursos tecnológicos innovadores como GeoGebra, realidad aumentada, laboratorios virtuales y software interactivo para facilitar la visualización y comprensión matemática.',
    iconName: 'laptop',
    color: '#7A288E'
  },
  {
    id: 'gamificacion',
    title: 'Gamificación e IA',
    description: 'Diseñamos juegos serios, escape rooms didácticos e implementamos algoritmos de IA personalizados para adaptar el ritmo de aprendizaje y potenciar la motivación intrínseca del alumnado.',
    iconName: 'gamepad',
    color: '#F26522'
  },
  {
    id: 'investigacion',
    title: 'Investigación y Evidencia',
    description: 'Analizamos el impacto de nuestras propuestas docentes mediante estudios cuantitativos y cualitativos rigurosos, aportando evidencia científica a la comunidad investigadora internacional.',
    iconName: 'barChart',
    color: '#0B3056'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Matemáticas Manipulativas en la Era Digital',
    description: 'Integración de materiales tangibles tradicionales con apps interactivas en colegios públicos de Extremadura para mejorar el sentido numérico.',
    category: 'metodologia',
    tags: ['Educación Primaria', 'Materiales Manipulativos', 'Geometría'],
    status: 'active',
    coordinator: 'Dr. Manuel Sánchez'
  },
  {
    id: 'p2',
    title: 'GeoGebra 3D y Realidad Aumentada en el Aula',
    description: 'Desarrollo de secuencias didácticas basadas en el modelado tridimensional para la adquisición del pensamiento espacial en Educación Secundaria.',
    category: 'tecnologia',
    tags: ['GeoGebra', 'Secundaria', 'Realidad Aumentada'],
    status: 'active',
    coordinator: 'Dra. María Gómez'
  },
  {
    id: 'p3',
    title: 'Gamificación en el Aprendizaje del Álgebra',
    description: 'Evaluación del uso de mecánicas de rol y escape rooms virtuales para disminuir la ansiedad matemática en el primer curso de universidad.',
    category: 'gamificacion',
    tags: ['Álgebra', 'Gamificación', 'Educación Universitaria'],
    status: 'active',
    coordinator: 'Dr. Alejandro Ortiz'
  },
  {
    id: 'p4',
    title: 'Impacto de la Inteligencia Artificial en el Feedback Matemático',
    description: 'Estudio experimental sobre el uso de tutores inteligentes para la provisión de feedback formativo inmediato en la resolución de problemas.',
    category: 'investigacion',
    tags: ['Inteligencia Artificial', 'Feedback Formativo', 'Estudio Cuantitativo'],
    status: 'completed',
    coordinator: 'Dra. Laura Cáceres'
  },
  {
    id: 'p5',
    title: 'Resolución de Problemas y Modelización en la Escuela Rural',
    description: 'Propuesta de formación docente basada en contextos agrícolas y naturales de Extremadura para modelizar matemáticamente el entorno rural.',
    category: 'metodologia',
    tags: ['Escuela Rural', 'Modelización', 'Formación de Profesores'],
    status: 'completed',
    coordinator: 'Dr. Francisco Javier Silva'
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub1',
    title: 'Evaluating Augmented Reality in Spatial Geometry: A Study with Secondary Students in Extremadura',
    authors: 'Gómez, M., Cáceres, L., & Sánchez, M.',
    journal: 'Journal of Mathematics Education & Technology',
    year: 2025,
    doi: '10.1017/jmet.2025.123',
    category: 'revista'
  },
  {
    id: 'pub2',
    title: 'Ansiedad matemática y gamificación: rompiendo barreras en la transición de Bachillerato a la Universidad',
    authors: 'Ortiz, A., & Silva, F. J.',
    journal: 'Revista de Investigación en Educación Matemática (REDIMAT)',
    year: 2024,
    doi: '10.17583/redimat.14022',
    category: 'revista'
  },
  {
    id: 'pub3',
    title: 'Interactive GeoGebra Booklets for Real-World Problem Solving in Rural Primary Schools',
    authors: 'Sánchez, M., & Gómez, M.',
    journal: 'International Conference on Technology in Mathematics Education (ICTMT 16)',
    year: 2024,
    category: 'congreso'
  },
  {
    id: 'pub4',
    title: 'Didáctica de la Geometría en Primaria: Enfoques Manipulativos y Digitales',
    authors: 'Cáceres, L., Sánchez, M., & Ortiz, A.',
    journal: 'Editorial de la Universidad de Extremadura',
    year: 2023,
    category: 'libro'
  }
];

export const MEMBERS: Member[] = [
  {
    id: 'm1',
    name: 'Dr. Luis Manuel Soto Ardila',
    role: 'Coordinador · Profesor Permanente Laboral',
    department: 'Didáctica de las Matemáticas',
    email: 'luismanuel@unex.es'
  },
  {
    id: 'm2',
    name: 'Dra. Ana Caballero Carrasco',
    role: 'Investigadora · Profesora Titular de Universidad',
    department: 'Didáctica de las Matemáticas',
    email: 'acabcar@unex.es'
  },
  {
    id: 'm3',
    name: 'Dr. Adrián Gordillo Merino',
    role: 'Investigador · Profesor Permanente Laboral',
    department: 'Didáctica de las Matemáticas',
    email: 'adgormer@unex.es'
  },
  {
    id: 'm4',
    name: 'Dr. Raúl Martínez Bohórquez',
    role: 'Investigador · Profesor Sustituto',
    department: 'Matemática Aplicada',
    email: 'raulmb@unex.es'
  },
  {
    id: 'm5',
    name: 'Dr. Javier Matos Palacios',
    role: 'Investigador · Profesor Sustituto',
    department: 'Didáctica de las Ciencias Experimentales',
    email: 'javiermp@unex.es'
  },
  {
    id: 'm6',
    name: 'Dr. José Navarro Garmendia',
    role: 'Investigador · Profesor Titular de Universidad',
    department: 'Geometría y Topología',
    email: 'navarrogarmendia@unex.es'
  }
];

export const NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'INNOEDUMAT presenta resultados en el Congreso de la SEIEM',
    date: '2026-06-15',
    excerpt: 'El grupo de investigación ha expuesto sus avances sobre el modelado con impresión 3D en el aula de bachillerato.',
    category: 'Evento'
  },
  {
    id: 'n2',
    title: 'Abierto el plazo de inscripción para los Talleres Didácticos GeoGebra',
    date: '2026-05-10',
    excerpt: 'Talleres gratuitos dirigidos a docentes en activo de Educación Primaria y Secundaria en la región de Extremadura.',
    category: 'Talleres'
  },
  {
    id: 'n3',
    title: 'Colaboración internacional con la Universidad de Coimbra',
    date: '2026-04-02',
    excerpt: 'Iniciamos un proyecto transfronterizo Alentejo-Centro-Extremadura para promover la resolución de problemas matemáticos reales.',
    category: 'Internacional'
  }
];
