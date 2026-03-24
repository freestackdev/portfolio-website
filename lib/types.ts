export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  impact: string;
  technologies: string[];
  category: string;
  featured: boolean;
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
  highlights: string[];
}

export interface Skill {
  category: string;
  skills: {
    name: string;
    level: number;
    icon?: string;
  }[];
}

export interface Publication {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  author: string;
  featured?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface SocialImpact {
  id: string;
  title: string;
  organization: string;
  description: string;
  impact: string[];
  region: string;
  technologies: string[];
  images?: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface CVDownload {
  id: string;
  ip_hash?: string;
  user_agent?: string;
  downloaded_at: string;
  referrer?: string;
}

export type EventRole = 'Speaker' | 'Organizer' | 'Attendee' | 'Technical Presenter' | 'Panelist' | 'Workshop Facilitator';

export type EventType = 'Seminar' | 'Webinar' | 'Conference' | 'Fieldwork' | 'Product Launch' | 'NGO Collaboration' | 'Workshop' | 'International Visit';

export interface Event {
  id: string;
  title: string;
  location: string;
  date: string;
  shortDescription: string;
  detailedDescription: string;
  role: EventRole;
  tags: EventType[];
  imageUrl: string;
  featured?: boolean;
}
