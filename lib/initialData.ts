export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: 'motion' | 'video' | '3d' | 'graphic';
  categoryLabel: string;
  subCategory?: string;
  description: string;
  client?: string;
  year: string;
  software: string[];
  thumbnail: string;
  videoUrl?: string; // YouTube, Vimeo, or MP4 URL
  externalUrl?: string; // Direct Google Drive or external project link
  modelUrl?: string; // .glb or .gltf URL or preset type
  modelType?: 'glb' | 'cyber-orb' | 'crystal' | 'scifi-ring' | 'torus';
  gallery: string[];
  featured: boolean;
  order: number;
}

export const initialProjects: ProjectItem[] = [
  {
    id: 'kids-movie-trailer-1',
    title: 'Kids Movie Project — Official Trailer',
    slug: 'kids-movie-project-official-trailer',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: 'Trailers',
    description:
      'Vibrant, family-friendly kids movie trailer edited with dynamic pacing, animated titles, sound design, and playful motion graphics.',
    client: 'Kids Movie Project',
    year: '2026',
    software: ['After Effects', 'Premiere Pro', 'Motion Graphics'],
    thumbnail:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
    externalUrl:
      'https://drive.google.com/file/d/1z-_7khXqELMNeV2R71OfFH6-crNJfvOQ/view?usp=sharing',
    gallery: [
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
    ],
    featured: true,
    order: 1,
  },
  {
    id: 'street-food-fiesta-trailer-2',
    title: 'Street Food Fiesta — Event Trailer',
    slug: 'street-food-fiesta-event-trailer',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: 'Trailers',
    description:
      'High-energy promotional trailer for Street Food Fiesta featuring appetizing visuals, fast-cut rhythm, kinetic typography, and upbeat sound sync.',
    client: 'Street Food Fiesta',
    year: '2026',
    software: ['After Effects', 'Premiere Pro', 'Motion Graphics'],
    thumbnail:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop',
    externalUrl:
      'https://drive.google.com/file/d/1_9rYj_PgwfRhQfNcm7_YlZVYX1jk4raZ/view?usp=sharing',
    gallery: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop',
    ],
    featured: true,
    order: 2,
  },
  {
    id: 'kids-promotion-project-3',
    title: 'Kids Promotion Project',
    slug: 'kids-promotion-project',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: 'Promotions',
    description:
      'Playful promotional motion graphics package designed for a kids campaign, featuring colorful animated elements, lively transitions, and engaging visual storytelling.',
    client: 'Kids Promotion',
    year: '2026',
    software: ['After Effects', 'Illustrator', 'Premiere Pro'],
    thumbnail:
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=1200&auto=format&fit=crop',
    externalUrl:
      'https://drive.google.com/file/d/1FRRLHZOLEGynZvobW4hudXr8BC-c3SjX/view?usp=sharing',
    gallery: [
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=1200&auto=format&fit=crop',
    ],
    featured: true,
    order: 3,
  },
  {
    id: 'christmas-project-4',
    title: 'Christmas Broadcast Project',
    slug: 'christmas-broadcast-project',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: 'Upcoming Telecast',
    description:
      'Festive Christmas motion graphics and broadcast promo package — upcoming telecast production featuring seasonal visual effects, lighting, and animated titles.',
    client: 'Christmas Special (Upcoming)',
    year: '2026',
    software: ['After Effects', 'Premiere Pro', 'Photoshop'],
    thumbnail:
      'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1200&auto=format&fit=crop',
    externalUrl:
      'https://drive.google.com/file/d/1bT17ez2bCTGXMQCz9gdljCfhpa2C6_eD/view?usp=sharing',
    gallery: [
      'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1200&auto=format&fit=crop',
    ],
    featured: true,
    order: 4,
  },
  {
    id: 'astra-promotion-trailer-5',
    title: 'Astra Promotion Trailer',
    slug: 'astra-promotion-trailer',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: 'Trailers',
    description:
      'Commercial brand promotion trailer for Astra featuring crisp kinetic typography, dynamic product highlights, and high-impact broadcast motion graphics.',
    client: 'Astra',
    year: '2026',
    software: ['After Effects', 'Premiere Pro', 'Motion Graphics'],
    thumbnail:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    externalUrl:
      'https://drive.google.com/file/d/1OkYzByh-zN0nY2KP0LMGqWw9pTD5EP6E/view?usp=sharing',
    gallery: [
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    ],
    featured: true,
    order: 5,
  },
  {
    id: 'astra-funtown-fiesta-trailer-6',
    title: 'Astra Funtown Fiesta Trailer',
    slug: 'astra-funtown-fiesta-trailer',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: 'Trailers',
    description:
      'Energetic event promo trailer for Astra Funtown Fiesta with vibrant animated titles, upbeat editing, and festival-style motion graphics.',
    client: 'Astra Funtown Fiesta',
    year: '2026',
    software: ['After Effects', 'Premiere Pro', 'Motion Graphics'],
    thumbnail:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
    externalUrl:
      'https://drive.google.com/file/d/1qp53Zn6pPojcQUHx0_0gDgl5GtXMSdJM/view?usp=sharing',
    gallery: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
    ],
    featured: true,
    order: 6,
  },
];
