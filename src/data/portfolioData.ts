export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'resume' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: 'code' | 'globe' | 'database' | 'wrench' | 'brain';
  skills: string[];
  colSpan?: string;
}

export interface ProjectItem {
  id: 'wattwise' | 'team-task-dashboard' | 'todo-web-app' | 'voxread';
  title: string;
  category?: string;
  status?: 'Completed';
  shortDescription: string;
  fullDescription: string;
  icon: 'zap' | 'layout' | 'check' | 'volume';
  tags: string[];
  githubUrl: string;
  highlights: string[];
  showFeaturesOnCard?: boolean;
  hasInteractiveDemo?: boolean;
  architecture?: string;
  role?: string;
}

export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin';
  label: string;
  displayValue: string;
  href: string;
  external?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  availability: 'Open to Software & Web Development Internships',
  greeting: "Hi, I'm Surya S",
  subtitle: 'Computer Science Engineering Student | AI & ML | Aspiring Software Developer',
  bio: 'I am a passionate Computer Science student interested in software development, web technologies and artificial intelligence. I enjoy solving problems, learning new technologies and building practical projects.',
};

export const ABOUT_DATA = {
  kicker: '01 / Background',
  heading: 'About Me & Education',
  paragraphs: [
    'I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, driven by curiosity and a strong interest in software development. I enjoy breaking down complex problems, writing clean code, and continuously learning new technologies to build practical, useful applications.',
    'My current focus is strengthening my foundations in data structures, web technologies, and AI/ML fundamentals, with the goal of contributing to impactful teams through Software Development and Web Development internships.',
  ],
  education: {
    degree: 'BTech – CSE (AI & ML)',
    institution: 'REVA University, Bengaluru',
    status: 'Currently pursuing 2nd year',
    location: 'Bengaluru, India',
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'code',
    skills: ['C', 'C++', 'Python'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    icon: 'globe',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    skills: ['MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    icon: 'brain',
    skills: ['Fundamentals of Artificial Intelligence and Machine Learning'],
    colSpan: 'md:col-span-2 lg:col-span-2',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wattwise',
    title: 'WattWise',
    shortDescription: 'An energy consumption monitoring and anomaly detection web application.',
    fullDescription:
      'WattWise helps households and small facilities track real-time power usage patterns, visualize hourly load trends, and flag abnormal consumption spikes using statistical and ML-assisted anomaly detection.',
    icon: 'zap',
    tags: ['Python', 'JavaScript', 'AI / ML'],
    githubUrl: 'https://github.com/surya-s/wattwise',
    role: 'Full-Stack & ML Logic',
    architecture: 'Python anomaly detection pipeline + REST telemetry endpoints + interactive JavaScript dashboard.',
    highlights: [
      'Detects unexpected load spikes against rolling baseline thresholds',
      'Displays hourly kWh usage breakdown with threshold warnings',
      'Calculates estimated cost savings from off-peak scheduling',
    ],
  },
  {
    id: 'team-task-dashboard',
    title: 'Team Task Management Dashboard',
    shortDescription: 'A collaborative project and task management web application.',
    fullDescription:
      'A structured team workspace built with React and MySQL that enables project leads and contributors to organize sprints, assign ownership, track task statuses across workflow stages, and monitor completion metrics.',
    icon: 'layout',
    tags: ['React', 'JavaScript', 'MySQL'],
    githubUrl: 'https://github.com/surya-s/team-task-management-dashboard',
    role: 'Frontend & Database Design',
    architecture: 'React component architecture backed by normalized MySQL schemas for projects, tasks, and assignees.',
    highlights: [
      'Columnar workflow tracking across To Do, In Progress, and Completed states',
      'Relational MySQL schema linking team members, priorities, and due dates',
      'Instant filtering by assignee and status with clean visual hierarchy',
    ],
  },
  {
    id: 'todo-web-app',
    title: 'To-do List Web App',
    shortDescription: 'A clean productivity application for managing daily tasks.',
    fullDescription:
      'A fast, distraction-free personal task manager crafted with semantic HTML, modern CSS, and vanilla JavaScript. Supports instant task creation, completion toggling, filtering, and persistent browser storage.',
    icon: 'check',
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/surya-s/todo-list-web-app',
    role: 'UI & Client State Engineering',
    architecture: 'Zero-dependency vanilla JavaScript DOM controller with LocalStorage state synchronization.',
    highlights: [
      'Keyboard-friendly task entry with instant validation',
      'Persistent client-side storage so tasks remain across reloads',
      'Clean filtering between All, Active, and Completed items',
    ],
  },
  {
    id: 'voxread',
    title: 'VoxRead',
    category: 'Text-to-Speech Web Application',
    status: 'Completed',
    shortDescription:
      'VoxRead is a web application that converts written text into speech, translates text into a preferred language, and provides AI-powered assistance to clarify doubts.',
    fullDescription:
      'VoxRead is a web application that converts written text into speech. It also allows users to translate the provided text into their preferred language and get AI-powered assistance to clarify doubts and understand the text better.',
    icon: 'volume',
    tags: [],
    githubUrl: 'https://github.com/surya192007/voxread',
    showFeaturesOnCard: true,
    hasInteractiveDemo: false,
    highlights: [
      'Text-to-Speech conversion.',
      'Multilingual text translation.',
      'AI-powered doubt clarification and assistance.',
    ],
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'surya.s@example.com',
    href: 'mailto:surya.s@example.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/surya-s',
    href: 'https://github.com/surya-s',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/surya-s',
    href: 'https://linkedin.com/in/surya-s',
    external: true,
  },
];
