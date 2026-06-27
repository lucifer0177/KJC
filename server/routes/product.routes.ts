import { Router, Request, Response } from "express";
import { dbStore } from "../services/dbStore.js";
import { supabase, supabaseAdmin } from "../config/supabase.js";
import { getIsConnected } from "../config/db.js";
import { authMiddleware, AuthenticatedRequest } from "../middleware/auth.middleware.js";

const router = Router();

// Helper: Sanitize strings used in PostgREST .or() queries to prevent SQL parser or compilation errors
function sanitizePostgrestFilter(val: string): string {
  if (!val) return "";
  return val.replace(/[(),:".]/g, " ").trim();
}

// Helper: Parse JSON fields that may arrive as a string or already-parsed object
function parseJsonField(field: any, defaultValue: any): any {
  if (!field) return defaultValue;
  if (typeof field === "string") {
    try { return JSON.parse(field); } catch { return defaultValue; }
  }
  return field;
}

// Helper: Resolve a Supabase Storage image path to a full public URL.
// Images stored in the `products` bucket as relative paths like "earrings/prod-1.jpg"
// must become "https://<project>.supabase.co/storage/v1/object/public/products/earrings/prod-1.jpg".
// If the value is already a full URL (http/https) it is returned unchanged.
function resolveImageUrl(imagePath: string): string {
  if (!imagePath) return "";
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  const baseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
  if (!baseUrl) return imagePath;
  // Remove leading slash if present
  const cleanPath = imagePath.replace(/^\//, "");
  return `${baseUrl}/storage/v1/object/public/products/${cleanPath}`;
}

// Helper: Map Supabase database product object with snake_case keys to camelCase keys for the frontend
function mapSupabaseProduct(p: any): any {
  if (!p) return null;

  const rawImages = parseJsonField(p.images, []);
  const images: string[] = Array.isArray(rawImages)
    ? rawImages.map(resolveImageUrl).filter(Boolean)
    : [];

  return {
    id: p.id || "",
    name: p.name || "",
    slug: p.slug || "",
    description: p.description || "",
    price: Number(p.price) || 0,
    originalPrice: p.original_price ? Number(p.original_price) : undefined,
    badge: p.badge || undefined,
    rating: Number(p.rating) || 0,
    images,
    category: p.category || "",
    subcategory: p.subcategory || "",
    specifications: parseJsonField(p.specifications, {}),
    careInstructions: p.care_instructions || "",
    certifications: parseJsonField(p.certifications, []),
    variants: parseJsonField(p.variants, []),
    seo: parseJsonField(p.seo, {}),
    isFeatured: !!p.is_featured,
    createdAt: p.created_at || new Date().toISOString(),
    updatedAt: p.updated_at || new Date().toISOString()
  };
}

// GET all products with filtering, searching, sort and paging
router.get("/", async (req: Request, res: Response) => {
  const { category, metal, stone, maxPrice, sort, query, page } = req.query;

  const isSupabase = getIsConnected();
  let products = isSupabase ? [] : dbStore.products;

  if (isSupabase) {
    try {
      let supabaseQuery = supabase.from("products").select("*");

      if (category) {
        supabaseQuery = supabaseQuery.eq("category", category as string);
      }
      if (maxPrice) {
        supabaseQuery = supabaseQuery.lte("price", Number(maxPrice));
      }
      if (query) {
        const cleanQuery = sanitizePostgrestFilter(query as string);
        if (cleanQuery) {
          supabaseQuery = supabaseQuery.or(`name.ilike.%${cleanQuery}%,description.ilike.%${cleanQuery}%`);
        }
      }

      // Apply sorting
      if (sort === "price-low") {
        supabaseQuery = supabaseQuery.order("price", { ascending: true });
      } else if (sort === "price-high") {
        supabaseQuery = supabaseQuery.order("price", { ascending: false });
      } else if (sort === "rating") {
        supabaseQuery = supabaseQuery.order("rating", { ascending: false });
      } else {
        supabaseQuery = supabaseQuery.order("created_at", { ascending: false });
      }

      // Pagination
      const limit = 20;
      const pageNum = Number(page) || 1;
      const start = (pageNum - 1) * limit;
      supabaseQuery = supabaseQuery.range(start, start + limit - 1);

      const { data, error } = await supabaseQuery;

      if (error) throw error;

      // Get total count (with same filters applied)
      let countQuery = supabase.from("products").select("*", { count: "exact", head: true });
      if (category) countQuery = countQuery.eq("category", category as string);
      if (maxPrice) countQuery = countQuery.lte("price", Number(maxPrice));
      if (query) {
        const cleanQueryForCount = sanitizePostgrestFilter(query as string);
        if (cleanQueryForCount) {
          countQuery = countQuery.or(`name.ilike.%${cleanQueryForCount}%,description.ilike.%${cleanQueryForCount}%`);
        }
      }
      const { count } = await countQuery;

      products = (data || []).map(mapSupabaseProduct);

      console.log("DATA SOURCE: SUPABASE");
      console.log("PRODUCT COUNT:", products.length);

      return res.json({
        success: true,
        totalCount: count || products.length,
        totalPages: Math.ceil((count || products.length) / limit),
        currentPage: pageNum,
        products
      });
    } catch (err: any) {
      console.error("Supabase products retrieve error, using dbStore fallback:", err.message);
      products = dbStore.products;
    }
  }

  // Handle in-memory filter fallback
  if (!isSupabase) {
    if (category) {
      products = products.filter(p => p.category.toLowerCase() === category.toString().toLowerCase());
    }
    if (metal) {
      products = products.filter(p => p.variants.some(v => v.metal.toLowerCase() === metal.toString().toLowerCase()));
    }
    if (stone) {
      products = products.filter(p => p.variants.some(v => v.stoneType.toLowerCase() === stone.toString().toLowerCase()));
    }
    if (maxPrice) {
      products = products.filter(p => p.price <= Number(maxPrice));
    }
    if (query) {
      const q = query.toString().toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    if (sort === "price-low") {
      products = [...products].sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      products = [...products].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      products = [...products].sort((a, b) => b.rating - a.rating);
    } else {
      products = [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }

  const limit = 20;
  const pageNum = Number(page) || 1;
  const startIndex = (pageNum - 1) * limit;
  const pagedProducts = products.slice(startIndex, startIndex + limit);

  console.log("DATA SOURCE: LOCAL FALLBACK");
  console.log("PRODUCT COUNT:", products.length);

  return res.json({
    success: true,
    totalCount: products.length,
    totalPages: Math.ceil(products.length / limit),
    currentPage: pageNum,
    products: pagedProducts
  });
});

// GET categories
router.get("/categories", async (req: Request, res: Response) => {
  const isSupabase = getIsConnected();
  if (isSupabase) {
    try {
      const { data, error } = await supabase.from("categories").select("*");
      if (error) throw error;
      return res.json({ success: true, categories: data });
    } catch {
      // Fallback
    }
  }
  return res.json({ success: true, categories: dbStore.categories });
});

// GET featured products
router.get("/featured", (req: Request, res: Response) => {
  const isSupabase = getIsConnected();

  if (isSupabase) {
    supabase.from("products").select("*").eq("is_featured", true)
      .then(({ data, error }) => {
        if (error) {
          const featured = dbStore.products.filter(p => p.isFeatured);
          return res.json({ success: true, products: featured });
        }
        const mapped = (data || []).map(mapSupabaseProduct);
        return res.json({ success: true, products: mapped });
      });
  } else {
    const featured = dbStore.products.filter(p => p.isFeatured);
    return res.json({ success: true, products: featured });
  }
});

// GET single product by ID or Slug
router.get("/:id", async (req: Request, res: Response) => {
  const identifier = req.params.id;
  const isSupabase = getIsConnected();

  const cleanIdentifier = sanitizePostgrestFilter(identifier);

  if (isSupabase) {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .or(`id.eq.${cleanIdentifier},slug.eq.${cleanIdentifier}`)
        .maybeSingle();

      if (data) return res.json({ success: true, product: mapSupabaseProduct(data) });
    } catch {
      // Fallback
    }
  }

  const localProduct = dbStore.products.find(p => p.id === identifier || p.slug === identifier || p.id === cleanIdentifier || p.slug === cleanIdentifier);
  if (!localProduct) {
    return res.status(404).json({ error: "Jewellery specimen not verified or cataloged in our atelier." });
  }

  return res.json({ success: true, product: localProduct });
});

// GET reviews of a product
router.get("/:productId/reviews", async (req: Request, res: Response) => {
  const { productId } = req.params;
  const isSupabase = getIsConnected();

  if (isSupabase) {
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("product_id", productId)
        .eq("is_admin_approved", true)
        .order("created_at", { ascending: false });

      if (data) return res.json({ success: true, reviews: data });
    } catch {
      // Fallback
    }
  }

  const localReviews = dbStore.reviews.filter(r => r.productId === productId && r.isAdminApproved);
  return res.json({ success: true, reviews: localReviews });
});

// POST submit product review
router.post("/:productId/reviews", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const { productId } = req.params;
  const { rating, comment, userName, userCity, productName } = req.body;

  if (!rating || !comment) {
    return res.status(400).json({ error: "Patron review score and comments are requested." });
  }

  const isSupabase = getIsConnected();
  const userNameVal = userName || req.user?.email.split("@")[0] || "Valued Patron";

  const newReview = {
    id: `rev-${Date.now()}`,
    product_id: productId,
    user_id: req.user?.id || null,
    user_name: userNameVal,
    user_city: userCity || "India",
    rating: Number(rating),
    comment,
    product_name: productName || "Fine Jewellery Item",
    is_verified: true,
    is_admin_approved: true,
    created_at: new Date().toISOString()
  };

  if (isSupabase) {
    const payload = { ...newReview };
    const maxRetries = 5;
    let attempt = 0;
    while (attempt < maxRetries) {
      try {
        const { error } = await supabaseAdmin.from("reviews").insert(payload);
        if (!error) break;

        const match = error.message.match(/Could not find the '([^']+)' column/i);
        if (match && match[1]) {
          const missingColumn = match[1];
          if (missingColumn in payload) {
            delete (payload as any)[missingColumn];
            attempt++;
            continue;
          }
        }

        throw error;
      } catch (err: any) {
        console.error(`Supabase review create attempt ${attempt + 1} failed, adapting schema... Error:`, err.message || err);
        break;
      }
    }
  }

  // Always save in-memory for demo session
  dbStore.reviews.push({
    ...newReview,
    productId: newReview.product_id,
    userName: newReview.user_name,
    userCity: newReview.user_city,
    isVerified: newReview.is_verified,
    isAdminApproved: newReview.is_admin_approved,
    createdAt: newReview.created_at
  } as any);

  return res.json({
    success: true,
    message: "Thank you for your valuable response. Your testimonial has been preserved.",
    review: newReview
  });
});

export default router;