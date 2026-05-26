export interface Article {
  id: number;
  slug: string;
  title: string;
  author: string;
  category: string;
  date: string;
  read_time: string;
  excerpt: string;
  image: string;
  content: string;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

export type ActiveView = "home" | "about" | "services" | "blog" | "gallery" | "contact";
