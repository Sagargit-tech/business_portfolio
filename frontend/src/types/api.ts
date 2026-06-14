export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  problem: string;
  outcome: string;
  features: string[];
  tech_stack: string[];
  metrics: Record<string, string>;
  is_featured: boolean;
  sort_order: number;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  reading_time: number;
  published_at: string;
}

export interface Testimonial {
  id: number;
  client_name: string;
  company: string;
  role: string;
  quote: string;
  result: string;
  rating: number;
}

export interface SiteProfile {
  name: string;
  positioning: string;
  primaryCta: string;
  secondaryCta: string;
  email: string;
  phone: string;
  services: Array<{ title: string; price: string; items: string[] }>;
  technologies: Record<string, string[]>;
  reasons: string[];
}

export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  current_challenge: string;
  budget_range: string;
  source: string;
}

