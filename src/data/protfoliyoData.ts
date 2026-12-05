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

import {
  SiNodedotjs,
  SiExpress,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiVite,
  SiRedux,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiMariadb,
  SiRedis,
  SiSocketdotio,
  SiCloudflare,
  SiC,
  SiCplusplus,
  SiGit,
} from 'react-icons/si';

export const TIMELINE_DATA = [
 {
    period: '2025 - 2026',
    roles: [
      { title: 'Backend Developer', company: 'CSCODETECH' },
    ],
  },
  {
    period: '2023 - 2026',
    roles: [
      {
        title: 'Bachelor of Computer Applications (B.C.A)',
        company: 'Swarrnim Startup & Innovation University (SSIU)',
      },
      {
        title: 'Certificate in Back-end Development (2023 - 2024)',
        company: 'Red & White Multimedia Education',
      },
    ],
  },
  {
    period: '2022 - 2023',
    roles: [
      {
        title: 'Higher Secondary Certificate (HSC - 12th)',
        company: 'Unity Public School',
      },
    ],
  },
];

export const SERVICES_DATA = [
  {
    title: 'Backend & REST API Development',
    description:
      'I build scalable, secure RESTful APIs and server-side architectures using Node.js, Express.js, and TypeScript',
    projectsCount: '8+ PROJECTS',
    type: 'dev' as const,
  },
  {
    title: 'Database Design & Optimization',
    description:
      'I design, structure, and optimize relational and NoSQL databases using MongoDB, PostgreSQL, MySQL, and Redis',
    projectsCount: '5+ PROJECTS',
    type: 'database' as const,
  }
];

export const SKILLS_DATA = [
  { name: 'Node.js', percentage: 94, badge: SiNodedotjs, color: '#339933' },
  { name: 'Express.js', percentage: 92, badge: SiExpress, color: '#FFFFFF' },
  { name: 'JavaScript', percentage: 92, badge: SiJavascript, color: '#F7DF1E' },
  { name: 'TypeScript', percentage: 85, badge: SiTypescript, color: '#3178C6' },
  { name: 'React', percentage: 88, badge: SiReact, color: '#61DAFB' },
  { name: 'Vite', percentage: 86, badge: SiVite, color: '#646CFF' },
  { name: 'Redux', percentage: 84, badge: SiRedux, color: '#764ABC' },
  { name: 'MongoDB', percentage: 90, badge: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', percentage: 86, badge: SiPostgresql, color: '#4169E1' },
  { name: 'MySQL', percentage: 88, badge: SiMysql, color: '#4479A1' },
  { name: 'MariaDB', percentage: 86, badge: SiMariadb, color: '#003545' },
  { name: 'Redis', percentage: 82, badge: SiRedis, color: '#DC382D' },
  { name: 'Socket.IO', percentage: 84, badge: SiSocketdotio, color: '#FFFFFF' },
  { name: 'Cloudflare', percentage: 82, badge: SiCloudflare, color: '#F38020' },
  { name: 'C', percentage: 80, badge: SiC, color: '#A8B9CC' },
  { name: 'C++', percentage: 82, badge: SiCplusplus, color: '#00599C' },
  { name: 'Git & GitHub', percentage: 90, badge: SiGit, color: '#F05032' },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'clocker-hrms',
    title: 'Clocker - Employee Management & Attendance System',
    category: 'HRMS & Workforce Automation',
    tags: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'RBAC'],
    bgColor: '#262626',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    client: 'Enterprise HRMS',
    year: '2025',
    description:
      'An automated HRMS platform designed to streamline employee management, attendance tracking, payroll processing, and internal HR operations.',
    features: [
      'Attendance, working hours & overtime tracking',
      'Automated payroll and leave management',
      'Employee profiles, document vault & Role-Based Access Control (RBAC)',
      'Announcements, warnings & real-time internal chat',
    ],
    spanFull: true,
  },
  {
    id: 'astrology-saas',
    title: 'Astrology SaaS Platform',
    category: 'Multi-Tenant Consultation SaaS',
    tags: ['Node.js', 'Express.js', 'MySQL', 'Socket.IO', 'Redis', 'BullMQ', 'JWT', 'OAuth'],
    bgColor: '#2B2B2B',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    client: 'Multi-Tenant SaaS',
    year: '2026',
    description:
      'A multi-tenant astrology platform offering AI-powered horoscope analysis, live audio/video consultations, per-minute wallet billing, and subscription services.',
    features: [
      'AI-powered astrology chat & automated horoscope analysis',
      'Real-time audio/video consultations & Socket.IO chat',
      'Per-minute billing, wallet, gifts & subscription management',
      'Integrated e-commerce store & background job queues with Redis/BullMQ',
    ],
  },
  {
    id: 'school-bus-saas',
    title: 'School Bus Management SaaS Platform',
    category: 'Real-Time Fleet & EdTech SaaS',
    tags: ['Node.js', 'Express.js', 'MySQL', 'Socket.IO', 'JWT'],
    bgColor: '#3A3A3A',
    image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=80',
    client: 'EdTech Transportation SaaS',
    year: '2025',
    description:
      'A SaaS-based school transportation system engineered to manage students, drivers, buses, live GPS tracking, and daily trip safety.',
    features: [
      'Real-time bus GPS tracking via Socket.IO',
      'Student pickup & drop monitoring with instant parent notifications',
      'Student, driver, attendance & transport fee management',
      'Multi-school subscription management',
    ],
  },
  {
    id: 'healthcare-telemedicine',
    title: 'Healthcare & Telemedicine Platform',
    category: 'HealthTech & Telemedicine Ecosystem',
    tags: ['Node.js', 'Express.js', 'MySQL', 'Socket.IO', 'JWT', 'OAuth'],
    bgColor: '#232323',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    client: 'Digital Health Platform',
    year: '2026',
    description:
      'An integrated healthcare ecosystem connecting patients, doctors, hospitals, diagnostic laboratories, and medical stores on a unified backend.',
    features: [
      'Doctor and hospital discovery with online appointment booking',
      'Real-time audio/video consultations & live patient-doctor chat',
      'Laboratory test booking & digital health records (EHR) management',
      'Online medicine ordering and doorstep delivery tracking',
    ],
    spanFull: true,
  },
];