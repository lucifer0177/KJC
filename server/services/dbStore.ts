import { Product, Category, Review, Coupon, Order, SupportTicket, User } from "../../src/types.js";
import { ALL_NEW_ARRIVALS_PRODUCTS } from "../../src/lib/newArrivalsData.js";

const publicImageUrl = (id: string, index?: number) => {
  // index: 1 => /images/<id>.jpg , index: 2 => /images/<id>-2.jpg, etc.
  if (!index || index === 1) return `/images/${id}.jpg`;
  return `/images/${id}-${index}.jpg`;
};

// Preset Premium Categories for Kiara Jewels CBE
export const initialCategories: Category[] = [
  {
    id: "cat-earrings",
    name: "Earrings",
    slug: "earrings",
    description: "Elegant studs, hoops, pearls, and statement pieces carefully finished in 18K gold PVD.",
    image: publicImageUrl("cat-earrings")
  },
  {
    id: "cat-necklaces",
    name: "Necklaces",
    slug: "necklaces",
    description: "Layered, minimal, pendant chains, and office-friendly lines in sovereign stainless steel.",
    image: publicImageUrl("cat-necklaces")
  },
  {
    id: "cat-rings",
    name: "Rings",
    slug: "rings",
    description: "Sleek adjustable bands, sovereign modern statements, and premium daily wear rings.",
    image: publicImageUrl("cat-rings")
  },
  {
    id: "cat-bracelets",
    name: "Bracelets",
    slug: "bracelets",
    description: "Delicate charm loops, modern chains, and tarnish-free minimal cuffs for the modern wrist.",
    image: publicImageUrl("cat-bracelets")
  }
];

/**
 * Preset Premium Products for Kiara Jewels CBE.
 * Note: `images` values are rewritten below to point to `/public/images/<product.id>...`.
 */
export const initialProducts: Product[] = [
  ...ALL_NEW_ARRIVALS_PRODUCTS,
  // ================= EARRINGS =================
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
      publicImageUrl("tricolour hoop", 1),
      publicImageUrl("tricolour hoop hover", 2)
    ],
    description: "Minimal daily studs made from 316L Stainless Steel and layered in 18K Gold PVD coating. Designed for sensitive ears, keeping their premium shine in regular use.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold PVD Coating",
      Subcategory: "Stud",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Wipe with a baby soft cloth periodically. While fully waterproof, keeping it clean preserves the high gloss shimmer.",
    certifications: ["GIA Graded Standard", "BIS Sovereign Hallmark Stamped"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 15 }
    ],
    seo: {
      title: "Premium Cubic Zirconia Daily Studs | Kiara Jewels CBE",
      description: "Buy premium hypoallergenic waterproof studs online at Kiara Jewels CBE. Hypoallergenic 316L Stainless Steel with 18K gold finish.",
      keywords: ["earrings under 499", "studs", "waterproof studs", "skin friendly earrings"]
    },
    isFeatured: true,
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
      "/products/tricolour hoop.png",
      "/products/tricolour hoop hover.png"
    ],
    description: "Impeccably twisted hoop contours offering a secure latch-back lock. Waterproof and sweatproof structure matching everyday urban lifestyles.",
    specifications: {
      Material: "316L Stainless Steel",
      Finish: "18K Gold PVD Coating",
      Subcategory: "Hoop",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Latch-back loops can be cleaned with a soft microfiber brush.",
    certifications: ["Kiara Luxury Certified", "Sovereign Stamp"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 25 }
    ],
    seo: {
      title: "Sleek Ribbon Twist Hoop Earrings | Kiara Jewels CBE",
      description: "Sleek water-proof twist hoop earrings. Discover high converting tarnish free modern women luxury at Kiara Jewels CBE.",
      keywords: ["gold hoop earrings", "waterproof hoops", "minimal earrings gifts under 999"]
    },
    isFeatured: true,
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
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Sourced high-grade Akoya surrogate shell pearls delivering deep iridescent luster. Framed with hypoallergenic non-fade golden drop-hooks.",
    specifications: {
      Material: "316L Stainless Steel & Shell Pearl",
      Finish: "18K Gold PVD Coating",
      Subcategory: "Pearl",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Avoid directly spraying perfumes over standard pearl droplets to retain long term gloss luster.",
    certifications: ["BIS Standard Hallmark"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Akoya Pearl", stock: 10 }
    ],
    seo: {
      title: "Korean Glass Shell Pearl Drops | Kiara Jewels CBE",
      description: "Buy high luster shell pearl drop earrings. Elegant minimal aesthetic earrings, skin-safe and fully tarnish-free.",
      keywords: ["pearl studs", "korean pearl earrings", "affordable luxury shell pearls"]
    },
    isFeatured: false,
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
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Delicate petals structured beautifully for a romantic Korean style accent. Built in premium skin-safe finish for continuous long term wear.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold PVD Coating",
      Subcategory: "Korean",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Store flat when not in use. Clean using our complementary micro-fibre luxury cloth.",
    certifications: ["Kiara Premium Grade"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 35 }
    ],
    seo: {
      title: "Dainty Blossom Korean Drop Earrings | Kiara Jewels CBE",
      description: "Korean aesthetic dainty floral earrings. Free secure mailing India-wide. 100% skin safe.",
      keywords: ["korean earrings under 499", "dainty drops", "gold flower earrings"]
    },
    isFeatured: true,
    createdAt: "2026-05-15T09:30:00Z"
  },
  {
    id: "prod-earrings-office",
    name: "Linear Geometry Office Wear Studs",
    slug: "linear-geometry-office-studs",
    category: "Earrings",
    price: 699,
    originalPrice: 1199,
    badge: "Bestseller",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1588444839799-eb6cd7798109?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Understated parallel bars structured perfectly for business suits and executive styling. Lightweight, non-slip comfort design keeping you elegant all day.",
    specifications: {
      Material: "316L Stainless Steel",
      Finish: "24K Premium PVD Coating",
      Subcategory: "Office Wear",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Safe to wear in showers and swimming. Keeps shining without green staining.",
    certifications: ["GIA Standard Report"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 18 }
    ],
    seo: {
      title: "Linear Geometry Office Wear Studs | Kiara Jewels CBE",
      description: "Perfect professional geometry studs for daily office wear. Highly resilient, hypoallergenic, zero oxidation.",
      keywords: ["office wear studs", "under 999 earrings", "stainless steel office jewelry"]
    },
    isFeatured: false,
    createdAt: "2026-05-16T14:00:00Z"
  },

  // ================= NECKLACES =================
  {
    id: "prod-necklaces-layered",
    name: "Classic Dual Layered Astrological Pendant Chain",
    slug: "dual-layered-astrological-chain",
    category: "Necklaces",
    price: 1290,
    originalPrice: 2490,
    badge: "Bestseller",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Double strand cascading layout pairing a minimal sparkling star choker with a master astrological medallion pendant. Perfect for layering over deep necklines.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold Premium PVD Coating",
      Subcategory: "Layered",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Avoid heavy entanglement. Pull separately and lock in independent notches.",
    certifications: ["GIA Certified Specimen", "Sovereign Gilded Hallmark"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 12 }
    ],
    seo: {
      title: "Classic Dual Layered Astrological Pendant Chain | Kiara Jewels CBE",
      description: "Dual layered luxury astrological medallion necklace for women. High-shine 18K Gold, 316L surgical steel backing.",
      keywords: ["layered necklace", "astroke medallion", "waterproof jewelry high converting"]
    },
    isFeatured: true,
    createdAt: "2026-05-18T16:00:00Z"
  },
  {
    id: "prod-necklaces-minimal",
    name: "Golden Heart Dainty Minimal Pendant",
    slug: "golden-heart-dainty-minimal",
    category: "Necklaces",
    price: 420,
    originalPrice: 890,
    badge: "New",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Ultra-slim delicate wire link chain sliding a sweet premium heart nugget. Perfect subtle touch for daily casual outings.",
    specifications: {
      Material: "316L Stainless Steel",
      Finish: "18K Gold PVD Coating",
      Subcategory: "Minimal",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Safe to wear 24/7. Simple rinse in pure water preserves the high gold mirror gloss.",
    certifications: ["Kiara Certified Seal"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 50 }
    ],
    seo: {
      title: "Golden Heart Dainty Minimal Pendant | Kiara Jewels CBE",
      description: "Minimal cute gold heart necklace under 499 rupees. Guaranteed tarnish resistant and nickel free.",
      keywords: ["necklace under 499", "dainty heart choker", "minimal gold pendant"]
    },
    isFeatured: false,
    createdAt: "2026-05-19T08:00:00Z"
  },
  {
    id: "prod-necklaces-pendant",
    name: "Immaculate Chevron Pendant Curb Chain",
    slug: "chevron-pendant-curb-chain",
    category: "Necklaces",
    price: 1699,
    originalPrice: 2999,
    badge: "Limited Edition",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Deep angular V-cut chevron slider resting elegantly on a micro curb link chain. Pure GIA standard sparkle crystals for luxury shimmer.",
    specifications: {
      Material: "316L Stainless Steel",
      Finish: "18K Gold PVD",
      Subcategory: "Pendant Chains",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Avoid scrubbing heavily against solid abrasive metals to keep the mirror glow perfect.",
    certifications: ["GIA Diamond Cut standard certification"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 8 }
    ],
    seo: {
      title: "Chevron Pendant Curb Chain | Kiara Jewels CBE",
      description: "Luxurious pure 18K gold chevron pendant chain. Perfect for weddings, social cocktails, and gifts.",
      keywords: ["chevron necklace", "gold curb chain", "premium pendant necklace"]
    },
    isFeatured: true,
    createdAt: "2026-05-20T12:00:00Z"
  },
  {
    id: "prod-necklaces-office",
    name: "Classic T-Bar Office Wear Necklace",
    slug: "classic-tbar-office-necklace",
    category: "Necklaces",
    price: 899,
    originalPrice: 1499,
    badge: "Bestseller",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Horizontal T-bar pendant sitting flat against the collarbone. Clean minimalist aesthetic suitable for workspace wear.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold PVD Premium",
      Subcategory: "Office",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Dry wipe after prolonged workout sweat. Safe to wear daily.",
    certifications: ["Bureau of Indian Standards Hallmark Stamped"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 22 }
    ],
    seo: {
      title: "Classic T-Bar Office Wear Necklace | Kiara Jewels CBE",
      description: "Corporate workspace horizontal Tbar golden collar chain under 999 rupees. Built by women for Indian modern executive look.",
      keywords: ["office wear necklace", "gifts under 999", "corporate look jewelry"]
    },
    isFeatured: false,
    createdAt: "2026-05-21T15:00:00Z"
  },

  // ================= RINGS =================
  {
    id: "prod-rings-adjustable",
    name: "Infinity Knot Adjustable Golden Ring",
    slug: "infinity-adjustable-ring",
    category: "Rings",
    price: 349,
    originalPrice: 699,
    badge: "New",
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Fully adjustable pull-to-fit band displaying a continuous infinity knot loop. Zero sizing anxiety, making it the perfect surprise gift.",
    specifications: {
      Material: "316L Stainless Steel",
      Finish: "18K Heavy Gold PVD",
      Subcategory: "Adjustable",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Gently squeeze sides to accommodate multiple fingers. Avoid over-bending.",
    certifications: ["Kiara Certified Seal"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 40 }
    ],
    seo: {
      title: "Infinity Knot Adjustable Golden Ring | Kiara Jewels CBE",
      description: "Buy comfortable adjustable gold infinity band under 499 INR. Sweatproof, non-rust premium quality jewelry.",
      keywords: ["ring under 499", "adjustable ring", "infinity ring gold"]
    },
    isFeatured: false,
    createdAt: "2026-05-22T08:00:00Z"
  },
  {
    id: "prod-rings-statement",
    name: "Sovereign Dome Statement Signet Ring",
    slug: "sovereign-dome-signet-ring",
    category: "Rings",
    price: 1899,
    originalPrice: 3499,
    badge: "Bestseller",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Bold Chunky dome contours with heavy metal weight. Perfect power-ring statement piece that catches attention under social cocktail lights.",
    specifications: {
      Material: "316L Solid Surgical Steel",
      Finish: "18K Gold Mirror PVD",
      Subcategory: "Statement",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Avoid heavy impact against glass or quartz surfaces.",
    certifications: ["Kiara Luxury Gold Standard", "GIA Graded Standard"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", size: "12", stock: 12 },
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", size: "14", stock: 10 }
    ],
    seo: {
      title: "Sovereign Dome Statement Signet Ring | Kiara Jewels CBE",
      description: "Shop chunky dome gold signal ring online. Unbelievable gold mirror PVD standard that never fades in water.",
      keywords: ["chunky statement ring", "dome gold ring", "luxury signet rings"]
    },
    isFeatured: true,
    createdAt: "2026-05-23T10:00:00Z"
  },
  {
    id: "prod-rings-daily",
    name: "Minimalist Eternity Daily Wear Band",
    slug: "eternity-daily-wear-band",
    category: "Rings",
    price: 899,
    originalPrice: 1599,
    badge: "New",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Clean classic band lined with micro-inlaid white sapphire stones. Seamless non-abrasive edges designed specifically for continuous comfort.",
    specifications: {
      Material: "316L Stainless Steel & White Sapphire",
      Finish: "18K Triple-baked PVD Coating",
      Subcategory: "Daily Wear",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Perfect for everyday cooking, washing, and garden routines. Never turns your skin green.",
    certifications: ["BIS Hallmark 916 Stamped Certification"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Sapphire", size: "12", stock: 30 },
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Sapphire", size: "14", stock: 20 }
    ],
    seo: {
      title: "Minimalist Eternity Daily Wear Band | Kiara Jewels CBE",
      description: "Seamless daily wear custom comfort gold eternity band under 999 INR.",
      keywords: ["daily wear rings", "micro inlay eternity ring", "waterproof gold wedding band"]
    },
    isFeatured: false,
    createdAt: "2026-05-24T14:30:00Z"
  },

  // ================= BRACELETS =================
  {
    id: "prod-bracelets-chain",
    name: "Dainty Paperclip Link Chain Bracelet",
    slug: "paperclip-link-chain-bracelet",
    category: "Bracelets",
    price: 799,
    originalPrice: 1399,
    badge: "Bestseller",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
    ],
    description: "The classical rectangle link paperclip design. Fully customizable lobster claws clasp, giving your wrist a loose effortless drape.",
    specifications: {
      Material: "316L Surgical Stainless Steel",
      Finish: "18K Gold PVD Gold Finish",
      Subcategory: "Chain",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Regular light wash in soapy water cleans dust particle accumulation completely.",
    certifications: ["Kiara Authenticity Seal"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 25 }
    ],
    seo: {
      title: "Dainty Paperclip Link Chain Bracelet | Kiara Jewels CBE",
      description: "Premium paperclip bracelet under 999 INR. Sweatproof and tarnish-free with high converting finish.",
      keywords: ["paperclip link chain", "gold chain bracelet", "girls bracelet under 999"]
    },
    isFeatured: true,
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
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Centered with a compass-etched golden medallion charm alongside brilliant star drops. A gorgeous celestial alignment piece.",
    specifications: {
      Material: "316L Stainless Steel",
      Finish: "18K Gold Premium PVD",
      Subcategory: "Charm",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Avoid snagging medallion extensions when putting on thick knitted winters.",
    certifications: ["GIA Swarovski grade crystal lookup"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Diamond", stock: 15 }
    ],
    seo: {
      title: "North Star Celestial Lucky Charm Bracelet | Kiara Jewels CBE",
      description: "Astronomy-themed celestial lucky golden star charm bracelet. Exquisite design, anti-tarnish and 100% rustproof.",
      keywords: ["charm bracelet", "star compass medallion", "unisex charm chain gold"]
    },
    isFeatured: true,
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
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Highly polished golden cuff with comfortable open ends. Sleek, minimalist design sits beautifully alongside watches or matching links.",
    specifications: {
      Material: "316L Stainless Steel",
      Finish: "18K Gold Deep PVD",
      Subcategory: "Minimal",
      Waterproof: "Yes",
      "Anti-Tarnish": "Yes",
      "Skin Safe": "Yes, Hypoallergenic",
      Warranty: "6 Months"
    },
    careInstructions: "Expand open loops slightly to fit wrist thickness. Avoid forceful tugging.",
    certifications: ["Kiara Premium Stamp of trust"],
    variants: [
      { metal: "Gold", metalColor: "Yellow Gold", purity: "18K", stoneType: "Solitaire", stock: 35 }
    ],
    seo: {
      title: "Classic Smooth Slideways Wrist Cuff | Kiara Jewels CBE",
      description: "Minimalist stackable solid gold look wrist cuff under 499 INR. Skin safe and guaranteed waterproof.",
      keywords: ["wrist cuff gold", "bracelet under 499", "minimal stack stack jewelry"]
    },
    isFeatured: false,
    createdAt: "2026-05-26T08:00:00Z"
  }
];

// Preset Reviews for Kiara Jewels CBE
export const initialReviews: Review[] = [
  {
    id: "rev-1",
    productId: "prod-earrings-stud",
    productName: "Premium Cubic Zirconia Daily Studs",
    userName: "Meera Deshmukh",
    userCity: "Mumbai",
    rating: 5,
    comment: "Simply stunning! I've been showering with these daily studs for 3 weeks and there is absolutely zero fade or discoloration. Incredible pricing for 316L steel. Will definitely buy more!",
    isVerified: true,
    isAdminApproved: true,
    createdAt: "2026-05-18T10:30:00Z"
  },
  {
    id: "rev-2",
    productId: "prod-earrings-hoop",
    productName: "Sleek Ribbon Twist Hoop Earrings",
    userName: "Ananya Iyer",
    userCity: "Chennai",
    rating: 5,
    comment: "Most reliable hoops I have ever purchased. Completely hypoallergenic. Usually my ears itch with cheap metal Alloys, but Kiara's surgical steel is exceptionally pure. Worth every rupee!",
    isVerified: true,
    isAdminApproved: true,
    createdAt: "2026-05-21T11:45:00Z"
  },
  {
    id: "rev-3",
    productId: "prod-necklaces-layered",
    productName: "Classic Dual Layered Astrological Pendant Chain",
    userName: "Dr. Vikram Singhania",
    userCity: "New Delhi",
    rating: 5,
    comment: "The astrological medallion detail is exceptionally fine and crisp. High quality 18K gold PVD shine that doesn't scream artificial chrome. My wife absolutely fell in love with this masterpiece.",
    isVerified: true,
    isAdminApproved: true,
    createdAt: "2026-05-19T15:20:00Z"
  },
  {
    id: "rev-4",
    productId: "prod-bracelets-chain",
    productName: "Dainty Paperclip Link Chain Bracelet",
    userName: "Sanjana Rao",
    userCity: "Coimbatore",
    rating: 4,
    comment: "Excellent sleek addition to my daily wrist stack. Lightweight and sparkles elegantly under simple room lighting. Dispatch from Kiara Jewels CBE Coimbatore took just 24 hours. Highly satisfied!",
    isVerified: true,
    isAdminApproved: true,
    createdAt: "2026-05-23T10:00:00Z"
  }
];

/**
 * Rewrite initialProducts images to public folder paths based on current `images.length`.
 * Convention (per user request):
 * - first image:  /images/<product.id>.jpg
 * - second image: /images/<product.id>-2.jpg
 * - third image:  /images/<product.id>-3.jpg
 */
const rewriteProductImagesToPublicPaths = (products: Product[]): Product[] => {
  return products.map((p) => {
    // Proactively preserve Unsplash mock visualizers and specific local /products/ files to avoid blank/broken preview cards
    const hasValidUrls = Array.isArray(p.images) && p.images.length > 0 && p.images.some(img => img.startsWith("http") || img.startsWith("/products/"));
    if (hasValidUrls) {
      return p;
    }

    const count = Array.isArray(p.images) ? p.images.length : 0;
    const images = Array.from({ length: count }, (_, i) => {
      // i=0 => - index 1 ; i=1 => -2 ...
      return publicImageUrl(p.id, i + 1);
    });

    return {
      ...p,
      images
    };
  });
};

// In-Memory Database store for Kiara Jewels CBE
class DatabaseInMemory {
  users: User[] = [];
  products: Product[] = rewriteProductImagesToPublicPaths(
    initialProducts.filter((product, index, self) => 
      self.findIndex(p => p.id === product.id) === index
    )
  );
  categories: Category[] = [...initialCategories];
  reviews: Review[] = [...initialReviews];
  coupons: Coupon[] = [
    {
      id: "coupon-1",
      code: "WELCOME10",
      discountType: "percentage",
      discountValue: 10,
      minOrderValue: 500,
      maxDiscount: 5000,
      expiryDate: "2028-12-31T23:59:59Z",
      usageLimit: 5000,
      usedCount: 20
    },
    {
      id: "coupon-2",
      code: "KIARA10",
      discountType: "percentage",
      discountValue: 10,
      minOrderValue: 499,
      maxDiscount: 5000,
      expiryDate: "2028-12-31T23:59:59Z",
      usageLimit: 5000,
      usedCount: 5
    }
  ];
  orders: Order[] = [];
  tickets: SupportTicket[] = [];
  otps: Map<string, { code: string; expiresAt: number }> = new Map();

  constructor() {
    // Inject a default dummy active order for tracking visualization
    this.orders.push({
      id: "ord-test",
      orderId: "KRA-38495",
      userId: "user-mock",
      items: [
        {
          productId: "prod-earrings-hoop",
          productName: "Sleek Ribbon Twist Hoop Earrings",
          productImage: publicImageUrl("prod-earrings-hoop"),
          metal: "316L Stainless Steel (18K PVD)",
          size: "Standard",
          price: 899,
          qty: 1
        }
      ],
      totalAmount: 899,
      discountAmount: 90,
      couponCode: "KIARA10",
      razorpayOrderId: "order_mock_test123",
      razorpayPaymentId: "pay_mock_test123",
      status: "Being Crafted",
      trackingNumber: "AWB902347209",
      courier: "Blue Dart Secure Gold Logistic",
      deliveryAddress: {
         fullName: "Sandeep Rao",
         phone: "+91 98765 43210",
         street: "702, Ritz Presidential Block, Brigade Rd",
         city: "Bengaluru",
         state: "Karnataka",
         zipCode: "560001",
         country: "India",
         isDefault: true
      },
      statusHistory: [
        { status: "Order Placed", timestamp: "2026-05-25T11:00:00Z", note: "Order placed securely by member." },
        { status: "Payment Confirmed", timestamp: "2026-05-25T11:02:15Z", note: "Razorpay transaction pay_mock_test123 verified successfully." },
        { status: "Being Crafted", timestamp: "2026-05-26T09:30:00Z", note: "Anodizing and polish treatment started at Kiara atelier." }
      ],
      estimatedDelivery: "2026-06-02T18:00:00Z",
      createdAt: "2026-05-25T11:00:00Z"
    });

    // Create default support tickets
    this.tickets.push({
      id: "tkt-test",
      ticketId: "TKT-99032",
      customerEmail: "customercare@kiarajowels.com",
      customerPhone: "+91 99999 88888",
      subject: "Inquiry on Sizing and Customization options",
      status: "In Progress",
      category: "Ring Sizing",
      conversation: [
        { sender: "user", message: "Hi, I am interested in your Dome ring. Can you confirm if your sizes match standard Indian Metric rings?", timestamp: "2026-05-26T10:00:00Z" },
        { sender: "ai", message: "Hello! Absolutely. All our rings conform cleanly to standard Indian Metric Sizing charts (ranging from Size 10 to Size 18 ring gauges). You can consult our handy sizing instructions guide inside our floating chatbot or request our master metalsmiths to assist with customized sizes. Would you like us to walk you through?", timestamp: "2026-05-26T10:01:10Z" }
      ],
      createdAt: "2026-05-26T10:00:00Z"
    });
  }

  // OTP Management helpers
  setOTP(mobile: string, code: string) {
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 min expiry
    this.otps.set(mobile.trim(), { code, expiresAt });
  }

  getOTP(mobile: string): string | null {
    const record = this.otps.get(mobile.trim());
    if (!record) return null;
    if (Date.now() > record.expiresAt) {
      this.otps.delete(mobile.trim());
      return null;
    }
    return record.code;
  }

  clearOTP(mobile: string) {
    this.otps.delete(mobile.trim());
  }
}

export const dbStore = new DatabaseInMemory();
