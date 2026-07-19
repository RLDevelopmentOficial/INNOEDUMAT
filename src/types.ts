export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'metodologia' | 'tecnologia' | 'gamificacion' | 'investigacion';
  tags: string[];
  status: 'active' | 'completed';
  coordinator: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi?: string;
  category: 'revista' | 'congreso' | 'libro';
}

export interface Member {
  id: string;
  name: string;
  role: string;
  department: string;
  image?: string;
  email?: string;
}

export interface WorkLine {
  id: string;
  title: string;
  description: string;
  iconName: 'lightbulb' | 'laptop' | 'gamepad' | 'barChart';
  color: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  image?: string;
}
