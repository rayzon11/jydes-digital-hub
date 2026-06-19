import laptopAir from "@/assets/products/laptop-air.jpg";
import laptopXps from "@/assets/products/laptop-xps.jpg";
import laptopPavilion from "@/assets/products/laptop-pavilion.jpg";
import laptopThinkpad from "@/assets/products/laptop-thinkpad.jpg";
import phoneIphone from "@/assets/products/phone-iphone.jpg";
import phoneGalaxy from "@/assets/products/phone-galaxy.jpg";
import phoneXiaomi from "@/assets/products/phone-xiaomi.jpg";
import phonePixel from "@/assets/products/phone-pixel.jpg";
import tablet from "@/assets/products/tablet.jpg";
import console_ from "@/assets/products/console.jpg";
import headphones from "@/assets/products/headphones.jpg";
import smartwatch from "@/assets/products/smartwatch.jpg";
import accessories from "@/assets/products/accessories.jpg";
import router from "@/assets/products/router.jpg";
import earbuds from "@/assets/products/earbuds.jpg";
import controller from "@/assets/products/controller.jpg";
import keyboard from "@/assets/products/keyboard.jpg";

export type Category =
  | "laptops"
  | "smartphones"
  | "tablets"
  | "gaming"
  | "accessories"
  | "headphones"
  | "smartwatches"
  | "networking";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  mrp: number;
  image: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isDeal?: boolean;
  dealEndsAt?: string;
  badge?: string;
  shortDescription: string;
  description: string;
  specs: Record<string, string>;
  variants?: { type: "color" | "storage"; label: string; values: string[] }[];
  highlights: string[];
};

// Stable far-future dates for SSR consistency
const DEAL_2D = "2026-12-21T23:59:59Z";
const DEAL_1W = "2026-12-26T23:59:59Z";
const DEAL_3D = "2026-12-22T23:59:59Z";
const DEAL_5D = "2026-12-24T23:59:59Z";
const inWeek = (_d = 7) => DEAL_1W;

export const products: Product[] = [
  {
    id: "p1",
    slug: "macbook-air-m4",
    name: "MacBook Air M4",
    brand: "Apple",
    category: "laptops",
    price: 1199,
    mrp: 1399,
    image: laptopAir,
    gallery: [laptopAir, laptopXps, laptopPavilion],
    rating: 4.9,
    reviewCount: 1284,
    stock: 24,
    isFeatured: true,
    isBestSeller: true,
    badge: "New",
    shortDescription: "Ultra-thin laptop with the new M4 chip.",
    description:
      "Powered by the next-gen M4 chip, the MacBook Air delivers blazing performance and all-day battery life in a fanless, ultra-portable design.",
    specs: {
      Processor: "Apple M4 (10-core CPU)",
      RAM: "16 GB Unified",
      Storage: "512 GB SSD",
      Display: "13.6\" Liquid Retina, 500 nits",
      Battery: "Up to 18 hours",
      OS: "macOS Sequoia",
      Weight: "1.24 kg",
    },
    variants: [
      { type: "color", label: "Color", values: ["Silver", "Midnight", "Starlight"] },
      { type: "storage", label: "Storage", values: ["256GB", "512GB", "1TB"] },
    ],
    highlights: [
      "All-day 18h battery",
      "Liquid Retina display",
      "Fanless silent design",
      "Magic Keyboard with Touch ID",
    ],
  },
  {
    id: "p2",
    slug: "dell-xps-15",
    name: "Dell XPS 15",
    brand: "Dell",
    category: "laptops",
    price: 1799,
    mrp: 2099,
    image: laptopXps,
    gallery: [laptopXps, laptopAir, laptopThinkpad],
    rating: 4.7,
    reviewCount: 642,
    stock: 12,
    isFeatured: true,
    shortDescription: "Creator-grade powerhouse with OLED display.",
    description:
      "The Dell XPS 15 pairs Intel Core Ultra performance with a stunning OLED display, built for creators and professionals.",
    specs: {
      Processor: "Intel Core Ultra 9 185H",
      RAM: "32 GB DDR5",
      Storage: "1 TB NVMe SSD",
      Display: "15.6\" 3.5K OLED Touch",
      Battery: "Up to 13 hours",
      OS: "Windows 11 Pro",
      Graphics: "NVIDIA RTX 4060 8GB",
    },
    highlights: ["3.5K OLED Touch", "RTX 4060 graphics", "CNC aluminum body"],
  },
  {
    id: "p3",
    slug: "hp-pavilion-15",
    name: "HP Pavilion 15",
    brand: "HP",
    category: "laptops",
    price: 749,
    mrp: 899,
    image: laptopPavilion,
    gallery: [laptopPavilion, laptopAir],
    rating: 4.4,
    reviewCount: 318,
    stock: 41,
    isFeatured: true,
    isDeal: true,
    dealEndsAt: inWeek(2),
    shortDescription: "Reliable everyday laptop for work and study.",
    description:
      "A versatile all-rounder with a vibrant display and modern design — perfect for students, families, and remote workers.",
    specs: {
      Processor: "AMD Ryzen 7 7730U",
      RAM: "16 GB DDR4",
      Storage: "512 GB SSD",
      Display: "15.6\" Full HD IPS",
      Battery: "Up to 10 hours",
      OS: "Windows 11 Home",
    },
    highlights: ["Fast SSD", "Backlit keyboard", "Premium aluminum lid"],
  },
  {
    id: "p4",
    slug: "lenovo-thinkpad-x1",
    name: "Lenovo ThinkPad X1",
    brand: "Lenovo",
    category: "laptops",
    price: 1599,
    mrp: 1899,
    image: laptopThinkpad,
    gallery: [laptopThinkpad, laptopXps],
    rating: 4.8,
    reviewCount: 514,
    stock: 18,
    isFeatured: true,
    isBestSeller: true,
    shortDescription: "Business ultrabook with legendary keyboard.",
    description:
      "The ThinkPad X1 Carbon combines military-grade durability with the best-in-class keyboard professionals trust.",
    specs: {
      Processor: "Intel Core Ultra 7 165U",
      RAM: "16 GB LPDDR5",
      Storage: "1 TB SSD",
      Display: "14\" WUXGA IPS, 400 nits",
      Battery: "Up to 16 hours",
      OS: "Windows 11 Pro",
      Weight: "1.09 kg",
    },
    highlights: ["MIL-SPEC tested", "Carbon-fibre chassis", "Iconic TrackPoint"],
  },
  {
    id: "p5",
    slug: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    category: "smartphones",
    price: 1299,
    mrp: 1399,
    image: phoneIphone,
    gallery: [phoneIphone, phoneGalaxy],
    rating: 4.9,
    reviewCount: 2104,
    stock: 32,
    isFeatured: true,
    isBestSeller: true,
    badge: "Hot",
    shortDescription: "The most advanced iPhone ever, in titanium.",
    description:
      "Powered by the A18 Pro chip with a stunning ProMotion display and a pro-grade triple-camera system.",
    specs: {
      Processor: "A18 Pro Bionic",
      RAM: "8 GB",
      Storage: "256 GB",
      Display: "6.9\" Super Retina XDR ProMotion 120Hz",
      Camera: "48MP + 48MP UW + 12MP Tele 5x",
      Battery: "4685 mAh",
      OS: "iOS 18",
    },
    variants: [
      { type: "color", label: "Color", values: ["Natural Titanium", "Black Titanium", "White Titanium", "Desert"] },
      { type: "storage", label: "Storage", values: ["256GB", "512GB", "1TB"] },
    ],
    highlights: ["Titanium frame", "A18 Pro chip", "5x Telephoto camera", "USB-C"],
  },
  {
    id: "p6",
    slug: "samsung-galaxy-s26-ultra",
    name: "Samsung Galaxy S26 Ultra",
    brand: "Samsung",
    category: "smartphones",
    price: 1399,
    mrp: 1499,
    image: phoneGalaxy,
    gallery: [phoneGalaxy, phoneIphone],
    rating: 4.8,
    reviewCount: 1432,
    stock: 27,
    isFeatured: true,
    badge: "AI",
    shortDescription: "Galaxy AI flagship with S-Pen and 200MP camera.",
    description:
      "The Galaxy S26 Ultra brings next-level Galaxy AI, a 200MP main camera and the most refined S-Pen experience yet.",
    specs: {
      Processor: "Snapdragon 8 Gen 4 for Galaxy",
      RAM: "12 GB",
      Storage: "512 GB",
      Display: "6.8\" Dynamic AMOLED 2X 120Hz",
      Camera: "200MP + 50MP Periscope + 12MP UW + 10MP Tele",
      Battery: "5000 mAh",
      OS: "Android 15 / One UI 7",
    },
    highlights: ["Built-in S-Pen", "200MP main camera", "Galaxy AI", "Titanium frame"],
  },
  {
    id: "p7",
    slug: "xiaomi-16-pro",
    name: "Xiaomi 16 Pro",
    brand: "Xiaomi",
    category: "smartphones",
    price: 999,
    mrp: 1199,
    image: phoneXiaomi,
    gallery: [phoneXiaomi, phonePixel],
    rating: 4.6,
    reviewCount: 894,
    stock: 38,
    isFeatured: true,
    isDeal: true,
    dealEndsAt: inWeek(1),
    shortDescription: "Leica-tuned cameras at a breakthrough price.",
    description:
      "Co-engineered with Leica, the Xiaomi 16 Pro delivers professional photography with the latest Snapdragon performance.",
    specs: {
      Processor: "Snapdragon 8 Elite",
      RAM: "16 GB LPDDR5X",
      Storage: "512 GB UFS 4.0",
      Display: "6.73\" AMOLED 120Hz 3200 nits",
      Camera: "50MP Leica + 50MP UW + 50MP Tele",
      Battery: "5400 mAh / 120W charging",
      OS: "HyperOS 2",
    },
    highlights: ["Leica optics", "120W HyperCharge", "3200 nit display"],
  },
  {
    id: "p8",
    slug: "google-pixel-10",
    name: "Google Pixel 10",
    brand: "Google",
    category: "smartphones",
    price: 899,
    mrp: 999,
    image: phonePixel,
    gallery: [phonePixel, phoneXiaomi],
    rating: 4.7,
    reviewCount: 728,
    stock: 22,
    isFeatured: true,
    shortDescription: "Pure Android with the smartest AI camera.",
    description:
      "The Pixel 10 brings the cleanest Android experience and Google's most advanced computational photography.",
    specs: {
      Processor: "Google Tensor G5",
      RAM: "12 GB",
      Storage: "256 GB",
      Display: "6.3\" OLED 120Hz",
      Camera: "50MP + 48MP UW + 48MP Tele 5x",
      Battery: "4700 mAh",
      OS: "Android 15",
    },
    highlights: ["7 years of updates", "Magic Editor", "Pure Android"],
  },
  {
    id: "p9",
    slug: "ipad-pro-13",
    name: "iPad Pro 13\" M4",
    brand: "Apple",
    category: "tablets",
    price: 1299,
    mrp: 1399,
    image: tablet,
    gallery: [tablet],
    rating: 4.8,
    reviewCount: 612,
    stock: 19,
    shortDescription: "Tandem OLED tablet powered by M4.",
    description: "The thinnest Apple product ever, with a stunning Ultra Retina XDR Tandem OLED display.",
    specs: {
      Processor: "Apple M4",
      RAM: "8 GB",
      Storage: "256 GB",
      Display: "13\" Ultra Retina XDR Tandem OLED",
      OS: "iPadOS 18",
    },
    highlights: ["Tandem OLED", "Apple Pencil Pro", "M4 silicon"],
  },
  {
    id: "p10",
    slug: "galaxy-tab-s10-ultra",
    name: "Galaxy Tab S10 Ultra",
    brand: "Samsung",
    category: "tablets",
    price: 1199,
    mrp: 1299,
    image: tablet,
    gallery: [tablet],
    rating: 4.6,
    reviewCount: 287,
    stock: 11,
    shortDescription: "Massive 14.6\" AMOLED Android tablet.",
    description: "Productivity meets entertainment on Samsung's largest, brightest AMOLED tablet.",
    specs: { Processor: "Dimensity 9300+", RAM: "12 GB", Storage: "512 GB", Display: "14.6\" Dynamic AMOLED 2X" },
    highlights: ["S-Pen included", "DeX desktop mode", "14.6\" AMOLED"],
  },
  {
    id: "p11",
    slug: "playstation-5-pro",
    name: "PlayStation 5 Pro",
    brand: "Sony",
    category: "gaming",
    price: 699,
    mrp: 799,
    image: console_,
    gallery: [console_, controller],
    rating: 4.9,
    reviewCount: 1820,
    stock: 14,
    isBestSeller: true,
    isDeal: true,
    dealEndsAt: inWeek(3),
    shortDescription: "Next-gen 8K gaming console.",
    description: "Experience games in stunning 8K with ray-tracing, 120fps and lightning-fast SSD loading.",
    specs: { CPU: "AMD Zen 4 8-core", GPU: "RDNA 3 33.5 TFLOPS", Storage: "2 TB NVMe SSD", Output: "8K HDR" },
    highlights: ["8K HDR Gaming", "Ray-tracing", "2TB SSD"],
  },
  {
    id: "p12",
    slug: "pro-wireless-controller",
    name: "Pro Wireless Controller",
    brand: "Logitech",
    category: "gaming",
    price: 129,
    mrp: 169,
    image: controller,
    gallery: [controller],
    rating: 4.7,
    reviewCount: 412,
    stock: 56,
    shortDescription: "Pro-grade controller with Hall-effect sticks.",
    description: "Hall-effect joysticks, low-latency 2.4GHz wireless and 40-hour battery life.",
    specs: { Connectivity: "2.4GHz / BT / USB-C", Battery: "40 hrs", Sticks: "Hall-effect" },
    highlights: ["Hall-effect sticks", "Sub-1ms latency"],
  },
  {
    id: "p13",
    slug: "rgb-mechanical-keyboard",
    name: "RGB Mechanical Keyboard",
    brand: "Asus",
    category: "gaming",
    price: 179,
    mrp: 219,
    image: keyboard,
    gallery: [keyboard],
    rating: 4.6,
    reviewCount: 298,
    stock: 73,
    shortDescription: "Hot-swappable optical mechanical keyboard.",
    description: "Tournament-grade keyboard with optical switches and per-key RGB.",
    specs: { Switches: "Optical Red", Layout: "TKL", Lighting: "Per-key RGB" },
    highlights: ["Hot-swappable", "Optical switches"],
  },
  {
    id: "p14",
    slug: "studio-pro-headphones",
    name: "Studio Pro Headphones",
    brand: "JBL",
    category: "headphones",
    price: 349,
    mrp: 449,
    image: headphones,
    gallery: [headphones, earbuds],
    rating: 4.7,
    reviewCount: 962,
    stock: 47,
    isBestSeller: true,
    shortDescription: "Hi-fi ANC over-ear headphones.",
    description: "Studio-tuned sound with adaptive noise cancellation and 60-hour battery life.",
    specs: { Driver: "40mm Dynamic", ANC: "Adaptive", Battery: "60 hrs", Codec: "LDAC / aptX" },
    highlights: ["Adaptive ANC", "60h battery", "Hi-Res Audio"],
  },
  {
    id: "p15",
    slug: "true-wireless-buds",
    name: "True Wireless Earbuds",
    brand: "Apple",
    category: "headphones",
    price: 249,
    mrp: 279,
    image: earbuds,
    gallery: [earbuds],
    rating: 4.6,
    reviewCount: 1488,
    stock: 88,
    isBestSeller: true,
    shortDescription: "Spatial audio earbuds with ANC.",
    description: "Immersive spatial audio with adaptive transparency and all-day comfort.",
    specs: { Battery: "6h + 24h case", ANC: "Active", Water: "IP54" },
    highlights: ["Spatial Audio", "ANC"],
  },
  {
    id: "p16",
    slug: "smartwatch-ultra",
    name: "Smartwatch Ultra",
    brand: "Apple",
    category: "smartwatches",
    price: 799,
    mrp: 899,
    image: smartwatch,
    gallery: [smartwatch],
    rating: 4.8,
    reviewCount: 711,
    stock: 33,
    isBestSeller: true,
    shortDescription: "Rugged titanium adventure smartwatch.",
    description: "Built for adventure with 36-hour battery, dual-frequency GPS and titanium case.",
    specs: { Case: "49mm Titanium", Battery: "36 hrs", GPS: "Dual-frequency", Water: "100m" },
    highlights: ["Dual-freq GPS", "100m water-resistant"],
  },
  {
    id: "p17",
    slug: "tech-accessory-kit",
    name: "Pro Accessory Kit",
    brand: "Logitech",
    category: "accessories",
    price: 149,
    mrp: 199,
    image: accessories,
    gallery: [accessories, keyboard],
    rating: 4.5,
    reviewCount: 234,
    stock: 64,
    isDeal: true,
    dealEndsAt: inWeek(5),
    shortDescription: "Complete tech kit: mouse, hub, cables.",
    description: "Everything you need to set up your modern workspace.",
    specs: { Includes: "Mouse, USB-C Hub, 3× Cables, Carrying Pouch" },
    highlights: ["USB-C 7-in-1 hub", "Ergonomic mouse"],
  },
  {
    id: "p18",
    slug: "mesh-wifi-router",
    name: "Mesh Wi-Fi 7 Router",
    brand: "Asus",
    category: "networking",
    price: 449,
    mrp: 549,
    image: router,
    gallery: [router],
    rating: 4.7,
    reviewCount: 187,
    stock: 29,
    shortDescription: "Tri-band Wi-Fi 7 mesh system.",
    description: "Blanket your home in blazing-fast Wi-Fi 7 with seamless mesh roaming.",
    specs: { Standard: "Wi-Fi 7", Bands: "Tri-band", Coverage: "6000 sq ft", Ports: "2.5GbE × 4" },
    highlights: ["Wi-Fi 7", "Tri-band", "6000 sq ft"],
  },
];

export const categories: { slug: Category; label: string; image: string; description: string }[] = [
  { slug: "laptops", label: "Laptops", image: laptopAir, description: "From ultrabooks to creator powerhouses" },
  { slug: "smartphones", label: "Smartphones", image: phoneIphone, description: "Latest flagships from every brand" },
  { slug: "tablets", label: "Tablets", image: tablet, description: "Work and play on the go" },
  { slug: "gaming", label: "Gaming Consoles", image: console_, description: "Next-gen gaming experiences" },
  { slug: "headphones", label: "Headphones", image: headphones, description: "Hi-fi audio & noise cancelling" },
  { slug: "smartwatches", label: "Smart Watches", image: smartwatch, description: "Stay connected, stay healthy" },
  { slug: "accessories", label: "Accessories", image: accessories, description: "Mice, keyboards, hubs & cables" },
  { slug: "networking", label: "Networking", image: router, description: "Wi-Fi 7 routers & mesh systems" },
];

export const brands = [
  "Apple", "Samsung", "Dell", "HP", "Lenovo", "Asus", "Acer", "Xiaomi", "Logitech", "JBL", "Sony", "Google",
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byCategory = (cat: Category) => products.filter((p) => p.category === cat);
export const featured = () => products.filter((p) => p.isFeatured);
export const bestSellers = () => products.filter((p) => p.isBestSeller);
export const deals = () => products.filter((p) => p.isDeal);
