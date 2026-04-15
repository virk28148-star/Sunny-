export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'iPhone' | 'iPad' | 'Mac' | 'Watch';
  features: string[];
  color: string;
}

export const IPHONES: Product[] = [
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    price: 119900,
    description: 'The ultimate iPhone. Featuring the A18 Pro chip, a stunning titanium design, and the most advanced camera system yet.',
    image: 'https://images.unsplash.com/photo-1727116194464-90432822986f?q=80&w=1000&auto=format&fit=crop',
    category: 'iPhone',
    features: ['A18 Pro chip', '48MP Fusion camera', 'Titanium design', 'Action button'],
    color: 'Natural Titanium'
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    price: 79900,
    description: 'A total powerhouse. With the A18 chip, Camera Control, and vibrant new colors.',
    image: 'https://images.unsplash.com/photo-1727116194411-90432822986f?q=80&w=1000&auto=format&fit=crop',
    category: 'iPhone',
    features: ['A18 chip', 'Camera Control', 'Dynamic Island', 'USB-C'],
    color: 'Ultramarine'
  },
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    price: 109900,
    description: 'Forged in titanium. Featuring the groundbreaking A17 Pro chip and a customizable Action button.',
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1000&auto=format&fit=crop',
    category: 'iPhone',
    features: ['A17 Pro chip', 'Titanium design', 'Action button', 'USB-C'],
    color: 'Blue Titanium'
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    price: 69900,
    description: 'A huge leap forward. Dynamic Island, 48MP Main camera, and USB-C. All in a durable color-infused glass and aluminum design.',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1000&auto=format&fit=crop',
    category: 'iPhone',
    features: ['Dynamic Island', '48MP Main camera', 'USB-C', 'A16 Bionic'],
    color: 'Pink'
  },
  {
    id: 'iphone-14',
    name: 'iPhone 14',
    price: 59900,
    description: 'Big and bigger. With impressive all-day battery life, vital safety features, and even more spectacular shots.',
    image: 'https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?q=80&w=1000&auto=format&fit=crop',
    category: 'iPhone',
    features: ['A15 Bionic', 'Dual-camera system', 'Face ID', 'Ceramic Shield'],
    color: 'Blue'
  },
  {
    id: 'iphone-se',
    name: 'iPhone SE',
    price: 47900,
    description: 'Serious power. Serious value. A lightning-fast chip. A leap in battery life. And a superstar camera.',
    image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?q=80&w=1000&auto=format&fit=crop',
    category: 'iPhone',
    features: ['A15 Bionic', 'Touch ID', 'Compact design', '4K Video'],
    color: 'Midnight'
  }
];
