export interface TBook {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  cover: string;
  categoryId: string;
  category?: TBookCategory;
  isFeatured: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  contents?: TBookContent[];
}

export interface TLibraryBook {
  id: number;
  title: string;
  author: string;
  category: string;
  format: "Audio Book" | "Interactive" | "PDF" | "Video";
  pages: number;
  downloads: number;
  rating: number;
  reviews: number;
  language: string;
  publishYear: string;
  description: string;
  cover: string;
  coverImage?: string;
  isPremium?: boolean;
  badge?: string;
  badgeColor?: string;
  fileSize: string;
  difficulty: string;
  readTime: string;
}

export interface TBookContent {
  id: string;
  bookId: string;
  section: string;
  index: number;
  text: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

import type { LucideIcon } from "lucide-react";

export interface TBookCategory {
  id?: string;
  name: string;
  isDeleted?: boolean;
  count?: number;
  icon?: LucideIcon;
}

export interface TCreateBookPayload {
  name: string;
  slug?: string;
  description?: string | null;
  cover: string;
  categoryId: string;
  isFeatured?: boolean;
}

export interface TUpdateBookPayload {
  name?: string;
  slug?: string;
  description?: string | null;
  cover?: string;
  categoryId?: string;
  isFeatured?: boolean;
  isDeleted?: boolean;
}

export interface TCreateBookContentPayload {
  bookId: string;
  section: string;
  index: number;
  text: string;
}

export interface TUpdateBookContentPayload {
  section?: string;
  index?: number;
  text?: string;
  isDeleted?: boolean;
}

export interface TBookQueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  categoryId?: string;
  isFeatured?: boolean;
}

export type TBookContentQueryParams = TBookQueryParams & {
  bookId?: string;
};

export interface TBookContentWithDetails {
  id: string;
  section: string;
  text: string;
  index: number;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TBookWithContents {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  cover: string;
  category: {
    name: string;
  };
  isFeatured: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  contents: TBookContentWithDetails[];
}
