"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Cart Item ki Type define karein
export interface CartItem {
  id: string | number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  category?: string;
}

// 2. Context mein kya kya hoga (Interface) - Export karna lazmi hai!
export interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (id: string | number) => void;
  updateQuantity: (id: string | number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
}

// 3. Context Create karein
export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // --- LocalStorage se Data Load karna ---
  useEffect(() => {
    const savedCart = localStorage.getItem("khan-baba-cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // --- LocalStorage mein Data Save karna ---
  useEffect(() => {
    localStorage.setItem("khan-baba-cart", JSON.stringify(cart));
  }, [cart]);

  // 4. ADD TO CART LOGIC
  const addToCart = (product: any) => {
    setCart((prevCart) => {
      const isExisting = prevCart.find((item) => item.id === product.id);
      if (isExisting) {
        return prevCart.map((item) =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // 5. REMOVE FROM CART
  const removeFromCart = (id: string | number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // 6. UPDATE QUANTITY
  const updateQuantity = (id: string | number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // 7. CLEAR CART
  const clearCart = () => setCart([]);

  // 8. TOTAL PRICE CALCULATION
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity, 
    0
  );

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart, 
        cartTotal 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};