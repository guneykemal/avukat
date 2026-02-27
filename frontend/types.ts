
export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

export interface PracticeArea {
  id: string;
  title: string;
  icon: string;
  image: string;
  description: string;
  slug: string;
}

export interface SiteSettings {
  title: string;
  logo: string;
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  hours: string;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  category: string;
  date: string;
  status: 'Published' | 'Draft' | 'Pending Review' | 'Archived';
  image: string;
}
