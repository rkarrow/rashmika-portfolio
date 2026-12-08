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
    thumbnail: '/images/kids-movie-cover.jpg',
    externalUrl:
      'https://drive.google.com/file/d/1z-_7khXqELMNeV2R71OfFH6-crNJfvOQ/view?usp=sharing',
    gallery: ['/images/kids-movie-cover.jpg'],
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
    thumbnail: '/images/street-food-cover.jpg',
    externalUrl:
      'https://drive.google.com/file/d/1_9rYj_PgwfRhQfNcm7_YlZVYX1jk4raZ/view?usp=sharing',
    gallery: ['/images/street-food-cover.jpg'],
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
    thumbnail: '/images/kids-promotion-cover.jpg',
    externalUrl:
      'https://drive.google.com/file/d/1FRRLHZOLEGynZvobW4hudXr8BC-c3SjX/view?usp=sharing',
    gallery: ['/images/kids-promotion-cover.jpg'],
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
    thumbnail: '/images/christmas-cover.jpg',
    externalUrl:
      'https://drive.google.com/file/d/1bT17ez2bCTGXMQCz9gdljCfhpa2C6_eD/view?usp=sharing',
    gallery: ['/images/christmas-cover.jpg'],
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
    thumbnail: '/images/astra-amma-cover.jpg',
    externalUrl:
      'https://drive.google.com/file/d/1OkYzByh-zN0nY2KP0LMGqWw9pTD5EP6E/view?usp=sharing',
    gallery: ['/images/astra-amma-cover.jpg'],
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
    thumbnail: '/images/astra-funtown-cover.jpg',
    externalUrl:
      'https://drive.google.com/file/d/1qp53Zn6pPojcQUHx0_0gDgl5GtXMSdJM/view?usp=sharing',
    gallery: ['/images/astra-funtown-cover.jpg'],
    featured: true,
    order: 6,
  },
  {
    id: 'katinaalokaya-poya-7',
    title: 'Katinaalokaya — Poya Broadcast Project',
    slug: 'katinaalokaya-poya-broadcast-project',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: 'Poya Special',
    description:
      'Serene and atmospheric Poya television broadcast motion graphics project for Katinaalokaya, featuring traditional cultural aesthetics, golden lighting, and animated titles.',
    client: 'Poya Broadcast Special',
    year: '2026',
    software: ['After Effects', 'Premiere Pro', 'Photoshop'],
    thumbnail:
      'https://images.unsplash.com/photo-1545156521-77bd85671d30?q=80&w=1200&auto=format&fit=crop',
    externalUrl:
      'https://drive.google.com/file/d/1Rtla1D2X3D_hCrzUCAMKUuWMCeZ_l1nc/view?usp=sharing',
    gallery: [
      'https://images.unsplash.com/photo-1545156521-77bd85671d30?q=80&w=1200&auto=format&fit=crop',
    ],
    featured: true,
    order: 7,
  },
  {
    id: 'hada-bandi-natthala-graphic-8',
    title: 'Hada Bandi Natthala — Key Visual & Typography',
    slug: 'hada-bandi-natthala-key-visual',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    subCategory: 'Key Visual',
    description:
      'Custom Sinhala 3D-style festive typography and broadcast key visual poster designed for Swarnaavahini Hada Bandi Natthala Christmas special.',
    client: 'Swarnaavahini Television',
    year: '2026',
    software: ['Photoshop', 'Illustrator'],
    thumbnail: '/images/hada-bandi-1.jpg',
    gallery: ['/images/hada-bandi-1.jpg', '/images/hada-bandi-singer-2026.jpg'],
    featured: true,
    order: 8,
  },
  {
    id: 'hada-bandi-singer-finance-graphic-9',
    title: 'Hada Bandi Natthala 2026 — Singer Finance Poster',
    slug: 'hada-bandi-natthala-2026-singer-finance',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    subCategory: 'Campaign Poster',
    description:
      'Official seasonal campaign poster for Hada Bandi Natthala 2026 with Singer Finance, combining festive 3D ornaments, custom lettering, and brand composition.',
    client: 'Swarnaavahini × Singer Finance',
    year: '2026',
    software: ['Photoshop', 'Illustrator'],
    thumbnail: '/images/hada-bandi-singer-2026.jpg',
    gallery: ['/images/hada-bandi-singer-2026.jpg', '/images/hada-bandi-1.jpg'],
    featured: true,
    order: 9,
  },
  {
    id: 'elephant-house-wonder-cone-10',
    title: 'Elephant House Wonder Cone — Brand Poster',
    slug: 'elephant-house-wonder-cone-poster',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    subCategory: 'Brand Ad',
    description:
      'Vibrant commercial advertising poster for Elephant House Wonder Cone featuring glowing photo-manipulation, bold display typography, and warm family storytelling.',
    client: 'Elephant House',
    year: '2026',
    software: ['Photoshop', 'Illustrator'],
    thumbnail: '/images/elephant-house-wonder-cone.jpg',
    gallery: ['/images/elephant-house-wonder-cone.jpg'],
    featured: true,
    order: 10,
  },
  {
    id: 'punchi-5-miliyanapathi-trailer-11',
    title: 'Punchi Pahe Miliyanapathi — Trailer',
    slug: 'punchi-pahe-miliyanapathi-trailer',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: 'Trailers',
    description:
      'High-energy television show trailer for Punchi Pahe Miliyanapathi featuring bold 3D metallic Sinhala title animation, broadcast lighting, and dynamic pacing.',
    client: 'Punchi Pahe Miliyanapathi',
    year: '2026',
    software: ['After Effects', 'Premiere Pro', 'Motion Graphics'],
    thumbnail: '/images/punchi-5-miliyanapathi-cover.jpg',
    externalUrl:
      'https://drive.google.com/file/d/1-CbT7-VAPpuvoPCSzdUklnr9V-5boxlo/view?usp=sharing',
    gallery: ['/images/punchi-5-miliyanapathi-cover.jpg'],
    featured: true,
    order: 11,
  },
  {
    id: 'childrens-day-2026-motion-12',
    title: "World Children's Day 2026 — Broadcast Special",
    slug: 'world-childrens-day-2026-broadcast',
    category: 'motion',
    categoryLabel: 'Motion Graphics',
    subCategory: "Children's Day",
    description:
      "Colorful and joyful motion graphics package created for Swarnaavahini World Children's Day 2026 (Loka Lama Dina Samaruma), featuring animated 3D/2D illustrations, rainbow ribbons, and playful typography.",
    client: 'Swarnaavahini Television',
    year: '2026',
    software: ['After Effects', 'Illustrator', 'Premiere Pro'],
    thumbnail: '/images/childrens-day-2026-cover.jpg',
    externalUrl:
      'https://drive.google.com/file/d/1G6hBmA-Un0ZT9f6-wogm4ApBNlDBiuRT/view?usp=sharing',
    gallery: ['/images/childrens-day-2026-cover.jpg'],
    featured: true,
    order: 12,
  },
];
