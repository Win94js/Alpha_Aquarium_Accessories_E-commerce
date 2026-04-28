export const categories = [
  {
    id: 1,
    name: "Fish Tanks",
    image:
      "https://images.unsplash.com/photo-1642375143840-0c7e9db07b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpc2glMjB0YW5rfGVufDF8fHx8MTc3MjI5NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: "container"
  },
  {
    id: 2,
    name: "Filters",
    image:
      "https://images.unsplash.com/photo-1667763207293-fab06a1accb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpbHRlciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzIyMDA0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: "filter"
  },
  {
    id: 3,
    name: "Lights",
    image:
      "https://images.unsplash.com/photo-1545613556-697d689a8dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGxlZCUyMGxpZ2h0fGVufDF8fHx8MTc3MjIyMzI2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: "lightbulb"
  },
  {
    id: 4,
    name: "Decorations",
    image:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGRlY29yYXRpb25zJTIwY29yYWx8ZW58MXx8fHwxNzcyMjk2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: "sparkles"
  },
  {
    id: 5,
    name: "Food",
    image:
      "https://images.unsplash.com/photo-1652459569826-ed99561223af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwZm9vZCUyMHBlbGxldHN8ZW58MXx8fHwxNzcyMjAwNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: "apple"
  },
  {
    id: 6,
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1663229050017-503dbebdd573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGFjY2Vzc29yaWVzJTIwdG9vbHN8ZW58MXx8fHwxNzcyMjk2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: "wrench"
  }
];

export const products = [
  {
    id: 1,
    name: "Crystal Clear Glass Tank 50L",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1642375143840-0c7e9db07b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpc2glMjB0YW5rfGVufDF8fHx8MTc3MjI5NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fish Tanks",
    rating: 4.5,
    reviews: 127,
    description:
      "Premium quality glass aquarium tank perfect for both beginners and experienced aquarists. Features crystal-clear glass for optimal viewing.",
    specifications: {
      Capacity: "50 Liters",
      Dimensions: "60 x 30 x 35 cm",
      Material: "High-grade glass",
      Weight: "12 kg"
    },
    stock: 15,
    brand: "AquaPro"
  },
  {
    id: 2,
    name: "Ultra Filter Pro X200",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1667763207293-fab06a1accb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpbHRlciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzIyMDA0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Filters",
    rating: 4.8,
    reviews: 203,
    description:
      "Advanced filtration system with triple-stage filtering. Keeps your water crystal clear and your fish healthy.",
    specifications: {
      "Flow Rate": "200 L/h",
      Power: "8W",
      "Suitable For": "Up to 100L tanks",
      "Filter Type": "Internal"
    },
    stock: 32,
    brand: "FilterMax"
  },
  {
    id: 3,
    name: "LED Spectrum Light Bar",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1545613556-697d689a8dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGxlZCUyMGxpZ2h0fGVufDF8fHx8MTc3MjIyMzI2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Lights",
    rating: 4.6,
    reviews: 89,
    description:
      "Full spectrum LED lighting to promote healthy plant growth and showcase your fish in their best colors.",
    specifications: {
      Power: "24W",
      "Light Output": "2400 lumens",
      "Color Temperature": "6500K",
      Length: "60 cm"
    },
    stock: 24,
    brand: "LuminaAqua"
  },
  {
    id: 4,
    name: "Coral Reef Rock Formation",
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGRlY29yYXRpb25zJTIwY29yYWx8ZW58MXx8fHwxNzcyMjk2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Decorations",
    rating: 4.3,
    reviews: 156,
    description:
      "Realistic coral reef decoration that provides hiding spots and enhances the natural beauty of your aquarium.",
    specifications: {
      Material: "Resin",
      Size: "Medium",
      "Safe For": "Freshwater and Saltwater",
      Dimensions: "20 x 15 x 12 cm"
    },
    stock: 45,
    brand: "ReefDecor"
  },
  {
    id: 5,
    name: "Premium Tropical Fish Flakes",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1652459569826-ed99561223af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwZm9vZCUyMHBlbGxldHN8ZW58MXx8fHwxNzcyMjAwNDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Food",
    rating: 4.7,
    reviews: 312,
    description:
      "Nutritionally balanced flakes for all tropical fish. Contains vitamins and minerals for vibrant colors and healthy growth.",
    specifications: {
      Weight: "200g",
      Type: "Flakes",
      "Suitable For": "All tropical fish",
      Ingredients: "Fish meal, vitamins, minerals"
    },
    stock: 67,
    brand: "NutriAqua"
  },
  {
    id: 6,
    name: "Professional Cleaning Kit",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1663229050017-503dbebdd573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGFjY2Vzc29yaWVzJTIwdG9vbHN8ZW58MXx8fHwxNzcyMjk2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Accessories",
    rating: 4.4,
    reviews: 98,
    description:
      "Complete cleaning kit with algae scraper, gravel vacuum, and glass cleaner. Everything you need for tank maintenance.",
    specifications: {
      Includes: "Scraper, vacuum, net, brush",
      Material: "Stainless steel and plastic",
      "Handle Length": "Extendable to 80cm",
      Pieces: "5"
    },
    stock: 28,
    brand: "CleanAqua"
  },
  {
    id: 7,
    name: "Nano Cube Tank 20L",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1642375143840-0c7e9db07b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpc2glMjB0YW5rfGVufDF8fHx8MTc3MjI5NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fish Tanks",
    rating: 4.5,
    reviews: 76,
    description:
      "Compact cube-shaped tank perfect for desktop or small spaces. Ideal for shrimp or small fish.",
    specifications: {
      Capacity: "20 Liters",
      Dimensions: "30 x 30 x 30 cm",
      Material: "Ultra-clear glass",
      Weight: "6 kg"
    },
    stock: 19,
    brand: "AquaPro"
  },
  {
    id: 8,
    name: "Canister Filter 400",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1667763207293-fab06a1accb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhcml1bSUyMGZpbHRlciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzIyMDA0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Filters",
    rating: 4.9,
    reviews: 145,
    description:
      "Professional-grade external canister filter for large aquariums. Whisper-quiet operation with powerful filtration.",
    specifications: {
      "Flow Rate": "400 L/h",
      Power: "15W",
      "Suitable For": "Up to 200L tanks",
      "Filter Type": "External"
    },
    stock: 11,
    brand: "FilterMax"
  }
];

export const reviews = [
  {
    id: 1,
    productId: 1,
    author: "Sarah M.",
    rating: 5,
    date: "2026-02-15",
    comment:
      "Excellent tank! Crystal clear glass and very sturdy. My fish love their new home."
  },
  {
    id: 2,
    productId: 1,
    author: "Mike T.",
    rating: 4,
    date: "2026-02-10",
    comment:
      "Great quality, though shipping took a bit longer than expected. Overall very happy with the purchase."
  },
  {
    id: 3,
    productId: 1,
    author: "Jennifer L.",
    rating: 5,
    date: "2026-02-05",
    comment:
      "Perfect size for my living room. The glass is really high quality and easy to clean."
  }
];

export const orders = [
  { id: 1001, customer: "John Doe", date: "2026-02-27", status: "Processing", total: 249.98, items: 3 },
  { id: 1002, customer: "Jane Smith", date: "2026-02-27", status: "Shipped", total: 89.99, items: 1 },
  { id: 1003, customer: "Bob Wilson", date: "2026-02-26", status: "Delivered", total: 174.97, items: 4 },
  { id: 1004, customer: "Alice Brown", date: "2026-02-26", status: "Pending", total: 59.99, items: 1 },
  { id: 1005, customer: "Charlie Davis", date: "2026-02-25", status: "Processing", total: 329.95, items: 5 }
];
