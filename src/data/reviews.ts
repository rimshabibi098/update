export interface Review {
  id: string;
  userName: string;
  userRole: string;
  userImage?: string; // Optional: Agar user ki DP dikhani ho
  rating: number;
  comment: string;
  date: string;
  isFeatured?: boolean; // Home page par dikhane ke liye
}

export const reviews: Review[] = [
  {
    id: "rev-01",
    userName: "Zain Ahmed",
    userRole: "Coffee Connoisseur",
    userImage: "/images/users/zain.jpg",
    rating: 5,
    comment: "The Golden Crema Espresso is life-changing. I've travelled to Italy, but Khan Baba's roasting technique is world-class. Highly recommended!",
    date: "2024-03-15",
    isFeatured: true,
  },
  {
    id: "rev-02",
    userName: "Sara Malik",
    userRole: "Digital Nomad",
    userImage: "/images/users/sara.jpg",
    rating: 5,
    comment: "Best workspace vibe in Islamabad. The Midnight Velvet Latte is my go-to drink while I'm coding. Fast Wi-Fi and even faster service!",
    date: "2024-03-10",
    isFeatured: true,
  },
  {
    id: "rev-03",
    userName: "Hamza Ali",
    userRole: "Frequent Visitor",
    userImage: "/images/users/hamza.jpg",
    rating: 4,
    comment: "The atmosphere is 10/10. I wish they had more vegan pastry options, but the coffee itself is unbeatable. The aroma when you walk in is heavenly.",
    date: "2024-02-28",
    isFeatured: true,
  },
  {
    id: "rev-04",
    userName: "Ayesha Khan",
    userRole: "Food Blogger",
    rating: 5,
    comment: "Captured some of my best shots here. Every cup is a piece of art. The Caramel Cloud Macchiato is as delicious as it looks on Instagram!",
    date: "2024-02-15",
    isFeatured: false,
  },
  {
    id: "rev-05",
    userName: "Omer Sheikh",
    userRole: "Local Guide",
    rating: 5,
    comment: "Authentic taste. They really know their beans. It's rare to find a place that respects the traditional roasting process this much.",
    date: "2024-01-20",
    isFeatured: false,
  }
];

// Helper: Sirf Featured Reviews lene ke liye (Home page ke liye)
export const getFeaturedReviews = () => {
  return reviews.filter(review => review.isFeatured);
};

// Helper: Average Rating calculate karne ke liye
export const getAverageRating = () => {
  const total = reviews.reduce((acc, curr) => acc + curr.rating, 0);
  return (total / reviews.length).toFixed(1);
};