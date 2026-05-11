export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "Nike Air Max 270",
    price: 150,
    category: "shoes",
    description: "Cheap black shoes in Abuja with excellent comfort and stylish design. Perfect for casual wear.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80"
  },
  {
    id: 2,
    name: "MacBook Pro M3",
    price: 1999,
    category: "laptops",
    description: "Latest Apple silicon for high-end professional development and creative workflows.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80"
  },
  {
    id: 3,
    name: "iPhone 15 Pro",
    price: 999,
    category: "phones",
    description: "Titanium design, A17 Pro chip, and a more versatile pro camera system.",
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500&q=80"
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    price: 348,
    category: "earbuds",
    description: "Industry leading noise canceling headphones. Great for travel and busy offices.",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80"
  },
  {
    id: 5,
    name: "Apple AirPods Pro (2nd Gen)",
    price: 249,
    category: "earbuds",
    description: "Rich audio quality, upgraded noise cancellation, and a comfortable in-ear fit.",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&q=80"
  },
  {
    id: 6,
    name: "Adidas Ultraboost 22",
    price: 190,
    category: "shoes",
    description: "Premium running shoes providing incredible energy return and comfort. Black color options available.",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80"
  },
  {
    id: 7,
    name: "Samsung Galaxy S24 Ultra",
    price: 1299,
    category: "phones",
    description: "The ultimate Android experience with integrated AI features and an incredible display.",
    image: "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?w=500&q=80"
  },
  {
    id: 8,
    name: "Dell XPS 15",
    price: 1799,
    category: "laptops",
    description: "Premium Windows laptop with gorgeous OLED display and serious performance for creators.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80"
  },
  {
    id: 9,
    name: "Classic Denim Jacket",
    price: 85,
    category: "fashion",
    description: "Timeless fashion piece that pairs beautifully with any casual outfit.",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&q=80"
  },
  {
    id: 10,
    name: "Minimalist Leather Backpack",
    price: 120,
    category: "fashion",
    description: "Sleek and durable backpack designed for daily urban commutes and travel.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80"
  },
  {
    id: 11,
    name: "Puma Suede Classics",
    price: 75,
    category: "shoes",
    description: "Retro street style sneakers. Available in black, simple and clean aesthetic.",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80"
  },
  {
    id: 12,
    name: "Bose QuietComfort Ultra",
    price: 429,
    category: "earbuds",
    description: "Top-tier spatial audio processing and legendary noise cancellation from Bose.",
    image: "https://images.unsplash.com/photo-1546435770-a3e426fa47ce?w=500&q=80"
  }
];
