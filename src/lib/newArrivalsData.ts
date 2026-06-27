import { Product } from "../types.js";

// 1. PENDANTS (10 products)
export const PENDANTS_PRODUCTS: Product[] = [
  {
    id: "prod-pendant-1",
    name: "Classic Solitaire Diamond Pendant",
    slug: "classic-solitaire-diamond-pendant",
    category: "Pendants",
    price: 999,
    originalPrice: 1999,
    badge: "Bestseller",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599643478494-0a2c4e96ce5c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An elegant solitaire cubic zirconia pendant suspended on a highly polished ultra-durable thin chain. Crafted in 18K Gold PVD coating that is entirely waterproof and tarnish-free.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold PVD Coating",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic"
    },
    careInstructions: "Wash with warm water and soap. Wipe with a dry microfiber cloth.",
    certifications: ["Kiara Luxury Certified", "BIS Sovereign Hallmark Stamped"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 20 }],
    seo: { title: "Solitaire Pendant | Kiara Jewels", description: "Waterproof Solitaire Pendant", keywords: ["pendant"] },
    createdAt: "2026-05-15T08:00:00Z"
  },
  {
    id: "prod-pendant-2",
    name: "Heart Lock Golden Pendant",
    slug: "heart-lock-golden-pendant",
    category: "Pendants",
    price: 899,
    originalPrice: 1699,
    badge: "New",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A delicate heart lock motif crafted exquisitely under a dry-vacuum environment to bind real 18K yellow gold molecules molecularly.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold PVD Coating",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes"
    },
    careInstructions: "Keep clean by drying after intensive water contact.",
    certifications: ["Kiara Standard"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 15 }],
    seo: { title: "Heart Pendant | Kiara Jewels", description: "Waterproof Heart Pendant", keywords: ["pendant"] },
    createdAt: "2026-05-16T08:00:00Z"
  },
  {
    id: "prod-pendant-3",
    name: "Celestine Starry Compass Medallion",
    slug: "celestine-starry-compass-medallion",
    category: "Pendants",
    price: 1199,
    originalPrice: 2199,
    badge: "Limited Edition",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599643478494-0a2c4e96ce5c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Centered with a detailed compass star engraving, set in medical-grade hypoallergenic stainless steel. Suitable for delicate skin types.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Clean with mild soap periodically.",
    certifications: ["Sovereign Hallmark State Certificate"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 12 }],
    seo: { title: "Star Compass Medallion", description: "Premium Gold Star Compass", keywords: ["compass"] },
    createdAt: "2026-05-17T08:00:00Z"
  },
  {
    id: "prod-pendant-4",
    name: "Royal Crescent Moon Pendant",
    slug: "royal-crescent-moon-pendant",
    category: "Pendants",
    price: 949,
    originalPrice: 1799,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A gorgeous curving lunar crescent silhouette inlaid with micro-stones for a high-intensity glitter.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Wipe with a soft cloth after intensive sweated workouts.",
    certifications: ["Kiara Luxury Certified"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 18 }],
    seo: { title: "Crescent Moon Pendant", description: "Gold Crescent Moon", keywords: ["moon"] },
    createdAt: "2026-05-18T08:00:00Z"
  },
  {
    id: "prod-pendant-5",
    name: "Minimalist Emerald Hexagon Pendant",
    slug: "minimalist-emerald-hexagon-pendant",
    category: "Pendants",
    price: 1099,
    originalPrice: 1999,
    badge: "New",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Features an emerald-colored simulated crystal centerpiece set inside a minimalist hexagonal framework.",
    specifications: { Material: "316L Surgical Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Ensure no strong chemicals are sprayed directly on the center crystal.",
    certifications: ["BIS Standard Certified"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Emerald", stock: 20 }],
    seo: { title: "Emerald Hexagon Pendant", description: "Emerald Pendant Gold", keywords: ["emerald"] },
    createdAt: "2026-05-19T08:00:00Z"
  },
  {
    id: "prod-pendant-6",
    name: "Infinite Love Twin Loops Pendant",
    slug: "infinite-love-twin-loops",
    category: "Pendants",
    price: 799,
    originalPrice: 1499,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Two interlocking circle loops symbolizing eternity. Completely hypoallergenic, water-proof, sweat-proof.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Simple water rinsing is sufficient.",
    certifications: ["Kiara Certified"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 30 }],
    seo: { title: "Interlocking Circles Pendant", description: "Infinity Pendant Gold", keywords: ["circles"] },
    createdAt: "2026-05-20T08:00:00Z"
  },
  {
    id: "prod-pendant-7",
    name: "Lotus Blossom Sacred Pendant",
    slug: "lotus-blossom-sacred-pendant",
    category: "Pendants",
    price: 999,
    originalPrice: 1899,
    badge: "New",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"
    ],
    description: "The pristine sacred Lotus bloom, etched into a solid gold-plated disc. Hypoallergenic nickel-free safety.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Gently wipe with dry cloth.",
    certifications: ["BIS Sovereign Stamped"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 15 }],
    seo: { title: "Lotus Gold Pendant", description: "Sacred Lotus Pendant", keywords: ["lotus"] },
    createdAt: "2026-05-21T08:00:00Z"
  },
  {
    id: "prod-pendant-8",
    name: "Trinity Freshwater Pearl Pendant",
    slug: "trinity-freshwater-pearl-pendant",
    category: "Pendants",
    price: 1249,
    originalPrice: 2399,
    badge: "Limited Edition",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Three gorgeous surrogate Akoya shell pearls aligned vertically on a sleek 18K yellow gold bail.",
    specifications: { Material: "316L Stainless Steel & Shell Pearl", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Dab pearls with a damp cloth; avoid heavy chemical direct sprays.",
    certifications: ["Kiara Premium Hallmark"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Akoya Pearl", stock: 10 }],
    seo: { title: "Trinity Pearl Pendant", description: "Freshwater Pearl Gold Pendant", keywords: ["pearl"] },
    createdAt: "2026-05-22T08:00:00Z"
  },
  {
    id: "prod-pendant-9",
    name: "Vintage Filigree Oval Medallion",
    slug: "vintage-filigree-oval-medallion",
    category: "Pendants",
    price: 1150,
    originalPrice: 2099,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Classic South-Indian antique inspired delicate filigree border surrounding a sleek gold finish plate.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Simple washing with soap, followed by air dry.",
    certifications: ["BIS Standard Stamp"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 14 }],
    seo: { title: "Vintage Gold Pendant", description: "Vintage Filigree Medallion", keywords: ["vintage"] },
    createdAt: "2026-05-23T08:00:00Z"
  },
  {
    id: "prod-pendant-10",
    name: "Sovereign Initial Tag Pendant",
    slug: "sovereign-initial-tag-pendant",
    category: "Pendants",
    price: 799,
    originalPrice: 1499,
    badge: "Bestseller",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A customized luxury dog-tag initial customized piece. Minimalist daily signature wear.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Wipe with simple cotton cloth.",
    certifications: ["Kiara Premium Stamped Cert"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 40 }],
    seo: { title: "Initial Tag Gold Pendant", description: "Sovereign Initial Gold", keywords: ["initial"] },
    createdAt: "2026-05-24T08:00:00Z"
  }
];

// 2. EARRINGS (8 products)
export const EARRINGS_PRODUCTS: Product[] = [
  {
    id: "prod-earrings-stud",
    name: "Premium Cubic Zirconia Daily Studs",
    slug: "cz-daily-studs",
    category: "Earrings",
    price: 399,
    originalPrice: 799,
    badge: "New",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Minimal daily studs made from 316L Stainless Steel and layered in 18K Gold PVD coating. Designed for sensitive ears.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Wipe clean with a soft microfiber cloth.",
    certifications: ["Kiara Luxury Certified", "BIS Sovereign Hallmark Stamped"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 25 }],
    seo: { title: "Solitaire Studs", description: "Waterproof Solitaire Studs", keywords: ["studs"] },
    createdAt: "2026-05-10T12:00:00Z"
  },
  {
    id: "prod-earrings-hoop",
    name: "Sleek Ribbon Twist Hoop Earrings",
    slug: "ribbon-twist-hoops",
    category: "Earrings",
    price: 899,
    originalPrice: 1599,
    badge: "Bestseller",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Impeccably twisted hoop contours offering a secure latch-back lock. Waterproof and sweatproof.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Wipe with clean cotton.",
    certifications: ["Sovereign Stamp"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 35 }],
    seo: { title: "Twisted Gold Hoops", description: "Sleek Ribbon Twist Hoops", keywords: ["hoops"] },
    createdAt: "2026-05-12T10:00:00Z"
  },
  {
    id: "prod-earrings-pearl",
    name: "Korean Glass Shell Pearl Drops",
    slug: "korean-shell-pearl-drops",
    category: "Earrings",
    price: 799,
    originalPrice: 1299,
    badge: "New",
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Sourced high-grade Akoya surrogate shell pearls delivering deep iridescent luster.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Avoid direct heavy chemical sprays.",
    certifications: ["BIS Standard Hallmark"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Akoya Pearl", stock: 15 }],
    seo: { title: "Korean Pearl Drops", description: "Korean Shell Pearl drops", keywords: ["pearls"] },
    createdAt: "2026-05-14T11:00:00Z"
  },
  {
    id: "prod-earrings-korean",
    name: "Dainty Blossom Korean Drop Earrings",
    slug: "dainty-blossom-korean-drops",
    category: "Earrings",
    price: 449,
    originalPrice: 899,
    badge: "New",
    rating: 4.6,
    images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Delicate petals structured beautifully for a romantic Korean style accent. Built in premium skin-safe finish.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Gently wipe clean with clean baby wipe.",
    certifications: ["Kiara Certified"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 22 }],
    seo: { title: "Dainty Drops", description: "Korean flower drop earrings", keywords: ["korean"] },
    createdAt: "2026-05-16T12:00:00Z"
  },
  {
    id: "prod-earrings-5",
    name: "Classic Polished Daily Hoops",
    slug: "classic-polished-daily-hoops",
    category: "Earrings",
    price: 499,
    originalPrice: 999,
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1588444839799-eb6cd7798109?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Perfect round minimalist hoops for everyday office wear. Never fade, rust-proof, scratch-resistant.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Soap water wash works perfectly.",
    certifications: ["Kiara Premium Stamp"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 50 }],
    seo: { title: "Daily Gold Hoops", description: "Classic Gold Hoops", keywords: ["hoops"] },
    createdAt: "2026-05-18T09:00:00Z"
  },
  {
    id: "prod-earrings-6",
    name: "Shimmering Starburst Stud Earrings",
    slug: "shimmering-starburst-studs",
    category: "Earrings",
    price: 549,
    originalPrice: 1099,
    badge: "New",
    rating: 4.8,
    images: ["https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Faceted celestial stars designed to catch light beautifully. Ideal as second piercing or main stars.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Wipe with dry cloth.",
    certifications: ["BIS Sovereign Stamped"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 18 }],
    seo: { title: "Starburst Gold Studs", description: "Starburst celestial studs", keywords: ["starburst"] },
    createdAt: "2026-05-19T09:00:00Z"
  },
  {
    id: "prod-earrings-7",
    name: "Emerald Cut Regal Solitaire Studs",
    slug: "emerald-cut-regal-solitaire",
    category: "Earrings",
    price: 699,
    originalPrice: 1299,
    badge: "Limited Edition",
    rating: 4.9,
    images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Classic emerald shape cubic zirconia solitaire bezel-set in thick hypoallergenic golden borders.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Do not expose to heavy acid cleaning agents.",
    certifications: ["Kiara Gold Stamp of Trust"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 12 }],
    seo: { title: "Emerald Cut Studs", description: "Emerald bezel gold studs", keywords: ["emerald"] },
    createdAt: "2026-05-20T09:00:00Z"
  },
  {
    id: "prod-earrings-8",
    name: "Petite Heart Huggie Earrings",
    slug: "petite-heart-huggies",
    category: "Earrings",
    price: 599,
    originalPrice: 1199,
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Tiny comfortable gold huggies with a dangling solid gold-plated heart. Safe to sleep and work out in.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD", Waterproof: "Yes" },
    careInstructions: "Simple washing with soap water.",
    certifications: ["Kiara Standard Certified"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 30 }],
    seo: { title: "Heart Gold Huggies", description: "Petite Heart Huggies", keywords: ["heart"] },
    createdAt: "2026-05-21T09:00:00Z"
  }
];

// 3. BRACELETS (8 products)
export const BRACELETS_PRODUCTS: Product[] = [
  {
    id: "prod-bracelets-chain",
    name: "Dainty Paperclip Link Chain Bracelet",
    slug: "paperclip-link-chain-bracelet",
    category: "Bracelets",
    price: 799,
    originalPrice: 1399,
    badge: "Bestseller",
    rating: 4.8,
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "The classical rectangle link paperclip design. Fully customizable lobster claws clasp.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD" },
    careInstructions: "Clean with soft cloth periodically.",
    certifications: ["Kiara Verified"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 40 }],
    seo: { title: "Paperclip Gold Bracelet", description: "Paperclip delicate bracelet", keywords: ["paperclip"] },
    createdAt: "2026-05-25T09:00:00Z"
  },
  {
    id: "prod-bracelets-charm",
    name: "North Star Celestial Lucky Charm Bracelet",
    slug: "northstar-celestial-charm-bracelet",
    category: "Bracelets",
    price: 1290,
    originalPrice: 2290,
    badge: "Limited Edition",
    rating: 4.9,
    images: ["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Centered with a compass-etched golden medallion charm alongside brilliant star drops.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD" },
    careInstructions: "Dry well after showing.",
    certifications: ["BIS Hallmark Standards"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 15 }],
    seo: { title: "Celestial Star Bracelet", description: "Lucky charm gold bracelet", keywords: ["celestial"] },
    createdAt: "2026-05-25T15:00:00Z"
  },
  {
    id: "prod-bracelets-minimal",
    name: "Classic Smooth Slideways Wrist Cuff",
    slug: "smooth-slideways-wrist-cuff",
    category: "Bracelets",
    price: 449,
    originalPrice: 899,
    badge: "New",
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Highly polished golden cuff with comfortable open ends. Sleek, minimalist design fits beautifully.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD" },
    careInstructions: "Gently expand loop ends.",
    certifications: ["Kiara Premium Stamp"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 35 }],
    seo: { title: "Minimal Wrist Cuff", description: "Sleek gold wrist cuff", keywords: ["cuff"] },
    createdAt: "2026-05-26T08:00:00Z"
  },
  {
    id: "prod-bracelet-4",
    name: "Twisted Rope Infinity Bracelet",
    slug: "twisted-rope-infinity",
    category: "Bracelets",
    price: 699,
    originalPrice: 1299,
    rating: 4.6,
    images: ["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Delicate rope links woven with micro precision to reflect light like sovereign solid gold.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD" },
    careInstructions: "Soap rinse keeps chain spacing bright.",
    certifications: ["Kiara Stamped standard"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 25 }],
    seo: { title: "Twisted Rope Bangle", description: "Twisted rope golden bracelet", keywords: ["rope"] },
    createdAt: "2026-05-23T10:00:00Z"
  },
  {
    id: "prod-bracelet-5",
    name: "Elegant Herringbone Thin Bracelet",
    slug: "elegant-herringbone-thin",
    category: "Bracelets",
    price: 899,
    originalPrice: 1599,
    badge: "Bestseller",
    rating: 4.8,
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Ultra-thin, liquid-smooth gold herringbone chain. Sits flush against the skin. Completely water-friendly.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD" },
    careInstructions: "Lay flat when storing to prevent structural kinking.",
    certifications: ["Sovereign Hallmark Stamp"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 18 }],
    seo: { title: "Herringbone Gold Bracelet", description: "Smooth herringbone link chain", keywords: ["herringbone"] },
    createdAt: "2026-05-24T10:00:00Z"
  },
  {
    id: "prod-bracelet-6",
    name: "Double Layered Cable Link Chain",
    slug: "double-layered-cable",
    category: "Bracelets",
    price: 749,
    originalPrice: 1349,
    badge: "New",
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Two aligned golden cable links on a single secure clasp. Effortless multi-stacking look.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD" },
    careInstructions: "Simple washing under plain tap water.",
    certifications: ["Kiara Genuine Certification"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 20 }],
    seo: { title: "Double Layered gold Bracelet", description: "Double layered chain gold", keywords: ["stack"] },
    createdAt: "2026-05-25T10:00:00Z"
  },
  {
    id: "prod-bracelet-7",
    name: "Sparkling CZ Halo Tennis Bracelet",
    slug: "cz-halo-tennis",
    category: "Bracelets",
    price: 1499,
    originalPrice: 2799,
    badge: "Limited Edition",
    rating: 4.9,
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Classic continuous tennis lineup featuring dazzling hand-set round cut cubic zirconia stones.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD" },
    careInstructions: "Keep clear of immediate corrosive hair bleach ingredients.",
    certifications: ["GIA Standard Graded CZ Star"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 8 }],
    seo: { title: "Tennis Gold Bracelet", description: "Continuous diamond tennis stack", keywords: ["tennis"] },
    createdAt: "2026-05-26T10:00:00Z"
  },
  {
    id: "prod-bracelet-8",
    name: "Imperial Golden Beads Wristlet",
    slug: "imperial-golden-beads",
    category: "Bracelets",
    price: 649,
    originalPrice: 1199,
    rating: 4.6,
    images: ["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Charming spherically polished golden bead spheres. Beautiful, classic, sweat-friendly.",
    specifications: { Material: "316L Stainless Steel", Finish: "18K Gold PVD" },
    careInstructions: "Air dry after daily showers.",
    certifications: ["Kiara standard Stamp"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 35 }],
    seo: { title: "Golden Beads Bracelet", description: "Beads wristlet bracelet", keywords: ["beads"] },
    createdAt: "2026-05-27T10:00:00Z"
  }
];

// 4. TULIP BRACELETS (4 products)
export const TULIP_BRACELETS_PRODUCTS: Product[] = [
  {
    id: "prod-tulip-1",
    name: "Kiara Enchanted Tulip Blossom Bracelet",
    slug: "kiara-enchanted-tulip-blossom",
    category: "Tulip Bracelets",
    price: 1399,
    originalPrice: 2499,
    badge: "Limited Edition",
    rating: 4.9,
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Our signature piece. Featuring a beautifully detailed miniature Tulip bud charm embedded on a gorgeous rope link bracelet. Fully finished in waterproof 18K yellow gold.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold PVD Coating",
      Subcategory: "Tulip Premium Collection",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic"
    },
    careInstructions: "Simple washing with soap water preserves the deep golden sparkle.",
    certifications: ["Kiara Luxury Certified Stamp", "BIS Sovereign Hallmark Stamped"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 15 }],
    seo: { title: "Enchanted Tulip Bracelet", description: "Waterproof Tulip charm gold bracelet", keywords: ["tulip", "bracelet"] },
    createdAt: "2026-05-24T12:00:00Z"
  },
  {
    id: "prod-tulip-2",
    name: "Elegant Gold Tulip Stem Bangle",
    slug: "elegant-gold-tulip-stem-bangle",
    category: "Tulip Bracelets",
    price: 1499,
    originalPrice: 2699,
    badge: "New",
    rating: 4.8,
    images: ["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "An elegant slim torque bangle modeled in the image of a flowing Tulip stem. Ends in two gorgeous golden petals. Hypoallergenic nickel-free safety.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold PVD Coating",
      Subcategory: "Tulip Torque Collection"
    },
    careInstructions: "Slide over the side of your wrist; avoid hard force twisting.",
    certifications: ["BIS Standard Hallmark Seal"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 12 }],
    seo: { title: "Tulip Stem Bangle", description: "Minimalist tulip stem solid torque bangle", keywords: ["tulip", "stem"] },
    createdAt: "2026-05-25T12:00:00Z"
  },
  {
    id: "prod-tulip-3",
    name: "Minimalist Tulip Petal Chain Bracelet",
    slug: "minimal-tulip-petal-chain",
    category: "Tulip Bracelets",
    price: 1199,
    originalPrice: 2199,
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Delicate linked open flower petal details cascading beautifully along a solid double layered trace chain. Designed for everyday tarnish-free wear.",
    specifications: {
      Material: "316L Stainless Steel",
      Finish: "18K Gold Deep PVD"
    },
    careInstructions: "Periodic rinsing preserves highest shine.",
    certifications: ["Kiara Certified"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 20 }],
    seo: { title: "Tulip Petal Chain", description: "Waterproof gold tulip petal chain wrist stack", keywords: ["petal", "chain"] },
    createdAt: "2026-05-26T12:00:00Z"
  },
  {
    id: "prod-tulip-4",
    name: "Coimbatore Tulip Royal Cuff Bangle",
    slug: "cbe-tulip-royal-cuff",
    category: "Tulip Bracelets",
    price: 1799,
    originalPrice: 3299,
    badge: "Limited Edition",
    rating: 4.9,
    images: ["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop", "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"],
    description: "Imperial custom statement cuff styled elegantly with three rising Tulip carvings. Coimbatore atelier masterfully crafted for Kiara Jewels CBE.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Fine PVD Coat"
    },
    careInstructions: "Wipe clean with dynamic polish cloth.",
    certifications: ["Kiara Premium Stamp of Excellence", "Hallmark Stamped"],
    variants: [{ metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 6 }],
    seo: { title: "Coimbatore Tulip Cuff", description: "Royal custom engraved tulip cuff", keywords: ["royal", "cuff"] },
    createdAt: "2026-05-27T12:00:00Z"
  }
];

export const ALL_NEW_ARRIVALS_PRODUCTS = [
  ...PENDANTS_PRODUCTS,
  ...EARRINGS_PRODUCTS,
  ...BRACELETS_PRODUCTS,
  ...TULIP_BRACELETS_PRODUCTS
];

export const NEW_ARRIVALS_CATEGORIES = [
  { name: "Pendants", count: 10, products: PENDANTS_PRODUCTS },
  { name: "Earrings", count: 8, products: EARRINGS_PRODUCTS },
  { name: "Bracelets", count: 8, products: BRACELETS_PRODUCTS },
  { name: "Tulip Bracelets", count: 4, products: TULIP_BRACELETS_PRODUCTS }
];
