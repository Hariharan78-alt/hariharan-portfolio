import type { Project, SkillCategory } from '@/types';

export const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
];

export const STATS = [
  { label: 'Projects Built', value: 10, suffix: '+' },
  { label: 'Technologies', value: 15, suffix: '+' },
  { label: 'Years Learning', value: 4, suffix: '' },
  { label: 'AI / ML Projects', value: 6, suffix: '+' },
];

/* =========================================================
   EXPERIENCE / TIMELINE
   ========================================================= */

export const TIMELINE = [
  {
    year: '2026',
    title: 'Python Developer',
    description:
      'Building Python-based applications, backend services, REST APIs, automation workflows, and intelligent software systems using modern Python technologies.',
    location: 'INDIA',
    type: 'work',
    icon: 'briefcase',
  },
  {
    year: '2025',
    title: 'Backend & AI Development',
    description:
      'Developing backend applications with Python, FastAPI, databases, machine learning, and AI technologies through practical projects.',
    location: 'INDIA',
    type: 'internship',
    icon: 'code',
  },
  {
    year: '2024',
    title: 'Python & Software Development',
    description:
      'Building practical software applications while developing strong foundations in Python, APIs, databases, problem solving, and software engineering.',
    location: 'INDIA',
    type: 'education',
    icon: 'graduation-cap',
  },
  {
    year: '2024',
    title: 'AI & Machine Learning Projects',
    description:
      'Exploring machine learning, computer vision, generative AI, and intelligent application development through hands-on projects.',
    location: 'INDIA',
    type: 'achievement',
    icon: 'brain',
  },
];

/* =========================================================
   WHY HIRE ME
   ========================================================= */

export const ACHIEVEMENTS = [
  {
    title: 'Python-First Development',
    year: 'CORE',
    description:
      'Focused on building practical software solutions with Python, backend frameworks, APIs, automation, and clean application architecture.',
    icon: 'code',
  },
  {
    title: 'Backend Engineering',
    year: 'FOCUS',
    description:
      'Experienced in designing REST APIs, working with databases, integrating services, and developing reliable backend systems.',
    icon: 'server',
  },
  {
    title: 'AI & Machine Learning',
    year: 'EXPLORE',
    description:
      'Hands-on experience exploring machine learning, computer vision, generative AI, and intelligent software applications.',
    icon: 'brain',
  },
  {
    title: 'Problem Solver',
    year: 'MINDSET',
    description:
      'Enjoys breaking complex problems into practical solutions, learning new technologies, and continuously improving development skills.',
    icon: 'lightbulb',
  },
  {
    title: 'Continuous Learner',
    year: 'ALWAYS',
    description:
      'Constantly expanding technical knowledge through projects, experimentation, and hands-on development with modern technologies.',
    icon: 'rocket',
  },
  {
    title: 'Ready to Build',
    year: 'NEXT',
    description:
      'Looking forward to contributing to real-world engineering teams, taking on meaningful challenges, and growing alongside experienced developers.',
    icon: 'target',
  },
];

/* =========================================================
   SKILLS
   ========================================================= */

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'PYTHON & BACKEND',
    code: 'P-01',
    skills: [
      {
        name: 'Python',
        desc: 'Clean, maintainable Python development for applications, automation, and backend systems.',
      },
      {
        name: 'FastAPI',
        desc: 'Modern high-performance API development with asynchronous Python patterns.',
      },
      {
        name: 'Flask',
        desc: 'Lightweight Python web applications and REST API development.',
      },
      {
        name: 'Django',
        desc: 'Full-featured Python web development with scalable application architecture.',
      },
      {
        name: 'REST APIs',
        desc: 'Designing structured and reliable APIs for modern application communication.',
      },
      {
        name: 'Async Python',
        desc: 'Asynchronous programming for responsive and scalable backend applications.',
      },
    ],
  },

  {
    title: 'DATABASES & APIs',
    code: 'D-02',
    skills: [
      {
        name: 'PostgreSQL',
        desc: 'Relational database design, queries, indexing, and application integration.',
      },
      {
        name: 'MySQL',
        desc: 'SQL-based application development and structured data management.',
      },
      {
        name: 'MongoDB',
        desc: 'Document-oriented database development for flexible application data.',
      },
      {
        name: 'SQL',
        desc: 'Writing efficient queries and working with relational database systems.',
      },
      {
        name: 'SQLAlchemy',
        desc: 'Python ORM and database integration for maintainable backend applications.',
      },
      {
        name: 'API Integration',
        desc: 'Connecting applications with external services and third-party APIs.',
      },
    ],
  },

  {
    title: 'AI / MACHINE LEARNING',
    code: 'A-03',
    skills: [
      {
        name: 'Machine Learning',
        desc: 'Building predictive models for classification, regression, and intelligent applications.',
      },
      {
        name: 'NumPy',
        desc: 'Numerical computing and efficient data manipulation with Python.',
      },
      {
        name: 'Pandas',
        desc: 'Data analysis, preprocessing, transformation, and exploratory data workflows.',
      },
      {
        name: 'Scikit-learn',
        desc: 'Machine learning workflows including preprocessing, training, and evaluation.',
      },
      {
        name: 'OpenCV',
        desc: 'Computer vision and image processing applications using Python.',
      },
      {
        name: 'Generative AI',
        desc: 'Exploring LLM-powered applications, intelligent workflows, and generative systems.',
      },
    ],
  },

  {
    title: 'TOOLS & DEVOPS',
    code: 'T-04',
    skills: [
      {
        name: 'Git',
        desc: 'Version control, branching, commits, and collaborative development workflows.',
      },
      {
        name: 'GitHub',
        desc: 'Repository management, collaboration, and project versioning.',
      },
      {
        name: 'Docker',
        desc: 'Containerized development and deployment of applications.',
      },
      {
        name: 'Linux',
        desc: 'Command-line workflows, system management, and development environments.',
      },
      {
        name: 'VS Code',
        desc: 'Primary development environment for Python and software engineering.',
      },
      {
        name: 'Postman',
        desc: 'API testing, debugging, documentation, and request management.',
      },
    ],
  },
];

/* =========================================================
   PROJECTS
   ========================================================= */

export const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'TalentLens AI',
    tagline: 'AI-powered recruitment copilot',
    description:
      'An intelligent recruitment assistant that analyzes resumes and job descriptions using AI-powered candidate matching, skill analysis, scoring, and explainable rankings.',
    tech: [
      'Python',
      'FastAPI',
      'RAG',
      'LLMs',
      'ChromaDB',
      'Sentence Transformers',
      'Docker',
    ],
    features: [
      'Resume analysis',
      'Semantic candidate matching',
      'AI-powered candidate scoring',
      'Skill-gap analysis',
      'RAG-powered search',
      'Explainable rankings',
    ],
    github: 'https://github.com/Hariharan78-alt/talentlens-ai3.git',
    demo: '#',
  },

  {
    number: '02',
    name: 'PyShield',
    tagline: 'Python security automation platform',
    description:
      'A security-focused Python platform designed to automate threat analysis, suspicious URL detection, risk scoring, and security reporting.',
    tech: [
      'Python',
      'FastAPI',
      'Scikit-learn',
      'PostgreSQL',
      'Docker',
    ],
    features: [
      'Threat analysis',
      'URL risk detection',
      'Automated security scoring',
      'Security reports',
      'REST API',
      'Risk monitoring',
    ],
    github: '#',
    demo: '#',
    comingSoon: true,
  },

  {
    number: '03',
    name: 'DataForge',
    tagline: 'Intelligent data processing platform',
    description:
      'A Python-powered data processing platform for cleaning, transforming, validating, and analyzing structured datasets through an intuitive API.',
    tech: [
      'Python',
      'FastAPI',
      'Pandas',
      'NumPy',
      'PostgreSQL',
      'Docker',
    ],
    features: [
      'Dataset processing',
      'Automated data cleaning',
      'Data validation',
      'Statistical analysis',
      'REST API',
      'Report generation',
    ],
    github: '#',
    demo: '#',
    comingSoon: true,
  },

  {
    number: '04',
    name: 'VisionFlow',
    tagline: 'Real-time computer vision system',
    description:
      'A computer vision platform for processing images and video streams with real-time object detection, tracking, and visual analytics.',
    tech: [
      'Python',
      'OpenCV',
      'PyTorch',
      'YOLO',
      'FastAPI',
    ],
    features: [
      'Real-time object detection',
      'Object tracking',
      'Image processing',
      'Video analysis',
      'Detection analytics',
      'Performance monitoring',
    ],
    github: '#',
    demo: '#',
    comingSoon: true,
  },
];