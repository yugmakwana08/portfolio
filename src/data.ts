import { Skill, ExperienceItem, ProjectItem, AchievementItem } from './types';

export const SKILLS_DATA: Skill[] = [
  // Languages
  { name: 'C', category: 'Languages', icon: 'Code' },
  { name: 'C++', category: 'Languages', icon: 'Cpu' },
  { name: 'Java', category: 'Languages', icon: 'Coffee' },
  { name: 'JavaScript', category: 'Languages', icon: 'Layers' },
  { name: 'TypeScript', category: 'Languages', icon: 'Shield' },
  { name: 'Python', category: 'Languages', icon: 'Terminal' },
  
  // Frontend
  { name: 'HTML5', category: 'Frontend', icon: 'Globe' },
  { name: 'CSS3', category: 'Frontend', icon: 'Palette' },
  { name: 'React', category: 'Frontend', icon: 'Atom' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'Wind' },
  
  // Backend/Other
  { name: 'Node.js', category: 'Backend/Other', icon: 'Server' },
  { name: 'Express', category: 'Backend/Other', icon: 'Workflow' },
  { name: 'Firebase/Firestore', category: 'Backend/Other', icon: 'Database' },
  
  // Tools
  { name: 'Git', category: 'Tools', icon: 'GitBranch' },
  { name: 'GitHub', category: 'Tools', icon: 'Github' },
  { name: 'VS Code', category: 'Tools', icon: 'Laptop' },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'President',
    organization: 'Dev Infinity Club',
    duration: '2025 - Present',
    responsibilities: [
      'Leading a 30+ member core tech community on campus, organizing hands-on workshops, bootcamps, and hackathons.',
      'Mentoring junior members in full-stack web development, open-source contribution, and database technologies.',
      'Spearheading collaborations with regional tech clubs and industry experts to bring guest lectures to MSU Baroda.'
    ],
    skillsUsed: ['Leadership', 'Event Planning', 'Public Speaking', 'Mentorship', 'Community Building']
  },
  {
    id: 'exp-2',
    role: 'Web Team Member',
    organization: 'Code Vimarsh Club',
    duration: '2024 - 2025',
    responsibilities: [
      'Contributed to designing and developing the official club portals and event registration dashboards.',
      'Optimized performance of web assets, ensuring responsive and lag-free UI/UX for massive campus-wide coding contests.',
      'Collaborated closely with designers and project leads to deliver visually striking, accessibility-first interfaces.'
    ],
    skillsUsed: ['React', 'Tailwind CSS', 'Vite', 'Git', 'UI/UX Design']
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'DripBoys',
    description: 'A premium, feature-rich dark-themed e-commerce storefront featuring an interactive style quiz.',
    details: 'DripBoys is a next-generation streetwear storefront. It offers users a sleek, obsidian dark interface with custom-designed transitions. It includes a dynamic style recommendation quiz that matches outfit suggestions to user preferences, responsive product filtering, and a state-preserved shopping cart.',
    techStack: ['React', 'Tailwind CSS', 'Motion', 'Node.js', 'Express'],
    liveUrl: '#',
    githubUrl: 'https://github.com/yugmakwana081207/DripBoys',
    category: 'Full-Stack Web',
    imageAccent: 'from-emerald-500/20 to-emerald-950/40'
  },
  {
    id: 'proj-2',
    title: 'Sparks',
    description: 'A responsive React dating app with interactive card swipe-matching and real-time mutual matches.',
    details: 'Sparks delivers a seamless, high-performance swipe-card matching interface. Features custom gesture physics, persistent match scoring, dynamic profiles, and fully responsive chat-room mockups. Designed with an ultra-premium glassmorphic flame-gold aesthetic.',
    techStack: ['React', 'Tailwind CSS', 'Motion', 'Firebase/Auth'],
    liveUrl: '#',
    githubUrl: 'https://github.com/yugmakwana081207/Sparks',
    category: 'Frontend App',
    imageAccent: 'from-amber-500/20 to-amber-950/40'
  },
  {
    id: 'proj-3',
    title: 'Helix Shell DB',
    description: 'A high-speed Java CLI database manager with custom indexing algorithms and b-tree file storage.',
    details: 'A command-line database tool built entirely in Java, featuring localized file indexing, fast binary search, custom syntax parsing, and query caching. Developed as a core CS systems project at MSU Baroda to demonstrate relational file structures.',
    techStack: ['Java', 'CLI', 'Data Structures', 'Systems Programing'],
    liveUrl: '#',
    githubUrl: 'https://github.com/yugmakwana081207/HelixShellDB',
    category: 'Systems Utility',
    imageAccent: 'from-cyan-500/20 to-cyan-950/40'
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'First Runner Up - MSU Hackathon',
    description: 'Developed an automated real-time campus energy-monitoring dashboard using React and Express within a grueling 36-hour sprint.',
    date: 'Oct 2025',
    badge: '🏆'
  },
  {
    id: 'ach-2',
    title: 'Academics - High Performer',
    description: 'Maintained a top-tier CGPA in B.E. Computer Science Engineering at MSU Baroda while actively leading college tech initiatives.',
    date: 'Ongoing',
    badge: '🎓'
  },
  {
    id: 'ach-3',
    title: 'Dev Infinity Campus Expansion',
    description: 'Scaled Dev Infinity Club to over 300+ registered members, organizing the annual campus-wide "ByteCraft" code sprint.',
    date: 'Jan 2026',
    badge: '⚡'
  },
  {
    id: 'ach-4',
    title: '100+ Days of Code Milestone',
    description: 'Completed a structured daily sprint focused on advanced data structures, C++ algorithmic challenges, and full-stack system architecture.',
    date: 'Nov 2024',
    badge: '💻'
  }
];
