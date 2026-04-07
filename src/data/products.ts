export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Espresso" | "Classic" | "Iced" | "Signature";
  image: string;
  rating: number;
  reviews: number;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: "kb-01",
    name: "Golden Crema Espresso",
    description: "A bold, intense shot with a thick layer of golden crema. Crafted from high-altitude Arabica beans.",
    price: 12.0,
    category: "Espresso",
    image: "/images/products/espresso.jpg",
    rating: 5.0,
    reviews: 128,
    isBestSeller: true,
  },
  {
    id: "kb-02",
    name: "Midnight Velvet Latte",
    description: "Smooth steamed milk poured over rich espresso with a hint of dark cocoa and charcoal.",
    price: 15.5,
    category: "Classic",
    image: "/images/products/latte.jpg",
    rating: 4.9,
    reviews: 95,
    isNew: true,
  },
  {
    id: "kb-03",
    name: "Caramel Cloud Macchiato",
    description: "Fluffy milk foam layered with vanilla-flavored syrup and marked with our signature espresso.",
    price: 14.0,
    category: "Signature",
    image: "/images/products/macchiato.jpg",
    rating: 4.8,
    reviews: 210,
    isBestSeller: true,
  },
  {
    id: "kb-04",
    name: "Arctic Blue Iced Americano",
    description: "Double shot of espresso over crystal clear ice with a splash of cold spring water.",
    price: 11.5,
    category: "Iced",
    image: "/images/products/iced-americano.jpg",
    rating: 4.7,
    reviews: 64,
  },
  {
    id: "kb-05",
    name: "Khan Baba Special Brew",
    description: "Our secret house blend. Aged beans roasted with a touch of traditional spices for a unique aroma.",
    price: 18.0,
    category: "Signature",
    image: "/images/products/special.jpg",
    rating: 5.0,
    reviews: 340,
    isBestSeller: true,
  },
  {
    id: "kb-06",
    name: "Vanilla Bean Cappuccino",
    description: "Equal parts espresso, steamed milk, and froth, infused with real Madagascar vanilla bean.",
    price: 13.5,
    category: "Classic",
    image: "/images/products/cappuccino.jpg",
    rating: 4.6,
    reviews: 88,
  }
];

// Helper function to get product by ID
export const getProductById = (id: string) => {
  return products.find((product) => product.id === id);
};

// Helper function to get products by category
export const getProductsByCategory = (category: string) => {
  return products.filter((product) => product.id === category);
};