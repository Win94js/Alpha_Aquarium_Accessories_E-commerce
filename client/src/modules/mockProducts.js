export const featuredProducts = [
  {
    id: "fp-1",
    name: "Premium Tropical Fish Flakes",
    category: "Food",
    brand: "NutriAqua",
    description: "Balanced flakes for vibrant color and energy.",
    price: 12.99,
    rating: 4.8,
    reviews: 312,
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fp-2",
    name: "Ultra Filter Pro X200",
    category: "Filters",
    brand: "FilterMax",
    description: "Crystal clear water with dual-stage filtration.",
    price: 79.99,
    rating: 4.6,
    reviews: 203,
    stock: 9,
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fp-3",
    name: "Coral Reef Rock Formation",
    category: "Decorations",
    brand: "ReefDecor",
    description: "Natural coral layout for reef tanks.",
    price: 34.99,
    rating: 4.9,
    reviews: 156,
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fp-4",
    name: "Canister Filter 400",
    category: "Filters",
    brand: "AquaPro",
    description: "Quiet motor with adjustable flow control.",
    price: 129.99,
    rating: 4.7,
    reviews: 145,
    stock: 6,
    image:
      "https://images.unsplash.com/photo-1468276311594-df7cb65d8df6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fp-5",
    name: "Crystal Clear Glass Tank 50L",
    category: "Fish Tanks",
    brand: "AquaPro",
    description: "Ultra-clear glass with polished edges.",
    price: 149.99,
    rating: 4.5,
    reviews: 127,
    stock: 4,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fp-6",
    name: "Professional Cleaning Kit",
    category: "Accessories",
    brand: "CleanAqua",
    description: "Complete tool set for weekly maintenance.",
    price: 24.99,
    rating: 4.4,
    reviews: 86,
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fp-7",
    name: "LED Spectrum Light Bar",
    category: "Lights",
    brand: "LuminaAqua",
    description: "Full spectrum lighting for planted aquariums.",
    price: 59.99,
    rating: 4.6,
    reviews: 89,
    stock: 11,
    image:
      "https://images.unsplash.com/photo-1495562569060-2eec283d3391?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fp-8",
    name: "Nano Cube Tank 20L",
    category: "Fish Tanks",
    brand: "AquaPro",
    description: "Compact tank with seamless glass panels.",
    price: 89.99,
    rating: 4.3,
    reviews: 76,
    stock: 7,
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80"
  }
];

export const categories = [
  {
    id: "cat-1",
    name: "Fish Tanks",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80",
    icon: "cube"
  },
  {
    id: "cat-2",
    name: "Filters",
    image:
      "https://images.unsplash.com/photo-1468276311594-df7cb65d8df6?auto=format&fit=crop&w=600&q=80",
    icon: "filter"
  },
  {
    id: "cat-3",
    name: "Lights",
    image:
      "https://images.unsplash.com/photo-1495562569060-2eec283d3391?auto=format&fit=crop&w=600&q=80",
    icon: "spark"
  },
  {
    id: "cat-4",
    name: "Decorations",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    icon: "coral"
  },
  {
    id: "cat-5",
    name: "Food",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=600&q=80",
    icon: "food"
  },
  {
    id: "cat-6",
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80",
    icon: "tool"
  }
];

export const brands = [
  "All",
  "AquaPro",
  "FilterMax",
  "LuminaAqua",
  "ReefDecor",
  "NutriAqua",
  "CleanAqua"
];

export const adminStats = [
  { id: "stat-1", label: "Total Sales", value: "$938.74", delta: "+12.5% from last month" },
  { id: "stat-2", label: "Total Orders", value: "54", delta: "+8.3% from last month" },
  { id: "stat-3", label: "Total Users", value: "3,142", delta: "+15.2% from last month" },
  { id: "stat-4", label: "Revenue", value: "$938.74", delta: "+10.1% from last month" }
];

export const recentOrders = [
  { id: "#1001", customer: "John Smith", date: "2024-03-01", status: "Delivered", total: "$234.50" },
  { id: "#1002", customer: "Sarah Johnson", date: "2024-03-02", status: "Shipped", total: "$89.99" },
  { id: "#1003", customer: "Mike Davis", date: "2024-03-02", status: "Processing", total: "$156.00" },
  { id: "#1004", customer: "Emily Brown", date: "2024-03-03", status: "Delivered", total: "$312.75" },
  { id: "#1005", customer: "David Wilson", date: "2024-03-03", status: "Shipped", total: "$145.50" }
];

export const categorySales = [
  { label: "Fish Tanks", value: 2400 },
  { label: "Filters", value: 1800 },
  { label: "Lights", value: 1600 },
  { label: "Food", value: 1200 },
  { label: "Decorations", value: 1400 }
];
