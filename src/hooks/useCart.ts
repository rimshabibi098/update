"use client";

import { useContext } from "react";
import { CartContext, CartContextType } from "@/context/CartContext";

export const useCart = () => {
  // 1. Context ko cast kiya as any taake internal type mismatch khatam ho
  const context = useContext(CartContext) as any;

  if (!context) {
    throw new Error("useCart must be used within a CartProvider!");
  }

  // 2. Local variable for clean access
  const cart = context.cart || [];

  /**
   * Check if a specific product is already in the cart
   */
  const isInCart = (id: string | number): boolean => {
    // Humne 'any' use kiya taake slug/description ka error na aaye
    return cart.some((item: any) => String(item.id) === String(id));
  };

  /**
   * Get the quantity of a specific item in the cart
   */
  const getItemQuantity = (id: string | number): number => {
    const item = cart.find((item: any) => String(item.id) === String(id));
    return item ? item.quantity : 0;
  };

  /**
   * Format price utility
   */
  const formatPrice = (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return {
    ...context,
    cart, // Ensure cart is always an array
    isInCart,
    getItemQuantity,
    formatPrice,
  };
};