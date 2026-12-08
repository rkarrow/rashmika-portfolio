export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: 'motion' | 'video' | '3d' | 'graphic';
  categoryLabel: string;
  description: string;
  client?: string;
  year: string;
  software: string[];
  thumbnail: string;
  videoUrl?: string; // YouTube, Vimeo, or MP4 URL
  modelUrl?: string; // .glb or .gltf URL or preset type
  modelType?: 'glb' | 'cyber-orb' | 'crystal' | 'scifi-ring' | 'torus';
  gallery: string[];
  featured: boolean;
  order: number;
}

export const initialProjects: ProjectItem[] = [];
