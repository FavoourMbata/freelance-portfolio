export interface NavLink {
  label: string
  href: string
  id: string
}

export interface HighlightItem {
  id: 'modern' | 'code' | 'problem' | 'client'
  title: string
  description: string
}

export interface ServiceItem {
  id: string
  icon:
    | 'briefcase'
    | 'portfolio'
    | 'landing'
    | 'ecommerce'
    | 'redesign'
    | 'maintenance'
    | 'tutoring'
  title: string
  audience: string
  problem: string
  deliverables: string[]
  benefit: string
  featured?: boolean
  topics?: string[]
}

export interface ExpectationItem {
  number: string
  icon: 'message' | 'target' | 'workflow' | 'shield'
  title: string
  description: string
}

export interface ProjectItem {
  slug: string
  name: string
  category: string
  description: string
  techs: string[]
  liveUrl: string | null
  repoUrl: string | null
  image: string | null
  imageAlt: string
  imageFit?: 'cover' | 'contain'
}

export interface SkillGroup {
  title: string
  description: string
  items: string[]
}

export interface ProcessStep {
  number: string
  icon: 'compass' | 'map' | 'layers' | 'check' | 'rocket'
  title: string
  description: string
  deliverable: string
}

export const SITE = {
  brand: 'Favour Mbata',
  wordmark: 'FAVOUR',
  fullName: 'Favour Ugo Mbata',
  role: 'Web Designer & Developer',
  tagline: 'I craft digital experiences that make brands stand out.',
  url: 'https://favourugombata.xyz',
  location: 'Nigeria',
  availability: 'Available for freelance projects',
  email: 'favourmbata520@gmail.com',
  whatsappDisplay: '+234 810 442 7559',
  whatsappUrl: 'https://wa.me/2348104427559',
  githubUrl: 'https://github.com/Favourmbata',
  githubLabel: 'github.com/Favourmbata',
  linkedinUrl: 'https://linkedin.com/in/favour-mbata-12626a278/',
  linkedinLabel: 'linkedin.com/in/favour-mbata',
  facebookUrl: 'https://web.facebook.com/favour.mbata.2025/',
  facebookLabel: 'facebook.com/favour.mbata.2025',
  instagramUrl: 'https://www.instagram.com/favourmbata520/',
  instagramLabel: '@favourmbata520',
  portraitSrc: '/images/favour-portrait.jpg',
  portraitAlt: 'Favour Ugo Mbata — Web Designer and Developer',
  description:
    'Freelance web designer and developer building modern, responsive, and purposeful websites for businesses, startups, and individuals.',
} as const

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const ABOUT_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'modern',
    title: 'Modern Web Experiences',
    description:
      'Responsive, sharp interfaces built to look refined on phones, tablets, and desktops while guiding visitors effortlessly toward action.',
  },
  {
    id: 'code',
    title: 'Clean, Purposeful Code',
    description:
      'Structured TypeScript, React, and Next.js foundations that stay fast, readable, and straightforward to update as your brand grows.',
  },
  {
    id: 'problem',
    title: 'Problem-First Thinking',
    description:
      'Every layout and feature starts with your actual goal — clearer messaging, stronger trust, or a smoother path from visit to enquiry.',
  },
  {
    id: 'client',
    title: 'Client-Centred Approach',
    description:
      'Direct collaboration, transparent progress updates, and dependable handoff so you always feel informed from kick-off to launch.',
  },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-website',
    icon: 'briefcase',
    title: 'Business Website Development',
    audience: 'Small businesses, agencies & service brands',
    problem:
      'An outdated or missing online presence makes it harder for potential clients to trust your business or understand what you offer.',
    deliverables: [
      'Custom multi-page company or service website',
      'Clear brand messaging & conversion-focused structure',
      'Mobile-first responsive layouts across all devices',
      'Direct contact forms, WhatsApp & social integration',
    ],
    benefit:
      'Establishes instant credibility, presents your offer clearly, and turns visitors into real enquiries.',
  },
  {
    id: 'portfolio-website',
    icon: 'portfolio',
    title: 'Personal Portfolio Website',
    audience: 'Developers, creatives, freelancers & founders',
    problem:
      'Sharing scattered links or generic profiles weakens the impression your work deserves to make.',
    deliverables: [
      'Personal brand positioning & clean profile layout',
      'Structured project showcase with live links & context',
      'Skills, process, and service clarity sections',
      'Easy contact pathways for hiring or freelance leads',
    ],
    benefit:
      'Helps you stand out professionally and attract stronger clients, collaborations, and opportunities.',
  },
  {
    id: 'landing-page',
    icon: 'landing',
    title: 'Landing Page Design & Development',
    audience: 'Startups, product launches & campaign offers',
    problem:
      'Sending traffic to a cluttered general page distracts visitors and lowers enquiry or sign-up rates.',
    deliverables: [
      'Focused single-page layout built around one clear action',
      'Persuasive content hierarchy and visual storytelling',
      'High-contrast call-to-action sections & validated forms',
      'Fast-loading, responsive frontend implementation',
    ],
    benefit:
      'Keeps attention on your offer and gives visitors a clear, friction-free next step.',
  },
  {
    id: 'ecommerce-website',
    icon: 'ecommerce',
    title: 'E-commerce Website Development',
    audience: 'Product brands, boutiques & growing retailers',
    problem:
      'Relying only on DMs or messy catalogues makes browsing, comparing, and ordering harder for customers.',
    deliverables: [
      'Clean online storefront design & responsive layout',
      'Organized product display and browsing views',
      'Intuitive shopping interface & navigation flow',
      'Customer enquiry and order-request pathways',
    ],
    benefit:
      'Gives your products a trustworthy home online and creates a smoother shopping experience.',
  },
  {
    id: 'website-redesign',
    icon: 'redesign',
    title: 'Website Redesign & Modernisation',
    audience: 'Brands outgrowing an older or clunky website',
    problem:
      'Dated visuals, awkward mobile layouts, or confusing navigation drive serious visitors away before they enquire.',
    deliverables: [
      'Modern visual refresh aligned with your current brand',
      'Clearer page flow, spacing, and typography hierarchy',
      'Mobile responsiveness & usability improvements',
      'Frontend polish and performance-minded rebuild',
    ],
    benefit:
      'Elevates how people perceive your brand so your website finally matches the quality of your work.',
  },
  {
    id: 'website-maintenance',
    icon: 'maintenance',
    title: 'Website Maintenance & Updates',
    audience: 'Busy founders & teams with live websites',
    problem:
      'Small bugs, stale content, and broken layouts quietly pile up when there is no dedicated developer to handle them.',
    deliverables: [
      'Text, image, and section content updates',
      'Layout refinements and styling improvements',
      'Responsive display and UI bug corrections',
      'Ongoing frontend checks and practical support',
    ],
    benefit:
      'Keeps your website polished, accurate, and dependable without pulling focus from your business.',
  },
  {
    id: 'web-development-tutoring',
    icon: 'tutoring',
    title: 'Web Development Tutoring',
    audience: 'Beginners, students & aspiring frontend developers',
    problem:
      'Learning web development alone can feel overwhelming — tutorials jump around, concepts stay fuzzy, and it is hard to know how to build real projects with confidence.',
    deliverables: [
      'Guided 1-on-1 or small-group lessons tailored to your pace',
      'Clear breakdowns of HTML, CSS, JavaScript, TypeScript, React & Next.js',
      'Hands-on practice building responsive websites from scratch',
      'Code reviews, debugging support & practical project feedback',
    ],
    benefit:
      'Builds real confidence and job-ready fundamentals so you can understand what you write and ship your own websites.',
    featured: true,
    topics: [
      'HTML & CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Git & GitHub',
    ],
  },
]

export const WHAT_TO_EXPECT: ExpectationItem[] = [
  {
    number: '01',
    icon: 'message',
    title: 'Clear, Jargon-Free Communication',
    description:
      'I keep every conversation simple, honest, and easy to follow. No question is too basic, and you stay informed at every stage without technical overwhelm.',
  },
  {
    number: '02',
    icon: 'target',
    title: 'Purposeful, Goal-Driven Design',
    description:
      'Every section, headline, and button has a reason to be there — built to reflect your brand clearly and help the right visitors take action.',
  },
  {
    number: '03',
    icon: 'workflow',
    title: 'A Calm, Stress-Free Process',
    description:
      'From our first chat to live launch, we move through clear steps with early previews so feedback feels easy and there are no last-minute surprises.',
  },
  {
    number: '04',
    icon: 'shield',
    title: 'Full Commitment to Quality',
    description:
      'Responsive testing, clean maintainable code, and a thoughtful handover — so your website feels solid on day one and stays easy to care for.',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'gamai',
    name: 'Gamai — AI Learning Platform',
    category: 'EdTech · Web Platform',
    description:
      'An AI-powered e-learning and tutoring platform built for schools, companies, and individual learners — combining live instruction, progress tracking, structured e-content, and hybrid tutoring for K-12, external exams, and tech skills.',
    techs: ['Next.js', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://gamai.com.ng/',
    repoUrl: null,
    image: '/images/gamai.jpg',
    imageAlt: 'Gamai AI learning platform preview',
    imageFit: 'cover',
  },
  {
    slug: 'medfair',
    name: 'MedFair — Telemedicine Platform',
    category: 'Healthcare · Landing Page',
    description:
      'A telemedicine platform landing experience focused on connected patient care — enabling visitors to explore doctor booking, instant consultations, and appointment management in one place.',
    techs: ['React', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://medfair-landing-page.vercel.app/',
    repoUrl: null,
    image: '/images/medfair.jpg',
    imageAlt: 'MedFair telemedicine platform preview',
    imageFit: 'cover',
  },
  {
    slug: 'modern-banking-webpage',
    name: 'Modern Baking — Web Page',
    category: 'Landing Page · Concept',
    description:
      'A modern landing page featuring clean visual hierarchy, smooth interface interactions, and clear call-to-action sections.',
    techs: ['React', 'Tailwind CSS', 'GitHub'],
    liveUrl: 'https://modern-baking-webpage.vercel.app/',
    repoUrl: null,
    image: '/images/banking.png',
    imageAlt: 'Modern web page project visual',
    imageFit: 'contain',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend Engineering',
    description: 'Modern frameworks and strongly typed architectures for maintainable web applications.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    title: 'Design & Styling',
    description: 'Responsive, accessible interfaces built with clear hierarchy and intentional spacing.',
    items: ['Tailwind CSS', 'HTML', 'CSS', 'Responsive Web Design'],
  },
  {
    title: 'Integration & Workflow',
    description: 'Connecting live data cleanly and collaborating through reliable version control.',
    items: ['REST APIs', 'Git', 'GitHub'],
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    icon: 'compass',
    title: 'Discovery',
    description:
      'I start by listening — understanding your brand, audience, goals, and the exact problem your website needs to solve.',
    deliverable: 'Clear project brief & aligned goals',
  },
  {
    number: '02',
    icon: 'map',
    title: 'Planning',
    description:
      'Together we map the site structure, content sections, and visual direction so every page has a clear purpose before build begins.',
    deliverable: 'Sitemap, flow & design direction',
  },
  {
    number: '03',
    icon: 'layers',
    title: 'Design & Development',
    description:
      'I design the interface and build it cleanly in code, sharing progress along the way so feedback happens early and smoothly.',
    deliverable: 'Responsive interactive build previews',
  },
  {
    number: '04',
    icon: 'check',
    title: 'Testing & Polish',
    description:
      'Every screen size, link, form, animation, and loading path is checked carefully to ensure a dependable experience.',
    deliverable: 'Cross-device QA & final polish',
  },
  {
    number: '05',
    icon: 'rocket',
    title: 'Launch & Handover',
    description:
      'Once approved, your site goes live cleanly — structured so updates and future growth stay straightforward.',
    deliverable: 'Live deployment & clean codebase',
  },
]
