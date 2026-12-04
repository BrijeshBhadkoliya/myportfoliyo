export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  bgColor: string;
  image: string;
  client: string;
  year: string;
  description: string;
  features: string[];
  spanFull?: boolean;
}

export const TIMELINE_DATA = [
  {
    period: '2020 - Present',
    roles: [
      { title: 'Framer Designer & Developer', company: 'Brunodee Agency' },
      { title: 'Front-End WordPress Developer', company: 'Envato Market' },
    ],
  },
  {
    period: '2013 - 2019',
    roles: [
      { title: 'Webflow Developer & Co-Founder', company: 'Designflow Studio' },
      { title: 'Web Designer', company: 'Freelance' },
      { title: 'Leader Team of Marketing', company: 'AHA Marketing Agency' },
    ],
  },
  {
    period: '20 2013',
    roles: [
      {
        title: 'Bachelor Degree of Information Technology',
        company: 'US RMIT University',
      },
    ],
  },
];

export const SERVICES_DATA = [
  {
    title: 'Website Design',
    description: 'I created digital products with unique ideas use Figma & Framer',
    projectsCount: '24 PROJECTS',
    type: 'design' as const,
  },
  {
    title: 'Development',
    description: 'I build website go live with Framer, Webflow or WordPress',
    projectsCount: '126 PROJECTS',
    type: 'dev' as const,
  },
  {
    title: 'SEO/Marketing',
    description: 'Increase the traffic for your website with SEO optimized',
    projectsCount: '8 PROJECTS',
    type: 'seo' as const,
  },
];

export const SKILLS_DATA = [
  { name: 'Figma', percentage: 92, badge: 'Fg', color: '#F24E1E' },
  { name: 'Framer', percentage: 85, badge: 'Fr', color: '#FFFFFF' },
  { name: 'Webflow', percentage: 80, badge: 'W', color: '#FFFFFF' },
  { name: 'React', percentage: 90, badge: '⚛', color: '#61DAFB' },
  { name: 'WordPress', percentage: 86, badge: 'WP', color: '#FFFFFF' },
  { name: 'Laravel/PHP', percentage: 70, badge: 'Lv', color: '#FF2D20' },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'bureau-architecture',
    title: 'Bureau - Architecture Studio Website',
    category: 'Architecture & 3D CGI',
    tags: ['Figma', 'Framer', 'WordPress'],
    bgColor: '#262626',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    client: 'Bureau Studio NY',
    year: '2025',
    description:
      'A dark architectural studio showcase featuring 3D CGI interior renders, smooth scroll transitions, and custom Framer CMS integration.',
    features: [
      'Interactive 3D architectural gallery',
      'Custom Framer micro-interactions',
      'Sub-second page load performance',
    ],
    spanFull: true,
  },
  {
    id: 'moonex-wordpress',
    title: 'Moonex WordPress Theme',
    category: 'Creative Agency Theme',
    tags: ['WordPress', 'Laravel/PHP'],
    bgColor: '#3A3A3A',
    image:
      'https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=800&q=80',
    client: 'Moonex Digital',
    year: '2024',
    description:
      'Minimalist creative agency WordPress theme with classical sculpture aesthetics and custom PHP backend hooks.',
    features: [
      'Custom Gutenberg & Elementor blocks',
      'Laravel/PHP API license manager',
      'SEO-ready schema markup',
    ],
  },
  {
    id: 'taskly-dashboard',
    title: 'Taskly Dashboard',
    category: 'SaaS Productivity UI',
    tags: ['Figma', 'Webflow'],
    bgColor: '#F6D365',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    client: 'Taskly Inc.',
    year: '2024',
    description:
      'Clean schedule management and team productivity SaaS interface designed in Figma and launched on Webflow.',
    features: [
      'Drag-and-drop daily schedule timeline',
      'Real-time team workload analytics',
      '80+ modular UI components',
    ],
  },
  {
    id: 'hinterland-real-estate',
    title: 'Hinterland - Real Estate Site',
    category: 'Modern Homes Platform',
    tags: ['Figma', 'React'],
    bgColor: '#2B2B2B',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    client: 'Hinterlands Living',
    year: '2025',
    description:
      'Luxury modern homes platform built with React & TypeScript, featuring interactive property filters and virtual walkthroughs.',
    features: [
      'Instant property search & filtering',
      'High-resolution architectural showcase',
      'Direct agent booking workflow',
    ],
    spanFull: true,
  },
  {
    id: 'lewis-portfolio-template',
    title: 'Lewis Portfolio Framer Template',
    category: 'Personal Portfolio Template',
    tags: ['Framer'],
    bgColor: '#232323',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    client: 'Framer Marketplace',
    year: '2025',
    description:
      'Conversion-focused dark portfolio template crafted for independent designers and developers.',
    features: [
      'Zero-code CMS project publishing',
      'Built-in dark theme tokens',
      '100/100 Lighthouse accessibility score',
    ],
    spanFull: true,
  },
];