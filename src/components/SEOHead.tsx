import React from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  image?: string;
  slug?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

export default function SEOHead({ title, description, image, slug, publishedTime, modifiedTime }: SEOHeadProps) {
  React.useEffect(() => {
    // Dynamic tab state updates
    document.title = `${title} | Kiara Jewels`;

    // Metatags handling dynamically inside head
    const updateMetaTag = (property: string, content: string, isName = false) => {
      const attr = isName ? "name" : "property";
      let meta = document.querySelector(`meta[${attr}="${property}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attr, property);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMetaTag("description", description, true);
    updateMetaTag("og:title", title);
    updateMetaTag("og:description", description);
    updateMetaTag("og:image", image || "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop");
    updateMetaTag("og:url", slug ? `https://kiarajewels.com/showroom/${slug}` : "https://kiarajewels.com");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:card", "summary_large_image");

    // Dynamic JSON-LD structured schema inject
    let script = document.getElementById("kiara-seo-schema") as HTMLScriptElement;
    if (!script) {
      script = document.createElement("script");
      script.id = "kiara-seo-schema";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    const brandSchema = {
      "@context": "https://schema.org",
      "@type": "JewelryStore",
      "name": "Kiara Jewels",
      "image": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop",
      "description": "Authentic luxury jewellery showroom crafting waterproof, hypoallergenic 18K gold PVD earrings, rings, necklaces, and bangles in Coimbatore, India.",
      "url": "https://kiarajewels.com",
      "telephone": "+919025903384",
      "priceRange": "₹₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "104, Avinashi Road",
        "addressLocality": "Coimbatore",
        "addressRegion": "Tamil Nadu",
        "postalCode": "641018",
        "addressCountry": "IN"
      }
    };

    script.textContent = JSON.stringify(brandSchema);

    return () => {
      // Keep it clean on unmount
      const elementsToClean = ["description", "og:title", "og:description", "og:image", "og:url", "twitter:title", "twitter:description", "twitter:card"];
      elementsToClean.forEach(p => {
        const meta = document.querySelector(`meta[property="${p}"]`) || document.querySelector(`meta[name="${p}"]`);
        if (meta) {
          meta.setAttribute("content", "");
        }
      });
    };
  }, [title, description, image, slug]);

  return null; // Side-effect component only
}
