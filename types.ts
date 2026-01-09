
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  titleColor: string;
  bodyTextColor: string;
  fontSizeBase: number;
  fontSizeHero: number;
  fontFamily: 'sans' | 'serif' | 'mono';
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
}

export interface SiteData {
  theme: ThemeConfig;
  services: Service[];
  portfolio: PortfolioItem[];
  blog: BlogPost[];
}
