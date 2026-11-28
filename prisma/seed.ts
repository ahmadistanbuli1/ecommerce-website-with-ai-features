import "dotenv/config";
import { prisma } from "../src/lib/prisma";

const INITIAL_PRODUCTS = [
  {
    name: 'UltraSharp 27" 4K USB-C Hub Monitor',
    shortDescription:
      "Crisp 4K IPS display with 90W USB-C power delivery for clean setups.",
    description:
      "Designed for developers and creators. Features an IPS Black panel, eye-comfort technology, and built-in Ethernet and USB-C hub to charge your laptop with a single cable.",
    category: "Electronics",
    tags: [
      "monitor",
      "4k",
      "display",
      "usb-c",
      "workspace",
      "programming",
      "productivity",
    ],
    price: 38900,
    stock: 15,
    imageUrl:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    name: "Keychron Pro Wireless Mechanical Keyboard",
    shortDescription:
      "Hot-swappable tactile mechanical keyboard with aluminum frame.",
    description:
      "75% compact layout with QMK/VIA support, PBT keycaps, and multi-device Bluetooth 5.1 connectivity for seamless switching between Mac and Windows.",
    category: "Electronics",
    tags: [
      "keyboard",
      "mechanical",
      "wireless",
      "coding",
      "gaming",
      "setup",
      "tactile",
    ],
    price: 11900,
    stock: 25,
    imageUrl:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    name: "Master Precision Ergonomic Wireless Mouse",
    shortDescription:
      "Electromagnetic scroll wheel with 8K DPI track-on-glass sensor.",
    description:
      "Sculpted for palm support during long coding sessions. Quiet-click switches and customizable thumb buttons for horizontal scrolling.",
    category: "Electronics",
    tags: [
      "mouse",
      "wireless",
      "ergonomic",
      "productivity",
      "coding",
      "silent",
    ],
    price: 8900,
    stock: 30,
    imageUrl:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    name: "Studio ANC Over-Ear Wireless Headphones",
    shortDescription:
      "Adaptive active noise cancellation with 40-hour battery life.",
    description:
      "Block out distractions in noisy environments. Plush memory foam earcups with spatial audio and crystal-clear dual-beamforming microphones for meetings.",
    category: "Electronics",
    tags: [
      "headphones",
      "audio",
      "anc",
      "noise-cancelling",
      "wireless",
      "focus",
      "meetings",
    ],
    price: 21500,
    stock: 18,
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  {
    name: "AeroMesh Pro Ergonomic Office Chair",
    shortDescription:
      "Breathable mesh back with dynamic lumbar support and 4D armrests.",
    description:
      "Engineered for 8+ hours of sitting. Adjustable seat depth, synchronous tilt mechanism, and reinforced aluminum wheelbase.",
    category: "Workspace",
    tags: [
      "chair",
      "ergonomic",
      "office",
      "posture",
      "comfort",
      "home-office",
      "furniture",
    ],
    price: 29900,
    stock: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    name: "Halo ScreenBar Asymmetric Monitor Light",
    shortDescription:
      "Zero-glare LED desk lamp that mounts directly on top of your monitor.",
    description:
      "Saves desk space and eliminates screen reflection. Features wireless rotary dimmer for brightness and color temperature adjustment (2700K - 6500K).",
    category: "Workspace",
    tags: [
      "lighting",
      "lamp",
      "lightbar",
      "eye-care",
      "desk",
      "minimalist",
      "night-work",
    ],
    price: 5900,
    stock: 40,
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    name: "Walnut & Aluminum Dual Monitor Riser Shelf",
    shortDescription:
      "Elevates screens to eye level while organizing keyboard and accessories.",
    description:
      "Handcrafted solid American walnut top with anodized aluminum legs. Creates hidden storage underneath for notebooks, docks, and audio interfaces.",
    category: "Workspace",
    tags: [
      "desk-shelf",
      "organizer",
      "wood",
      "stand",
      "ergonomic",
      "minimalist",
      "workspace",
    ],
    price: 10500,
    stock: 14,
    imageUrl:
      "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  {
    name: "Thunderbolt 4 12-in-1 Pro Docking Station",
    shortDescription:
      "Single-cable expansion with dual 4K HDMI, SD 4.0, and 2.5Gb Ethernet.",
    description:
      "Turn your laptop into a desktop powerhouse. Aircraft-grade aluminum enclosure keeps temperatures low during heavy data transfers.",
    category: "Accessories",
    tags: [
      "dock",
      "usb-c",
      "hub",
      "thunderbolt",
      "cables",
      "connectivity",
      "laptop",
    ],
    price: 14500,
    stock: 22,
    imageUrl:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    name: "Merino Wool & Vegan Leather Desk Mat XL",
    shortDescription:
      "Water-resistant dual-layer desk pad for smooth mouse gliding.",
    description:
      "Defines your workspace visually and acoustically dampens keyboard typing sounds. Non-slip natural felt base.",
    category: "Accessories",
    tags: [
      "desk-mat",
      "mousepad",
      "minimalist",
      "budget",
      "accessories",
      "aesthetic",
    ],
    price: 3500,
    stock: 50,
    imageUrl:
      "https://images.unsplash.com/photo-1616628188550-808682f3926d?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    name: "GaN 140W 4-Port Fast Desktop Charger",
    shortDescription:
      "Compact Gallium Nitride power station for laptops, tablets, and phones.",
    description:
      "Replaces four bulky power bricks with one sleek desktop unit. Intelligent dynamic power allocation protects battery health.",
    category: "Accessories",
    tags: [
      "charger",
      "power",
      "usb-c",
      "fast-charge",
      "travel",
      "budget",
      "accessories",
    ],
    price: 6500,
    stock: 35,
    imageUrl:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  {
    name: "FocusFlow Organic Matcha & L-Theanine Blend",
    shortDescription:
      "Clean, jitter-free mental energy for deep coding and study sessions.",
    description:
      "Ceremonial grade Japanese Uji Matcha paired with Lion's Mane mushroom extract for sustained cognitive clarity without the coffee crash.",
    category: "Nutrition",
    tags: [
      "focus",
      "energy",
      "matcha",
      "nootropic",
      "brain",
      "healthy",
      "budget",
      "drink",
    ],
    nutritionalInfo: {
      calories: 15,
      protein: "1g",
      caffeine: "45mg",
      sugar: "0g",
    },
    price: 3200,
    stock: 60,
    imageUrl:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    name: "Whey Isolate Cold-Brew Protein Pack (2kg)",
    shortDescription:
      "High-purity protein with real Arabica coffee for active developers.",
    description:
      "Fast-absorbing grass-fed whey isolate. Ideal for quick morning nutrition before lectures or intense sprint deadlines.",
    category: "Nutrition",
    tags: [
      "protein",
      "fitness",
      "nutrition",
      "coffee",
      "supplement",
      "energy",
      "health",
    ],
    nutritionalInfo: {
      calories: 120,
      protein: "25g",
      caffeine: "60mg",
      sugar: "1g",
    },
    price: 5400, // $54.00
    stock: 28,
    imageUrl:
      "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
];

async function main() {
  console.log("Starting database seeding...");

  await prisma.product.deleteMany();

  const result = await prisma.product.createMany({
    data: INITIAL_PRODUCTS,
  });

  console.log(
    `Successfully seeded ${result.count} products across 4 categories!`,
  );
}

main()
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
