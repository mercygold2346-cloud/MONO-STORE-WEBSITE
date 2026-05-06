export type Category = "adults" | "kids" | "teenagers" | "youth";

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: Category;
  isFeatured: boolean;
  brand: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  ageGroup: Category;
  phone?: string;
  address?: string;
  role?: "customer" | "admin";
}
