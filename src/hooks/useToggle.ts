"use client";

import { useState, useCallback } from "react";

/**
 * useToggle: Ek simple hook jo boolean state ko switch karne mein madad deta hai.
 * @param initialState Default value (false agar kuch na diya jaye)
 */
export const useToggle = (initialState: boolean = false): [boolean, () => void, (value: boolean) => void] => {
  const [state, setState] = useState<boolean>(initialState);

  // Toggle function: True ko False aur False ko True karta hai
  const toggle = useCallback(() => {
    setState((prev) => !prev);
  }, []);

  // Explicit set function: Directly true ya false karne ke liye
  const setToggle = useCallback((value: boolean) => {
    setState(value);
  }, []);

  return [state, toggle, setToggle];
};