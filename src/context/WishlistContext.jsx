import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem("lbc_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("lbc_wishlist", JSON.stringify(wishlistItems));
    } catch {
      // ignore storage errors
    }
  }, [wishlistItems]);

  const normalizeItem = (product) => ({
    id: product.id || product.slug || String(product.dbId),
    dbId: product.dbId || product.id,
    slug: product.slug || product.id,
    name: product.name || product.title,
    price: Number(product.price || 0),
    image:
      product.image ||
      product.images?.[0]?.url ||
      "/images/products/bmw-bm6-navigation.webp",
    category: product.category || product.type || "Motorcycle Gear",
  });

  const isWishlisted = (id) =>
    wishlistItems.some((item) => item.id === id || item.slug === id);

  const toggleWishlist = (product) => {
    if (!product) return false;
    const item = normalizeItem(product);
    let added = false;
    setWishlistItems((prev) => {
      const exists = prev.some((x) => x.id === item.id || x.slug === item.slug);
      if (exists) {
        added = false;
        return prev.filter((x) => x.id !== item.id && x.slug !== item.slug);
      }
      added = true;
      return [item, ...prev];
    });
    return added;
  };

  const removeFromWishlist = (id) => {
    setWishlistItems((prev) => prev.filter((x) => x.id !== id && x.slug !== id));
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
