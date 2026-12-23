export interface SkillItem {
  name: string;
  context?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'violet' | 'slate';
  items: SkillItem[];
}

export interface ProjectFeature {
  id: string;
  label: string;
  title: string;
  description: string;
  previewPoints: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  role: string;
  overview: string;
  problemStatement: string;
  solution: string;
  resumeHighlights: string[];
  technologies: string[];
  repoUrl: string;
  repoName: string;
  liveDemoUrl: string | null;
  features: ProjectFeature[];
  architectureNotes: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  specialization?: string;
  duration: string;
  score?: string;
  current?: boolean;
  details: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  category: 'certification' | 'event';
  type: string;
  date?: string;
  topics?: string[];
}

export const PROFILE = {
  name: 'Saketh Kothwal',
  firstName: 'Saketh',
  lastName: 'Kothwal',
  monogram: 'SK',
  roleLine: 'Software Developer & AI/ML Engineering Student',
  degreeShort: 'B.Tech CSE (AI & ML) · 2025–2029',
  university: 'Sreenidhi University',
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, IN',
  phone: '+91 9676700111',
  phoneHref: 'tel:+919676700111',
  email: 'saketh.kothwal@gmail.com',
  githubUsername: 'saketh-1209',
  githubUrl: 'https://github.com/saketh-1209',
  linkedinUrl: 'https://www.linkedin.com/in/saketh-kothwal-627672383/',
  resumePath: '/Saketh_Kothwal_Resume.pdf',
  resumeFilename: 'Saketh_Kothwal_Resume.pdf',
  heroSummary:
    'Computer Science undergraduate specializing in Artificial Intelligence & Machine Learning at Sreenidhi University. Building clean, interactive web products like Orbit Plan AI while strengthening foundations in Python, computer vision, and algorithms.',
  knownLanguages: ['English', 'Telugu', 'Hindi'],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Academic Foundation',
    description:
      'Currently pursuing B.Tech in Computer Science and Engineering with a specialization in AI & Machine Learning at Sreenidhi University (2025–2029 expected), following 97.4% in Intermediate studies at Narayana Junior College.',
  },
  {
    index: '02',
    title: 'AI & Computer Vision Curiosity',
    description:
      'Focused on understanding how intelligent systems perceive visual data — actively studying image classification and convolutional neural networks alongside Python-based data processing and exploratory analysis.',
  },
  {
    index: '03',
    title: 'Product-Minded Engineering',
    description:
      'Enjoy turning practical problems into interactive interfaces. With Orbit Plan AI, I focused on combining destination discovery, maps, dining exploration, and structured itinerary planning into one smooth web experience.',
  },
  {
    index: '04',
    title: 'Problem-Solving Discipline',
    description:
      'Building durable CS fundamentals through structured coursework and certifications in C, Java, Data Structures, OOP, Design & Analysis of Algorithms, Operating Systems, and campus competitions like Debugging Arena 2026.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming Languages',
    subtitle: 'Core languages used across coursework, problem solving, and web projects',
    accent: 'blue',
    items: [
      { name: 'Python', context: 'AI/ML & scripting' },
      { name: 'C', context: 'Data structures & foundations' },
      { name: 'Java', context: 'OOP & NPTEL certified' },
      { name: 'JavaScript', context: 'Used in Orbit Plan AI' },
    ],
  },
  {
    id: 'computer-vision',
    index: '02',
    title: 'Computer Vision & AI/ML',
    subtitle: 'Specialized focus areas listed in academic & technical training',
    accent: 'violet',
    items: [
      { name: 'Image Classification', context: 'Computer vision task' },
      { name: 'Convolutional Neural Networks', context: 'CNN architectures' },
    ],
  },
  {
    id: 'web',
    index: '03',
    title: 'Web & Frontend Development',
    subtitle: 'Technologies applied to build responsive user interfaces',
    accent: 'blue',
    items: [
      { name: 'React', context: 'Orbit Plan AI' },
      { name: 'HTML', context: 'Semantic structure' },
      { name: 'CSS', context: 'Layout & styling' },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Developer Tools & Productivity',
    subtitle: 'Version control and everyday documentation workflows',
    accent: 'slate',
    items: [
      { name: 'GitHub', context: 'Source control & repos' },
      { name: 'MS Word', context: 'Documentation' },
      { name: 'MS Excel', context: 'Spreadsheets & data' },
      { name: 'MS PowerPoint', context: 'Presentations' },
    ],
  },
  {
    id: 'cs-foundations',
    index: '05',
    title: 'CS Foundations & Data Coursework',
    subtitle: 'Verified through certifications from CodeChef, Saylor University, and Future Skills Prime',
    accent: 'violet',
    items: [
      { name: 'Data Structures (C)' },
      { name: 'Object-Oriented Programming (Java)' },
      { name: 'Algorithm Problem Solving' },
      { name: 'Design & Analysis of Algorithms' },
      { name: 'Operating Systems' },
      { name: 'Exploratory Data Analysis' },
      { name: 'Data Processing & Visualization' },
    ],
  },
];

export const FEATURED_PROJECT: Project = {
  id: 'orbit-plan-ai',
  title: 'Orbit Plan AI',
  subtitle: 'AI Powered Smart Travel Planner',
  status: 'Featured Case Study',
  role: 'Developer — Concept, UI & Frontend Implementation',
  overview:
    'Orbit Plan AI is an AI-powered smart travel planning platform designed to help travelers discover destinations, explore curated places based on their preferences, view place-specific photo galleries, locate nearby restaurants, and organize personalized trip itineraries from a single interface.',
  problemStatement:
    'Planning a trip often forces users to jump between multiple disconnected tabs — search engines for destination ideas, map tools for geography, image galleries for visual context, restaurant apps for dining, and separate notes to assemble a day-by-day schedule.',
  solution:
    'Built a unified travel exploration and planning platform using React, JavaScript, HTML, and CSS that brings preference-based destination recommendations, interactive maps, photo galleries, nearby restaurant discovery, and structured itinerary organization together into one streamlined experience.',
  resumeHighlights: [
    'Developed an AI Powered travel planning platform that helps users discover destinations and explore places based on their travel preferences.',
    'Implemented destinations recommendations, interactive maps, place specific photo galleries, and nearby restaurant discovery to provide a seamless travel exploration experience.',
    'Built a travel itinerary feature that helps users organize and plan their trips efficiently.',
  ],
  technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
  repoUrl: 'https://github.com/saketh-1209/Orbit-Plan-AI-AI-Schedule-Planner-',
  repoName: 'saketh-1209/Orbit-Plan-AI-AI-Schedule-Planner-',
  liveDemoUrl: null,
  features: [
    {
      id: 'discovery',
      label: 'Discovery',
      title: 'Preference-Based Destination Recommendations',
      description:
        'Guides users toward relevant destinations and points of interest aligned with their individual travel preferences.',
      previewPoints: [
        'Filter exploration by travel style and trip goals',
        'Surface curated places alongside quick context cards',
        'Move directly from discovery into itinerary building',
      ],
    },
    {
      id: 'maps',
      label: 'Maps',
      title: 'Interactive Maps & Spatial Exploration',
      description:
        'Pairs destination discovery with interactive map views so travelers can understand spatial proximity and plan efficient routes.',
      previewPoints: [
        'Visual placement of recommended stops and attractions',
        'Clustered exploration to reduce travel backtracking',
        'Seamless switching between list and geographic context',
      ],
    },
    {
      id: 'galleries',
      label: 'Galleries',
      title: 'Place-Specific Photo Galleries',
      description:
        'Provides dedicated visual previews for each destination so travelers can evaluate places before adding them to a trip.',
      previewPoints: [
        'Organized imagery tied directly to individual locations',
        'Clear visual hierarchy for fast scanning across options',
        'Supports confident shortlisting while planning',
      ],
    },
    {
      id: 'dining',
      label: 'Dining',
      title: 'Nearby Restaurant Discovery',
      description:
        'Surfaces dining spots near planned destinations so meals fit naturally into the overall exploration workflow.',
      previewPoints: [
        'Contextual restaurant discovery near selected attractions',
        'Integrated directly into the planning view rather than separate apps',
        'Pairs neatly with morning, lunch, and evening schedule slots',
      ],
    },
    {
      id: 'itinerary',
      label: 'Itinerary',
      title: 'Structured Trip Itinerary Organizer',
      description:
        'Helps users assemble, organize, and refine their trip plans into a clear, actionable schedule.',
      previewPoints: [
        'Day-wise organization of destinations and activities',
        'Clear sequence to manage time across stops efficiently',
        'Single consolidated plan replacing scattered notes',
      ],
    },
  ],
  architectureNotes: [
    'Component-driven frontend structured in React to keep discovery, maps, galleries, dining, and itinerary modules modular and maintainable.',
    'Clean separation between UI state and travel exploration views using modern JavaScript, semantic HTML, and responsive CSS.',
    'Designed around a progressive planning flow: define preferences → discover places → inspect maps & photos → add nearby dining → organize trip itinerary.',
    'Note on repository status: The public GitHub repository currently hosts the project README; full source code and live deployment link can be linked once pushed.',
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'sreenidhi',
    institution: 'Sreenidhi University',
    location: 'Hyderabad, India',
    degree: 'B.Tech in Computer Science and Engineering',
    specialization: 'Artificial Intelligence and Machine Learning',
    duration: '2025 – 2029 (Expected)',
    current: true,
    details:
      'Pursuing core computer science engineering alongside specialized coursework in Artificial Intelligence, Machine Learning, computer vision, and active participation in campus technical events including Build-AI-thon, Mobile App Development Workshop, Cognitive Skills Championship, and Debugging Arena 2026.',
  },
  {
    id: 'narayana',
    institution: 'Narayana Junior College',
    location: 'Hyderabad, India',
    degree: 'Intermediate Education',
    duration: '2023 – 2025',
    score: '97.4%',
    details:
      'Completed Intermediate studies with a strong academic standing of 97.4%, building analytical and mathematical rigor ahead of undergraduate engineering.',
  },
  {
    id: 'johnson',
    institution: 'Johnson Grammar School',
    location: 'Hyderabad, India',
    degree: 'Secondary Schooling',
    duration: '2023',
    score: '87%',
    details: 'Completed secondary schooling in Hyderabad with an aggregate score of 87%.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'codechef-bundle',
    title: 'Core Programming, Algorithms & Frontend Track',
    issuer: 'CodeChef',
    category: 'certification',
    type: '6 Certificates',
    topics: [
      'Programming using C',
      'Data Structures using C',
      "OOP's using Java",
      'Algorithm Problem Solving',
      'Design and Analysis of Algorithms',
      'Full Stack Development - Front End',
    ],
  },
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'Swayam NPTEL',
    category: 'certification',
    type: 'Course Certificate',
  },
  {
    id: 'saylor-os',
    title: 'Operating System',
    issuer: 'Saylor University',
    category: 'certification',
    type: 'Course Certificate',
  },
  {
    id: 'fsp-data',
    title: 'Data Analysis, Acquisition & Visualization',
    issuer: 'Future Skills Prime',
    category: 'certification',
    type: '3 Modules',
    topics: [
      'Exploratory Data Analysis',
      'Acquiring Data',
      'Data Processing and Visualization',
    ],
  },
  {
    id: 'isb-climate',
    title: 'Climate Change',
    issuer: 'Indian School of Business',
    category: 'certification',
    type: 'Course Certificate',
  },
  {
    id: 'sreenidhi-debugging',
    title: 'Debugging Arena 2026',
    issuer: 'Sreenidhi University',
    category: 'event',
    type: 'Participation',
    date: '2026',
  },
  {
    id: 'sreenidhi-buildaithon',
    title: 'Build-AI-thon',
    issuer: 'Sreenidhi University',
    category: 'event',
    type: 'Certificate of Participation',
  },
  {
    id: 'sreenidhi-mobile',
    title: 'Mobile App Development Workshop',
    issuer: 'Sreenidhi University',
    category: 'event',
    type: 'Workshop',
  },
  {
    id: 'sreenidhi-cognitive',
    title: 'Cognitive Skills Championship',
    issuer: 'Sreenidhi University',
    category: 'event',
    type: 'Participation',
  },
];
