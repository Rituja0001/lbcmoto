export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

export const FALLBACK_PRODUCT_IMAGE = "/images/products/bmw-bm6-navigation.webp";

export function handleImgError(e) {
  if (!e?.currentTarget) return;
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
}

export function resolveMediaUrl(path) {
  if (!path) return FALLBACK_PRODUCT_IMAGE;
  const str = String(path).trim();
  if (str.startsWith("data:") || str.startsWith("http://") || str.startsWith("https://")) return str;
  if (str.startsWith("/uploads/")) return `${API_BASE_URL}${str}`;
  if (str.startsWith("uploads/")) return `${API_BASE_URL}/${str}`;
  return str.startsWith("/") ? str : `/${str}`;
}

export function mapBackendProductToCard(p) {
  const price = Number(p.price || 0);
  const oldPrice = p.old_price ? Number(p.old_price) : Math.round(price * 1.15);
  const stockQty = Number(p.stock_quantity ?? 10);
  const variants = Array.isArray(p.variants) && p.variants.length > 0
    ? p.variants.map((v) => v.color).filter(Boolean)
    : ["Standard Kit"];

  return {
    id: p.slug || String(p.id),
    dbId: p.id,
    slug: p.slug,
    name: p.title,
    price,
    originalPrice: oldPrice,
    rating: Number(p.rating || 5),
    reviewsCount: p.reviews_count || 12,
    type: p.category || "Navigation & Radar",
    collections: Array.isArray(p.collections) ? p.collections : [],
    model: p.model_number || p.vendor || "LBC MOTO",
    inStock: stockQty > 0,
    badge: p.is_sale ? "SALE" : stockQty <= 0 ? "OUT OF STOCK" : null,
    badgeBg: p.is_sale
      ? "bg-[#FECD08] text-slate-950 font-black"
      : stockQty <= 0
      ? "bg-zinc-800 text-zinc-400 font-bold"
      : undefined,
    image: resolveMediaUrl(p.image),
    variants,
    raw: p,
  };
}

export function mapBackendProductToDetail(p) {
  const price = Number(p.price || 0);
  const originalPrice = p.old_price ? Number(p.old_price) : Math.round(price * 1.15);
  const discountPercentage =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  const gallery = [];
  if (p.image) {
    gallery.push({ url: resolveMediaUrl(p.image), alt: p.title });
  }
  if (Array.isArray(p.images)) {
    for (const img of p.images) {
      if (img.image) {
        gallery.push({ url: resolveMediaUrl(img.image), alt: p.title });
      }
    }
  }
  if (gallery.length === 0) {
    gallery.push({
      url: "/images/products/bmw-bm6-navigation.webp",
      alt: p.title,
    });
  }

  const adminBundles =
    Array.isArray(p.bundles) && p.bundles.length > 0
      ? [
          {
            id: "standard",
            name: "Standard Kit",
            priceOffset: 0,
            desc: "Standard standalone product package",
          },
          ...p.bundles.map((b, idx) => ({
            id: String(b.id || idx),
            name: b.name || `Bundle ${idx + 1}`,
            priceOffset: Number(b.priceOffset || 0),
            desc: b.desc || "Bundled accessory kit",
          })),
        ]
      : null;

  const bundles =
    adminBundles ||
    (Array.isArray(p.variants) && p.variants.length > 0
      ? p.variants.map((v, idx) => ({
          id: String(v.id || idx),
          name: v.color || `Option ${idx + 1}`,
          colorCode: v.color_code || null,
          image: v.image ? resolveMediaUrl(v.image) : null,
          priceOffset: v.price ? Math.max(0, Number(v.price) - price) : 0,
          desc: v.sku ? `SKU: ${v.sku}` : "Standard LBC Moto Configuration",
        }))
      : [
          {
            id: "standard",
            name: "Standard Kit",
            priceOffset: 0,
            desc: "Complete mounting hardware & wiring harness included",
          },
        ]);

  const cleanTagline = (p.description || "Engineered for Extreme Adventure & Touring")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const parsedFeatures =
    Array.isArray(p.features) && p.features.length > 0
      ? p.features
      : p.feature
      ? p.feature.split("\n").filter(Boolean).map((line) => ({
          title: line.split(":")[0]?.trim() || "Key Feature",
          desc: line.split(":").slice(1).join(":").trim() || line,
        }))
      : [
          {
            title: "Precision Built",
            desc: cleanTagline,
          },
        ];

  const parsedInTheBox =
    Array.isArray(p.in_the_box) && p.in_the_box.length > 0
      ? p.in_the_box
      : [
          p.title,
          "Mounting Hardware & Brackets",
          "Power / Wiring Harness",
          "1-Year Official LBC Moto Warranty",
        ];

  return {
    id: p.slug || String(p.id),
    dbId: p.id,
    slug: p.slug,
    name: p.title,
    tagline: cleanTagline,
    brand: p.vendor || "LBC MOTO",
    category: p.category || "Navigation & Radar",
    categorySlug: "lbc-moto-navigation",
    sku: p.sku || `LBC-${p.id}`,
    badge: p.is_sale ? "BESTSELLER" : "IN STOCK",
    badgeColor: "bg-[#FECD08] text-slate-950 font-black",
    price,
    originalPrice,
    discountPercentage,
    rating: Number(p.rating || 5),
    reviewsCount: p.reviews_count || 0,
    inStock: Number(p.stock_quantity ?? 10) > 0,
    stock_quantity: Number(p.stock_quantity ?? 0),
    variants: Array.isArray(p.variants) ? p.variants : [],
    collections: Array.isArray(p.collections) ? p.collections : [],
    dispatchTime: "Ready to Dispatch within 24 Hours",
    images: gallery,
    techChips: Array.isArray(p.tech_chips) && p.tech_chips.length > 0 ? p.tech_chips : null,
    showWarrantyDisclaimer: p.show_warranty_disclaimer !== false,
    tabVisibility: p.tab_visibility || { features: true, specs: true, inTheBox: true, reviews: true },
    features: parsedFeatures,
    bundles,
    specs: p.specifications
      ? p.specifications.split("\n").filter(Boolean).map((line) => ({
          label: line.split(":")[0]?.trim() || "Spec",
          value: line.split(":").slice(1).join(":").trim() || line,
        }))
      : [
          { label: "Brand", value: p.vendor || "LBC MOTO" },
          { label: "Category", value: p.category || "Accessories" },
          { label: "SKU", value: p.sku || `LBC-${p.id}` },
        ],
    inTheBox: parsedInTheBox,
    reviews: [],
    longDescription: p.long_description || "",
  };
}
