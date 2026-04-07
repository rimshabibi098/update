/**
 * ☕ PRODUCT TYPES
 * Base structure for all coffee items
 */
export type Category = "Espresso" | "Classic" | "Iced" | "Signature" | "Bakery";

export interface Product {
  id: string | number;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  rating: number;
  reviewsCount: number;
  ingredients?: string[];
  isAvailable: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
}

/**
 * 🛒 CART TYPES
 * Extends Product with quantity for checkout logic
 */
export interface CartItem extends Product {
  quantity: number;
}

/**
 * ⭐ REVIEW TYPES
 * For customer feedback and testimonials
 */
export interface Review {
  id: string;
  userName: string;
  userRole: string;
  userImage?: string;
  rating: number;
  comment: string;
  date: string;
}

/**
 * 👤 USER / ADMIN TYPES
 * For authentication and dashboard access
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "customer";
  avatar?: string;
}

/**
 * 📦 ORDER TYPES
 * For the final checkout process
 */
export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  createdAt: string;
  customerDetails: {
    name: string;
    email: string;
    address: string;
    phone: string;
  };
}