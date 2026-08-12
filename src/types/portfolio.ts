export type CategoryType = 
  | 'All' 
  | 'Branding' 
  | 'Logos' 
  | 'Posters' 
  | 'Image Editing' 
  | 'AI' 
  | 'UI/UX' 
  | 'Research';

export interface Project {
  id: string;
  title: string;
  category: CategoryType;
  shortDescription: string;
  heroImage: string;
  tags: string[];
  featured?: boolean;
  challenge: string;
  process: string;
  finalOutcome: string;
  gallery: string[];
  technologies: string[];
  lessonsLearned: string[];
  date: string;
  client?: string;
  role?: string;
  liveUrl?: string;
}

export interface Skill {
  name: string;
  category: 'Design' | 'AI' | 'Code' | '3D & Tools';
  icon: string;
  level: number; // 0 - 100
  experience: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  aspectRatio: 'square' | 'portrait' | 'landscape' | 'wide';
  caption: string;
}

export interface AboutInfo {
  name: string;
  roleTitle: string;
  tagline: string;
  bio: string;
  philosophy: string;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    description: string;
  }>;
  tools: string[];
  stats: Array<{
    label: string;
    value: string;
    subtext: string;
  }>;
}
