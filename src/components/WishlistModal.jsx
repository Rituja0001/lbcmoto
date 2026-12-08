import { Heart, ShoppingCart, Trash2, X } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { handleImgError } from "../utils/api";

export default function WishlistModal({ onSelectProduct }) {
  const {
    wishlistItems,
    isWishlistOpen,
    setIsWishlistOpen,
    removeFromWishlist,
  } = useWishlist();
  const { addToCart } = useCart();

  if (!isWishlistOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={() => setIsWishlistOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#10141D] border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#0A0C10]">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 fill-[#FECD08] text-[#FECD08]" />
            <h3 className="font-rajdhani font-black text-xl uppercase tracking-wider text-white">
              Saved Wishlist ({wishlistItems.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close Wishlist"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {wishlistItems.length === 0 ? (
            <div className="py-14 text-center space-y-2">
              <Heart className="w-10 h-10 text-zinc-600 mx-auto" />
              <p className="font-rajdhani font-bold text-lg uppercase text-white">
                Your wishlist is empty
              </p>
              <p className="font-sora text-xs text-zinc-400">
                Tap the heart icon on any product card or main image to save it here.
              </p>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#FECD08]/40 transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onError={handleImgError}
                  onClick={() => {
                    setIsWishlistOpen(false);
                    if (onSelectProduct) onSelectProduct(item.slug || item.id);
                  }}
                  className="w-16 h-16 rounded-lg object-cover bg-black/50 shrink-0 cursor-pointer"
                />
                <div
                  className="flex-1 min-w-0 cursor-pointer"
                  onClick={() => {
                    setIsWishlistOpen(false);
                    if (onSelectProduct) onSelectProduct(item.slug || item.id);
                  }}
                >
                  <div className="text-[10px] font-rajdhani font-bold uppercase tracking-wider text-[#FECD08]">
                    {item.category}
                  </div>
                  <div className="font-rajdhani font-bold text-sm sm:text-base text-white truncate">
                    {item.name}
                  </div>
                  <div className="font-rajdhani font-black text-sm text-zinc-200 mt-0.5">
                    ₹ {Number(item.price || 0).toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => addToCart(item, 1)}
                    className="px-3 py-2 rounded-lg bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Add</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.id)}
                    aria-label="Remove from wishlist"
                    className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 border border-white/10 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
