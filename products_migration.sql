-- SQL Migrations for Products Table
-- Total unique products: 38
TRUNCATE TABLE public.products CASCADE; -- Clear existing products if needed

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-1', 'Classic Solitaire Diamond Pendant', 'classic-solitaire-diamond-pendant', 'An elegant solitaire cubic zirconia pendant suspended on a highly polished ultra-durable thin chain. Crafted in 18K Gold PVD coating that is entirely waterproof and tarnish-free.', 999, 1999, 'Bestseller', 4.9, 
  '["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1599643478494-0a2c4e96ce5c?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD Coating","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic"}', 'Wash with warm water and soap. Wipe with a dry microfiber cloth.', 
  '["Kiara Luxury Certified","BIS Sovereign Hallmark Stamped"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":20}]', '{"title":"Solitaire Pendant | Kiara Jewels","description":"Waterproof Solitaire Pendant","keywords":["pendant"]}', false, 20, 'active', '2026-05-15T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-2', 'Heart Lock Golden Pendant', 'heart-lock-golden-pendant', 'A delicate heart lock motif crafted exquisitely under a dry-vacuum environment to bind real 18K yellow gold molecules molecularly.', 899, 1699, 'New', 4.8, 
  '["https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD Coating","Waterproof":"Yes","Anti-Tarnish":"Yes"}', 'Keep clean by drying after intensive water contact.', 
  '["Kiara Standard"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":15}]', '{"title":"Heart Pendant | Kiara Jewels","description":"Waterproof Heart Pendant","keywords":["pendant"]}', false, 15, 'active', '2026-05-16T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-3', 'Celestine Starry Compass Medallion', 'celestine-starry-compass-medallion', 'Centered with a detailed compass star engraving, set in medical-grade hypoallergenic stainless steel. Suitable for delicate skin types.', 1199, 2199, 'Limited Edition', 4.9, 
  '["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1599643478494-0a2c4e96ce5c?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Clean with mild soap periodically.', 
  '["Sovereign Hallmark State Certificate"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":12}]', '{"title":"Star Compass Medallion","description":"Premium Gold Star Compass","keywords":["compass"]}', false, 12, 'active', '2026-05-17T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-4', 'Royal Crescent Moon Pendant', 'royal-crescent-moon-pendant', 'A gorgeous curving lunar crescent silhouette inlaid with micro-stones for a high-intensity glitter.', 949, 1799, NULL, 4.7, 
  '["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Wipe with a soft cloth after intensive sweated workouts.', 
  '["Kiara Luxury Certified"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":18}]', '{"title":"Crescent Moon Pendant","description":"Gold Crescent Moon","keywords":["moon"]}', false, 18, 'active', '2026-05-18T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-5', 'Minimalist Emerald Hexagon Pendant', 'minimalist-emerald-hexagon-pendant', 'Features an emerald-colored simulated crystal centerpiece set inside a minimalist hexagonal framework.', 1099, 1999, 'New', 4.8, 
  '["https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Ensure no strong chemicals are sprayed directly on the center crystal.', 
  '["BIS Standard Certified"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Emerald","stock":20}]', '{"title":"Emerald Hexagon Pendant","description":"Emerald Pendant Gold","keywords":["emerald"]}', false, 20, 'active', '2026-05-19T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-6', 'Infinite Love Twin Loops Pendant', 'infinite-love-twin-loops', 'Two interlocking circle loops symbolizing eternity. Completely hypoallergenic, water-proof, sweat-proof.', 799, 1499, NULL, 4.6, 
  '["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Simple water rinsing is sufficient.', 
  '["Kiara Certified"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":30}]', '{"title":"Interlocking Circles Pendant","description":"Infinity Pendant Gold","keywords":["circles"]}', false, 30, 'active', '2026-05-20T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-7', 'Lotus Blossom Sacred Pendant', 'lotus-blossom-sacred-pendant', 'The pristine sacred Lotus bloom, etched into a solid gold-plated disc. Hypoallergenic nickel-free safety.', 999, 1899, 'New', 4.8, 
  '["https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Gently wipe with dry cloth.', 
  '["BIS Sovereign Stamped"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":15}]', '{"title":"Lotus Gold Pendant","description":"Sacred Lotus Pendant","keywords":["lotus"]}', false, 15, 'active', '2026-05-21T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-8', 'Trinity Freshwater Pearl Pendant', 'trinity-freshwater-pearl-pendant', 'Three gorgeous surrogate Akoya shell pearls aligned vertically on a sleek 18K yellow gold bail.', 1249, 2399, 'Limited Edition', 4.9, 
  '["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Stainless Steel & Shell Pearl","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Dab pearls with a damp cloth; avoid heavy chemical direct sprays.', 
  '["Kiara Premium Hallmark"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Akoya Pearl","stock":10}]', '{"title":"Trinity Pearl Pendant","description":"Freshwater Pearl Gold Pendant","keywords":["pearl"]}', false, 10, 'active', '2026-05-22T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-9', 'Vintage Filigree Oval Medallion', 'vintage-filigree-oval-medallion', 'Classic South-Indian antique inspired delicate filigree border surrounding a sleek gold finish plate.', 1150, 2099, NULL, 4.7, 
  '["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Simple washing with soap, followed by air dry.', 
  '["BIS Standard Stamp"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":14}]', '{"title":"Vintage Gold Pendant","description":"Vintage Filigree Medallion","keywords":["vintage"]}', false, 14, 'active', '2026-05-23T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-pendant-10', 'Sovereign Initial Tag Pendant', 'sovereign-initial-tag-pendant', 'A customized luxury dog-tag initial customized piece. Minimalist daily signature wear.', 799, 1499, 'Bestseller', 4.8, 
  '["https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"]', 'Pendants', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Wipe with simple cotton cloth.', 
  '["Kiara Premium Stamped Cert"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":40}]', '{"title":"Initial Tag Gold Pendant","description":"Sovereign Initial Gold","keywords":["initial"]}', false, 40, 'active', '2026-05-24T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-stud', 'Premium Cubic Zirconia Daily Studs', 'cz-daily-studs', 'Minimal daily studs made from 316L Stainless Steel and layered in 18K Gold PVD coating. Designed for sensitive ears, keeping their premium shine in regular use.', 399, 799, 'New', 4.8, 
  '["/images/tricolour hoop.jpg","/images/tricolour hoop hover-2.jpg"]', 'Earrings', 'Stud', '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD Coating","Subcategory":"Stud","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Wipe with a baby soft cloth periodically. While fully waterproof, keeping it clean preserves the high gloss shimmer.', 
  '["GIA Graded Standard","BIS Sovereign Hallmark Stamped"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":15}]', '{"title":"Premium Cubic Zirconia Daily Studs | Kiara Jewels CBE","description":"Buy premium hypoallergenic waterproof studs online at Kiara Jewels CBE. Hypoallergenic 316L Stainless Steel with 18K gold finish.","keywords":["earrings under 499","studs","waterproof studs","skin friendly earrings"]}', true, 15, 'active', '2026-05-10T12:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-hoop', 'Sleek Ribbon Twist Hoop Earrings', 'ribbon-twist-hoops', 'Impeccably twisted hoop contours offering a secure latch-back lock. Waterproof and sweatproof structure matching everyday urban lifestyles.', 899, 1599, 'Bestseller', 4.9, 
  '["/products/tricolour hoop.png","/products/tricolour hoop hover.png"]', 'Earrings', 'Hoop', '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD Coating","Subcategory":"Hoop","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Latch-back loops can be cleaned with a soft microfiber brush.', 
  '["Kiara Luxury Certified","Sovereign Stamp"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":25}]', '{"title":"Sleek Ribbon Twist Hoop Earrings | Kiara Jewels CBE","description":"Sleek water-proof twist hoop earrings. Discover high converting tarnish free modern women luxury at Kiara Jewels CBE.","keywords":["gold hoop earrings","waterproof hoops","minimal earrings gifts under 999"]}', true, 25, 'active', '2026-05-12T10:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-pearl', 'Korean Glass Shell Pearl Drops', 'korean-shell-pearl-drops', 'Sourced high-grade Akoya surrogate shell pearls delivering deep iridescent luster. Framed with hypoallergenic non-fade golden drop-hooks.', 799, 1299, 'New', 4.7, 
  '["https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop"]', 'Earrings', 'Pearl', '{"Material":"316L Stainless Steel & Shell Pearl","Finish":"18K Gold PVD Coating","Subcategory":"Pearl","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Avoid directly spraying perfumes over standard pearl droplets to retain long term gloss luster.', 
  '["BIS Standard Hallmark"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Akoya Pearl","stock":10}]', '{"title":"Korean Glass Shell Pearl Drops | Kiara Jewels CBE","description":"Buy high luster shell pearl drop earrings. Elegant minimal aesthetic earrings, skin-safe and fully tarnish-free.","keywords":["pearl studs","korean pearl earrings","affordable luxury shell pearls"]}', false, 10, 'active', '2026-05-14T11:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-korean', 'Dainty Blossom Korean Drop Earrings', 'dainty-blossom-korean-drops', 'Delicate petals structured beautifully for a romantic Korean style accent. Built in premium skin-safe finish for continuous long term wear.', 449, 899, 'New', 4.6, 
  '["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"]', 'Earrings', 'Korean', '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD Coating","Subcategory":"Korean","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Store flat when not in use. Clean using our complementary micro-fibre luxury cloth.', 
  '["Kiara Premium Grade"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":35}]', '{"title":"Dainty Blossom Korean Drop Earrings | Kiara Jewels CBE","description":"Korean aesthetic dainty floral earrings. Free secure mailing India-wide. 100% skin safe.","keywords":["korean earrings under 499","dainty drops","gold flower earrings"]}', true, 35, 'active', '2026-05-15T09:30:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-5', 'Classic Polished Daily Hoops', 'classic-polished-daily-hoops', 'Perfect round minimalist hoops for everyday office wear. Never fade, rust-proof, scratch-resistant.', 499, 999, NULL, 4.7, 
  '["https://images.unsplash.com/photo-1588444839799-eb6cd7798109?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Earrings', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Soap water wash works perfectly.', 
  '["Kiara Premium Stamp"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":50}]', '{"title":"Daily Gold Hoops","description":"Classic Gold Hoops","keywords":["hoops"]}', false, 50, 'active', '2026-05-18T09:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-6', 'Shimmering Starburst Stud Earrings', 'shimmering-starburst-studs', 'Faceted celestial stars designed to catch light beautifully. Ideal as second piercing or main stars.', 549, 1099, 'New', 4.8, 
  '["https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Earrings', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Wipe with dry cloth.', 
  '["BIS Sovereign Stamped"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":18}]', '{"title":"Starburst Gold Studs","description":"Starburst celestial studs","keywords":["starburst"]}', false, 18, 'active', '2026-05-19T09:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-7', 'Emerald Cut Regal Solitaire Studs', 'emerald-cut-regal-solitaire', 'Classic emerald shape cubic zirconia solitaire bezel-set in thick hypoallergenic golden borders.', 699, 1299, 'Limited Edition', 4.9, 
  '["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Earrings', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Do not expose to heavy acid cleaning agents.', 
  '["Kiara Gold Stamp of Trust"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":12}]', '{"title":"Emerald Cut Studs","description":"Emerald bezel gold studs","keywords":["emerald"]}', false, 12, 'active', '2026-05-20T09:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-8', 'Petite Heart Huggie Earrings', 'petite-heart-huggies', 'Tiny comfortable gold huggies with a dangling solid gold-plated heart. Safe to sleep and work out in.', 599, 1199, NULL, 4.7, 
  '["https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Earrings', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Waterproof":"Yes"}', 'Simple washing with soap water.', 
  '["Kiara Standard Certified"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":30}]', '{"title":"Heart Gold Huggies","description":"Petite Heart Huggies","keywords":["heart"]}', false, 30, 'active', '2026-05-21T09:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-bracelets-chain', 'Dainty Paperclip Link Chain Bracelet', 'paperclip-link-chain-bracelet', 'The classical rectangle link paperclip design. Fully customizable lobster claws clasp, giving your wrist a loose effortless drape.', 799, 1399, 'Bestseller', 4.8, 
  '["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"]', 'Bracelets', 'Chain', '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD Gold Finish","Subcategory":"Chain","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Regular light wash in soapy water cleans dust particle accumulation completely.', 
  '["Kiara Authenticity Seal"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":25}]', '{"title":"Dainty Paperclip Link Chain Bracelet | Kiara Jewels CBE","description":"Premium paperclip bracelet under 999 INR. Sweatproof and tarnish-free with high converting finish.","keywords":["paperclip link chain","gold chain bracelet","girls bracelet under 999"]}', true, 25, 'active', '2026-05-25T09:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-bracelets-charm', 'North Star Celestial Lucky Charm Bracelet', 'northstar-celestial-charm-bracelet', 'Centered with a compass-etched golden medallion charm alongside brilliant star drops. A gorgeous celestial alignment piece.', 1290, 2290, 'Limited Edition', 4.9, 
  '["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Bracelets', 'Charm', '{"Material":"316L Stainless Steel","Finish":"18K Gold Premium PVD","Subcategory":"Charm","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Avoid snagging medallion extensions when putting on thick knitted winters.', 
  '["GIA Swarovski grade crystal lookup"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":15}]', '{"title":"North Star Celestial Lucky Charm Bracelet | Kiara Jewels CBE","description":"Astronomy-themed celestial lucky golden star charm bracelet. Exquisite design, anti-tarnish and 100% rustproof.","keywords":["charm bracelet","star compass medallion","unisex charm chain gold"]}', true, 15, 'active', '2026-05-25T15:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-bracelets-minimal', 'Classic Smooth Slideways Wrist Cuff', 'smooth-slideways-wrist-cuff', 'Highly polished golden cuff with comfortable open ends. Sleek, minimalist design sits beautifully alongside watches or matching links.', 449, 899, 'New', 4.7, 
  '["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"]', 'Bracelets', 'Minimal', '{"Material":"316L Stainless Steel","Finish":"18K Gold Deep PVD","Subcategory":"Minimal","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Expand open loops slightly to fit wrist thickness. Avoid forceful tugging.', 
  '["Kiara Premium Stamp of trust"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":35}]', '{"title":"Classic Smooth Slideways Wrist Cuff | Kiara Jewels CBE","description":"Minimalist stackable solid gold look wrist cuff under 499 INR. Skin safe and guaranteed waterproof.","keywords":["wrist cuff gold","bracelet under 499","minimal stack stack jewelry"]}', false, 35, 'active', '2026-05-26T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-bracelet-4', 'Twisted Rope Infinity Bracelet', 'twisted-rope-infinity', 'Delicate rope links woven with micro precision to reflect light like sovereign solid gold.', 699, 1299, NULL, 4.6, 
  '["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Bracelets', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD"}', 'Soap rinse keeps chain spacing bright.', 
  '["Kiara Stamped standard"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":25}]', '{"title":"Twisted Rope Bangle","description":"Twisted rope golden bracelet","keywords":["rope"]}', false, 25, 'active', '2026-05-23T10:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-bracelet-5', 'Elegant Herringbone Thin Bracelet', 'elegant-herringbone-thin', 'Ultra-thin, liquid-smooth gold herringbone chain. Sits flush against the skin. Completely water-friendly.', 899, 1599, 'Bestseller', 4.8, 
  '["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Bracelets', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD"}', 'Lay flat when storing to prevent structural kinking.', 
  '["Sovereign Hallmark Stamp"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":18}]', '{"title":"Herringbone Gold Bracelet","description":"Smooth herringbone link chain","keywords":["herringbone"]}', false, 18, 'active', '2026-05-24T10:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-bracelet-6', 'Double Layered Cable Link Chain', 'double-layered-cable', 'Two aligned golden cable links on a single secure clasp. Effortless multi-stacking look.', 749, 1349, 'New', 4.7, 
  '["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Bracelets', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD"}', 'Simple washing under plain tap water.', 
  '["Kiara Genuine Certification"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":20}]', '{"title":"Double Layered gold Bracelet","description":"Double layered chain gold","keywords":["stack"]}', false, 20, 'active', '2026-05-25T10:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-bracelet-7', 'Sparkling CZ Halo Tennis Bracelet', 'cz-halo-tennis', 'Classic continuous tennis lineup featuring dazzling hand-set round cut cubic zirconia stones.', 1499, 2799, 'Limited Edition', 4.9, 
  '["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Bracelets', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD"}', 'Keep clear of immediate corrosive hair bleach ingredients.', 
  '["GIA Standard Graded CZ Star"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":8}]', '{"title":"Tennis Gold Bracelet","description":"Continuous diamond tennis stack","keywords":["tennis"]}', false, 8, 'active', '2026-05-26T10:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-bracelet-8', 'Imperial Golden Beads Wristlet', 'imperial-golden-beads', 'Charming spherically polished golden bead spheres. Beautiful, classic, sweat-friendly.', 649, 1199, NULL, 4.6, 
  '["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Bracelets', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD"}', 'Air dry after daily showers.', 
  '["Kiara standard Stamp"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":35}]', '{"title":"Golden Beads Bracelet","description":"Beads wristlet bracelet","keywords":["beads"]}', false, 35, 'active', '2026-05-27T10:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-tulip-1', 'Kiara Enchanted Tulip Blossom Bracelet', 'kiara-enchanted-tulip-blossom', 'Our signature piece. Featuring a beautifully detailed miniature Tulip bud charm embedded on a gorgeous rope link bracelet. Fully finished in waterproof 18K yellow gold.', 1399, 2499, 'Limited Edition', 4.9, 
  '["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Tulip Bracelets', 'Tulip Premium Collection', '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD Coating","Subcategory":"Tulip Premium Collection","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic"}', 'Simple washing with soap water preserves the deep golden sparkle.', 
  '["Kiara Luxury Certified Stamp","BIS Sovereign Hallmark Stamped"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":15}]', '{"title":"Enchanted Tulip Bracelet","description":"Waterproof Tulip charm gold bracelet","keywords":["tulip","bracelet"]}', false, 15, 'active', '2026-05-24T12:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-tulip-2', 'Elegant Gold Tulip Stem Bangle', 'elegant-gold-tulip-stem-bangle', 'An elegant slim torque bangle modeled in the image of a flowing Tulip stem. Ends in two gorgeous golden petals. Hypoallergenic nickel-free safety.', 1499, 2699, 'New', 4.8, 
  '["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Tulip Bracelets', 'Tulip Torque Collection', '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD Coating","Subcategory":"Tulip Torque Collection"}', 'Slide over the side of your wrist; avoid hard force twisting.', 
  '["BIS Standard Hallmark Seal"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":12}]', '{"title":"Tulip Stem Bangle","description":"Minimalist tulip stem solid torque bangle","keywords":["tulip","stem"]}', false, 12, 'active', '2026-05-25T12:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-tulip-3', 'Minimalist Tulip Petal Chain Bracelet', 'minimal-tulip-petal-chain', 'Delicate linked open flower petal details cascading beautifully along a solid double layered trace chain. Designed for everyday tarnish-free wear.', 1199, 2199, NULL, 4.7, 
  '["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Tulip Bracelets', NULL, '{"Material":"316L Stainless Steel","Finish":"18K Gold Deep PVD"}', 'Periodic rinsing preserves highest shine.', 
  '["Kiara Certified"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":20}]', '{"title":"Tulip Petal Chain","description":"Waterproof gold tulip petal chain wrist stack","keywords":["petal","chain"]}', false, 20, 'active', '2026-05-26T12:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-tulip-4', 'Coimbatore Tulip Royal Cuff Bangle', 'cbe-tulip-royal-cuff', 'Imperial custom statement cuff styled elegantly with three rising Tulip carvings. Coimbatore atelier masterfully crafted for Kiara Jewels CBE.', 1799, 3299, 'Limited Edition', 4.9, 
  '["https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"]', 'Tulip Bracelets', NULL, '{"Material":"316L Surgical Stainless Steel","Finish":"18K Fine PVD Coat"}', 'Wipe clean with dynamic polish cloth.', 
  '["Kiara Premium Stamp of Excellence","Hallmark Stamped"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":6}]', '{"title":"Coimbatore Tulip Cuff","description":"Royal custom engraved tulip cuff","keywords":["royal","cuff"]}', false, 6, 'active', '2026-05-27T12:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-earrings-office', 'Linear Geometry Office Wear Studs', 'linear-geometry-office-studs', 'Understated parallel bars structured perfectly for business suits and executive styling. Lightweight, non-slip comfort design keeping you elegant all day.', 699, 1199, 'Bestseller', 4.9, 
  '["https://images.unsplash.com/photo-1588444839799-eb6cd7798109?q=80&w=800&auto=format&fit=crop"]', 'Earrings', 'Office Wear', '{"Material":"316L Stainless Steel","Finish":"24K Premium PVD Coating","Subcategory":"Office Wear","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Safe to wear in showers and swimming. Keeps shining without green staining.', 
  '["GIA Standard Report"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":18}]', '{"title":"Linear Geometry Office Wear Studs | Kiara Jewels CBE","description":"Perfect professional geometry studs for daily office wear. Highly resilient, hypoallergenic, zero oxidation.","keywords":["office wear studs","under 999 earrings","stainless steel office jewelry"]}', false, 18, 'active', '2026-05-16T14:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-necklaces-layered', 'Classic Dual Layered Astrological Pendant Chain', 'dual-layered-astrological-chain', 'Double strand cascading layout pairing a minimal sparkling star choker with a master astrological medallion pendant. Perfect for layering over deep necklines.', 1290, 2490, 'Bestseller', 4.9, 
  '["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"]', 'Necklaces', 'Layered', '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold Premium PVD Coating","Subcategory":"Layered","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Avoid heavy entanglement. Pull separately and lock in independent notches.', 
  '["GIA Certified Specimen","Sovereign Gilded Hallmark"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":12}]', '{"title":"Classic Dual Layered Astrological Pendant Chain | Kiara Jewels CBE","description":"Dual layered luxury astrological medallion necklace for women. High-shine 18K Gold, 316L surgical steel backing.","keywords":["layered necklace","astroke medallion","waterproof jewelry high converting"]}', true, 12, 'active', '2026-05-18T16:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-necklaces-minimal', 'Golden Heart Dainty Minimal Pendant', 'golden-heart-dainty-minimal', 'Ultra-slim delicate wire link chain sliding a sweet premium heart nugget. Perfect subtle touch for daily casual outings.', 420, 890, 'New', 4.8, 
  '["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"]', 'Necklaces', 'Minimal', '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD Coating","Subcategory":"Minimal","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Safe to wear 24/7. Simple rinse in pure water preserves the high gold mirror gloss.', 
  '["Kiara Certified Seal"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":50}]', '{"title":"Golden Heart Dainty Minimal Pendant | Kiara Jewels CBE","description":"Minimal cute gold heart necklace under 499 rupees. Guaranteed tarnish resistant and nickel free.","keywords":["necklace under 499","dainty heart choker","minimal gold pendant"]}', false, 50, 'active', '2026-05-19T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-necklaces-pendant', 'Immaculate Chevron Pendant Curb Chain', 'chevron-pendant-curb-chain', 'Deep angular V-cut chevron slider resting elegantly on a micro curb link chain. Pure GIA standard sparkle crystals for luxury shimmer.', 1699, 2999, 'Limited Edition', 4.9, 
  '["https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop"]', 'Necklaces', 'Pendant Chains', '{"Material":"316L Stainless Steel","Finish":"18K Gold PVD","Subcategory":"Pendant Chains","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Avoid scrubbing heavily against solid abrasive metals to keep the mirror glow perfect.', 
  '["GIA Diamond Cut standard certification"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":8}]', '{"title":"Chevron Pendant Curb Chain | Kiara Jewels CBE","description":"Luxurious pure 18K gold chevron pendant chain. Perfect for weddings, social cocktails, and gifts.","keywords":["chevron necklace","gold curb chain","premium pendant necklace"]}', true, 8, 'active', '2026-05-20T12:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-necklaces-office', 'Classic T-Bar Office Wear Necklace', 'classic-tbar-office-necklace', 'Horizontal T-bar pendant sitting flat against the collarbone. Clean minimalist aesthetic suitable for workspace wear.', 899, 1499, 'Bestseller', 4.8, 
  '["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"]', 'Necklaces', 'Office', '{"Material":"316L Surgical Stainless Steel","Finish":"18K Gold PVD Premium","Subcategory":"Office","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Dry wipe after prolonged workout sweat. Safe to wear daily.', 
  '["Bureau of Indian Standards Hallmark Stamped"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Diamond","stock":22}]', '{"title":"Classic T-Bar Office Wear Necklace | Kiara Jewels CBE","description":"Corporate workspace horizontal Tbar golden collar chain under 999 rupees. Built by women for Indian modern executive look.","keywords":["office wear necklace","gifts under 999","corporate look jewelry"]}', false, 22, 'active', '2026-05-21T15:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-rings-adjustable', 'Infinity Knot Adjustable Golden Ring', 'infinity-adjustable-ring', 'Fully adjustable pull-to-fit band displaying a continuous infinity knot loop. Zero sizing anxiety, making it the perfect surprise gift.', 349, 699, 'New', 4.7, 
  '["https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"]', 'Rings', 'Adjustable', '{"Material":"316L Stainless Steel","Finish":"18K Heavy Gold PVD","Subcategory":"Adjustable","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Gently squeeze sides to accommodate multiple fingers. Avoid over-bending.', 
  '["Kiara Certified Seal"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","stock":40}]', '{"title":"Infinity Knot Adjustable Golden Ring | Kiara Jewels CBE","description":"Buy comfortable adjustable gold infinity band under 499 INR. Sweatproof, non-rust premium quality jewelry.","keywords":["ring under 499","adjustable ring","infinity ring gold"]}', false, 40, 'active', '2026-05-22T08:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-rings-statement', 'Sovereign Dome Statement Signet Ring', 'sovereign-dome-signet-ring', 'Bold Chunky dome contours with heavy metal weight. Perfect power-ring statement piece that catches attention under social cocktail lights.', 1899, 3499, 'Bestseller', 4.9, 
  '["https://images.unsplash.com/photo-1543294001-f7cbfe92237e?q=80&w=800&auto=format&fit=crop","https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"]', 'Rings', 'Statement', '{"Material":"316L Solid Surgical Steel","Finish":"18K Gold Mirror PVD","Subcategory":"Statement","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Avoid heavy impact against glass or quartz surfaces.', 
  '["Kiara Luxury Gold Standard","GIA Graded Standard"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","size":"12","stock":12},{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Solitaire","size":"14","stock":10}]', '{"title":"Sovereign Dome Statement Signet Ring | Kiara Jewels CBE","description":"Shop chunky dome gold signal ring online. Unbelievable gold mirror PVD standard that never fades in water.","keywords":["chunky statement ring","dome gold ring","luxury signet rings"]}', true, 22, 'active', '2026-05-23T10:00:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();

INSERT INTO public.products (
  id, name, slug, description, price, original_price, badge, rating, 
  images, category, subcategory, specifications, care_instructions, 
  certifications, variants, seo, is_featured, stock, status, created_at, updated_at
) VALUES (
  'prod-rings-daily', 'Minimalist Eternity Daily Wear Band', 'eternity-daily-wear-band', 'Clean classic band lined with micro-inlaid white sapphire stones. Seamless non-abrasive edges designed specifically for continuous comfort.', 899, 1599, 'New', 4.8, 
  '["https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"]', 'Rings', 'Daily Wear', '{"Material":"316L Stainless Steel & White Sapphire","Finish":"18K Triple-baked PVD Coating","Subcategory":"Daily Wear","Waterproof":"Yes","Anti-Tarnish":"Yes","Skin Safe":"Yes, Hypoallergenic","Warranty":"6 Months"}', 'Perfect for everyday cooking, washing, and garden routines. Never turns your skin green.', 
  '["BIS Hallmark 916 Stamped Certification"]', '[{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Sapphire","size":"12","stock":30},{"metal":"Gold","metalColor":"Yellow Gold","purity":"18K","stoneType":"Sapphire","size":"14","stock":20}]', '{"title":"Minimalist Eternity Daily Wear Band | Kiara Jewels CBE","description":"Seamless daily wear custom comfort gold eternity band under 999 INR.","keywords":["daily wear rings","micro inlay eternity ring","waterproof gold wedding band"]}', false, 50, 'active', '2026-05-24T14:30:00Z', NOW()
) ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  slug = EXCLUDED.slug,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  badge = EXCLUDED.badge,
  rating = EXCLUDED.rating,
  images = EXCLUDED.images,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  specifications = EXCLUDED.specifications,
  care_instructions = EXCLUDED.care_instructions,
  certifications = EXCLUDED.certifications,
  variants = EXCLUDED.variants,
  seo = EXCLUDED.seo,
  is_featured = EXCLUDED.is_featured,
  stock = EXCLUDED.stock,
  status = EXCLUDED.status,
  updated_at = NOW();
