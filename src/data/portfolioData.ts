export type ProficiencyLevel = 'Exploring' | 'Foundational' | 'Intermediate' | 'Proficient';

export const PROFICIENCY_LEVELS: ProficiencyLevel[] = [
  'Exploring',
  'Foundational',
  'Intermediate',
  'Proficient',
];

export type SkillCategory =
  | 'Programming'
  | 'Database Management'
  | 'Data Analytics'
  | 'Artificial Intelligence';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  defaultLevel: ProficiencyLevel;
  summary: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  fullTitle: string;
  institution: string;
  specialization?: string;
  status: string;
  expectedGraduation?: string;
  summary: string;
}

export interface FocusAreaItem {
  id: string;
  number: string;
  title: string;
  description: string;
  accent: 'violet' | 'emerald';
  iconName: 'bar-chart' | 'pie-chart' | 'code' | 'database' | 'brain' | 'globe';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  technologyNote?: string;
  imageUrl: string;
  imageAlt: string;
  githubUrl?: string;
  featured?: boolean;
}

/**
 * Easy-to-edit portfolio configuration for Madhu G C.
 * Update social profile URLs, project repository links, or skill defaults here.
 */
export const PORTFOLIO_PROFILE = {
  name: 'Madhu G C',
  email: 'gcmadhu00@gmail.com',
  headline: "Hello, I'm Madhu G C – Aspiring Data Analyst & Data Science Enthusiast.",
  roleLine:
    'BCA Graduate | MCA Data Science Student | Python Developer | AI & Machine Learning Enthusiast.',
  heroIntro:
    'Passionate about uncovering patterns in complex datasets, developing reliable Python applications, and exploring applied artificial intelligence and natural language processing.',
  tagline: 'MCA Data Science Student · Aspiring Data Analyst · Python Developer · AI & NLP Enthusiast',
  // Optional: add your own profile photo path (e.g. '/profile.jpg') when ready.
  portraitUrl: '',
  aboutBiography:
    'I am a BCA graduate with a strong interest in Data Science, Data Analytics, Artificial Intelligence, and emerging technologies. I am currently pursuing my postgraduate studies at Chanakya University. I enjoy exploring new technologies, solving problems, developing applications, and transforming data into meaningful insights. My goal is to develop practical technical expertise and build innovative solutions using modern technologies.',
  // Add profile URLs below when available; icons render automatically once set.
  socialLinks: {
    linkedinUrl: '',
    githubUrl: '',
  },
};

export const ABOUT_PILLARS = [
  {
    title: 'Educational Journey',
    detail:
      'Completed BCA at Government Home Science College and currently pursuing MCA in Data Science at Chanakya University (expected 2028).',
  },
  {
    title: 'Technical Interests',
    detail:
      'Focused on data analytics, Python programming, SQL database querying, Power BI visualization, machine learning, and NLP.',
  },
  {
    title: 'Career Ambitions',
    detail:
      'Aspiring to contribute as a Data Analyst, Data Scientist, or Python and AI/ML Developer solving real-world analytical challenges.',
  },
  {
    title: 'Strengths & Mindset',
    detail:
      'Analytical problem solver with a continuous learning mindset, curiosity for emerging tools, and commitment to turning raw data into clarity.',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'mca-chanakya',
    degree: 'MCA',
    fullTitle: 'Master of Computer Applications',
    institution: 'Chanakya University',
    specialization: 'Data Science',
    status: 'Pursuing',
    expectedGraduation: '2028',
    summary:
      'Postgraduate specialization focused on data science foundations, analytical computing, machine learning concepts, and applied software engineering.',
  },
  {
    id: 'bca-ghsc',
    degree: 'BCA',
    fullTitle: 'Bachelor of Computer Applications',
    institution: 'Government Home Science College',
    status: 'Completed',
    summary:
      'Undergraduate foundation in computer applications, programming fundamentals, relational databases, and web technologies.',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    defaultLevel: 'Intermediate',
    summary: 'Core language for scripting, data handling, and NLP experiments.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Programming',
    defaultLevel: 'Intermediate',
    summary: 'Semantic markup for accessible web pages and applications.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Programming',
    defaultLevel: 'Intermediate',
    summary: 'Responsive layouts, typography, and modern interface styling.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming',
    defaultLevel: 'Foundational',
    summary: 'Interactive browser logic and dynamic web functionality.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Database Management',
    defaultLevel: 'Intermediate',
    summary: 'Structured querying, filtering, joins, and analytical data retrieval.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database Management',
    defaultLevel: 'Foundational',
    summary: 'Relational schema design and structured database management.',
  },
  {
    id: 'data-analytics',
    name: 'Data Analytics',
    category: 'Data Analytics',
    defaultLevel: 'Intermediate',
    summary: 'Data cleaning, exploratory analysis, and insight generation.',
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    category: 'Data Analytics',
    defaultLevel: 'Foundational',
    summary: 'Interactive dashboards and visual reporting workflows.',
  },
  {
    id: 'data-visualization',
    name: 'Data Visualization',
    category: 'Data Analytics',
    defaultLevel: 'Intermediate',
    summary: 'Communicating trends clearly through structured charts and views.',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'Artificial Intelligence',
    defaultLevel: 'Foundational',
    summary: 'Supervised and exploratory predictive modeling concepts.',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'Artificial Intelligence',
    defaultLevel: 'Foundational',
    summary: 'Applied intelligent systems and problem-solving architectures.',
  },
  {
    id: 'nlp',
    name: 'Natural Language Processing (NLP)',
    category: 'Artificial Intelligence',
    defaultLevel: 'Foundational',
    summary: 'Text extraction, skill matching, and language analysis.',
  },
];

export const FOCUS_AREAS: FocusAreaItem[] = [
  {
    id: 'data-analytics',
    number: '01',
    title: 'Data Analytics',
    description: 'Data cleaning, exploration, and turning structured datasets into actionable insights.',
    accent: 'violet',
    iconName: 'bar-chart',
  },
  {
    id: 'power-bi',
    number: '02',
    title: 'Power BI',
    description: 'Designing interactive dashboards and clear data visualization layouts for decision-making.',
    accent: 'emerald',
    iconName: 'pie-chart',
  },
  {
    id: 'python-programming',
    number: '03',
    title: 'Python Programming',
    description: 'Writing clean Python scripts and building analytical or utility applications.',
    accent: 'violet',
    iconName: 'code',
  },
  {
    id: 'sql-mysql',
    number: '04',
    title: 'SQL & MySQL',
    description: 'Managing relational databases and writing structured queries for data retrieval.',
    accent: 'emerald',
    iconName: 'database',
  },
  {
    id: 'machine-learning',
    number: '05',
    title: 'Machine Learning',
    description: 'Exploring predictive modelling, feature understanding, and ML experiments.',
    accent: 'violet',
    iconName: 'brain',
  },
  {
    id: 'website-development',
    number: '06',
    title: 'Website Development',
    description: 'Building responsive, accessible websites using HTML, CSS, and JavaScript.',
    accent: 'emerald',
    iconName: 'globe',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resume-nlp',
    title: 'Resume Screening and Skill Recommendation Using NLP',
    subtitle: 'Natural Language Processing Application',
    description:
      'An NLP-based application designed to analyze resumes, extract relevant skills and candidate information, compare them with job requirements, and recommend skills to support learning and career readiness.',
    highlights: [
      'Parses resume text to extract structured skills and core candidate information.',
      'Evaluates alignment between extracted resume skills and target job descriptions.',
      'Identifies missing competencies and recommends relevant skills for further learning.',
    ],
    technologies: ['Python', 'Natural Language Processing (NLP)'],
    technologyNote: 'Confirmed core stack',
    imageUrl: '/src/assets/images/project_nlp_resume_1797560974402.jpg',
    imageAlt: 'Layered glass visualization representing NLP resume parsing and semantic skill nodes',
    githubUrl: '',
    featured: true,
  },
  {
    id: 'vastra-ai',
    title: 'VastraAI',
    subtitle: 'AI Fashion Recommendation & E-Commerce Platform',
    description:
      'An AI-powered fashion recommendation and e-commerce platform that suggests curated outfit products based on uploaded outfit photographs and customer occasion requirements.',
    highlights: [
      'Recommends fashion items from uploaded outfit photographs and user preferences.',
      'Organized across Wedding, Party, Date Night, and Traditional fashion categories.',
      'Includes user signup, authentication, shopping workflow, and admin management features.',
    ],
    technologies: ['AI Recommendation', 'E-Commerce Workflow', 'Authentication & Admin'],
    technologyNote: 'Functional capabilities',
    imageUrl: '/src/assets/images/project_vastra_ai_1797560974454.jpg',
    imageAlt: 'Contemporary Indian wedding and ethnic silk garment display with modern AI interface',
    githubUrl: '',
    featured: false,
  },
  {
    id: 'online-exam-system',
    title: 'Online Examination System',
    subtitle: 'Web-Based Examination Management Application',
    description:
      'A web-based examination management application built to organize, deliver, and manage online examinations in a structured digital environment.',
    highlights: [
      'Centralizes online examination workflows in a browser-accessible interface.',
      'Designed for organized assessment administration and candidate participation.',
    ],
    technologies: ['Web Application'],
    technologyNote: 'Additional technologies pending confirmation',
    imageUrl: '/src/assets/images/project_online_exam_1797560975406.jpg',
    imageAlt: 'Minimalist dark workstation representing a focused digital examination management platform',
    githubUrl: '',
    featured: false,
  },
];
