export interface Skill {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend/Other' | 'Tools';
  icon: string; // Lucide icon name or logo class
  level?: number; // 0-100 percentage
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  responsibilities: string[];
  skillsUsed: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  details: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  category: string;
  imageAccent?: string; // Color gradient for mockup fallback
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  date: string;
  badge: string; // Emoji or Icon key
}
