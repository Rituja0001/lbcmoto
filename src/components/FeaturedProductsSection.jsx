import { useState, useRef, useEffect } from 'react'
import { API_BASE_URL, handleImgError, resolveMediaUrl } from '../utils/api'
import {
  Star,
  ShoppingCart,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  SlidersHorizontal,
  Heart
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { getApplicableCoupon, useCouponOffers } from '../hooks/useCouponOffers'
import CouponOfferBadge from './CouponOfferBadge'

const FEATURED_PRODUCTS = [
  {
    id: 'carpuride-w702bs',
    name: 'Carpuride W702Pro BS Motorcycle GPS & CarPlay',
    price: 26999,
    rating: 5,
    reviewsCount: 124,
    badge: 'BESTSELLER',
    badgeBg: 'bg-[#FECD08] text-slate-950 font-black',
    image: '/images/products/carpuride-w702bs/carpuride-w702bs-main.jpg'
  },
  {
    id: 'cardo-packtalk-edge',
    name: 'Cardo Packtalk Edge Intercom',
    price: 49999,
    rating: 5,
    reviewsCount: 98,
    badge: null,
    image: '/images/products/cardo-packtalk-edge.webp'
  },
  {
    id: 'lbc-aux-light-pro',
    name: 'LBC Aux Light Pro (Driving + Fog Lights)',
    price: 14999,
    rating: 5,
    reviewsCount: 76,
    badge: 'NEW',
    badgeBg: 'bg-red-600 text-white font-black',
    image: '/images/products/lbc-aux-light-pro.webp'
  },
  {
    id: 'quad-lock-mount',
    name: 'Quad Lock Phone Mount with Vibration Dampener',
    price: 8499,
    rating: 5,
    reviewsCount: 112,
    badge: null,
    image: '/images/products/quad-lock-mount.webp'
  },
  {
    id: 'lbc-touring-panniers',
    name: 'LBC Touring Panniers (Aluminium, 45L)',
    price: 39999,
    rating: 5,
    reviewsCount: 64,
    badge: null,
    image: '/images/products/lbc-touring-panniers.webp'
  },
  {
    id: 'bmw-bm6-navigation',
    name: 'BMW – BM6 6" Smart Navigation & Dashcam Series',
    price: 28999,
    rating: 5,
    reviewsCount: 89,
    badge: 'NEW',
    badgeBg: 'bg-red-600 text-white font-black',
    image: '/images/products/bmw-bm6-navigation.webp'
  },
  {
    id: 'lbc-s5-pro-display',
    name: 'LBC S5 PRO 5.5" Cockpit Display with TPMS',
    price: 32999,
    rating: 5,
    reviewsCount: 145,
    badge: 'BESTSELLER',
    badgeBg: 'bg-[#FECD08] text-slate-950 font-black',
    image: '/images/products/lbc-s5-pro-display.webp'
  },
  {
    id: 'asmax-intercom',
    name: 'ASMAX F1 Voice-Controlled Mesh Intercom',
    price: 24999,
    rating: 5,
    reviewsCount: 52,
    badge: null,
    image: '/images/products/asmax-intercom.webp'
  },
  {
    id: 'b3-elite-dashcam',
    name: 'B3 Elite Dual Radar Dashcam & Blind Spot System',
    price: 25999,
    rating: 5,
    reviewsCount: 91,
    badge: 'RADAR TECH',
    badgeBg: 'bg-[#FECD08] text-slate-950 font-black',
    image: '/images/products/b3-elite-dashcam.webp'
  },
  {
    id: 'lbc-spares-track-kit',
    name: 'LBC Performance Spares & Track Master Kit',
    price: 12499,
    rating: 5,
    reviewsCount: 43,
    badge: null,
    image: '/images/products/lbc-spares-track-kit.webp'
  }
]

export default function FeaturedProductsSection({ onSelectProduct, onNavigateCategories }) {
  const coupons = useCouponOffers()
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [viewMode, setViewMode] = useState('grid') // 'grid' (2 rows) or 'slider'
  const [addedItems, setAddedItems] = useState({})
  const sliderRef = useRef(null)

  useEffect(() => {
    let active = true
    fetch(`${API_BASE_URL}/api/products/`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed'))))
      .then((data) => {
        if (!active || !Array.isArray(data)) return
        const mapped = data.map((p) => ({
          id: p.slug || String(p.id),
          dbId: p.id,
          name: p.title,
          category: p.category || 'Accessories',
          collections: Array.isArray(p.collections) ? p.collections : [],
          variants: Array.isArray(p.variants) ? p.variants : [],
          price: Number(p.price || 0),
          originalPrice: p.old_price ? Number(p.old_price) : Math.round(Number(p.price || 0) * 1.15),
          rating: Number(p.rating || 5),
          isNewModel: Boolean(p.is_new_model),
          isTopSeller: Boolean(p.is_top_seller),
          isSale: Boolean(p.is_sale),
          badge: p.is_new_model
            ? 'NEW MODEL'
            : p.is_top_seller
            ? 'TOP SELLER'
            : p.is_sale
            ? 'SALE'
            : null,
          badgeBg: p.is_new_model
            ? 'bg-red-600 text-white font-black'
            : p.is_top_seller || p.is_sale
            ? 'bg-[#FECD08] text-slate-950 font-black'
            : undefined,
          image: resolveMediaUrl(p.image),
        }))
        setFeaturedProducts(mapped.slice(0, 10))
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const { addToCart } = useCart()

  const handleAddToCart = (product) => {
    addToCart(product, 1)
    setAddedItems((prev) => ({ ...prev, [product.id]: true }))
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }))
    }, 2000)
  }

  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section
      id="featured-products"
      className="w-full bg-[#121212] text-white py-20 px-4 sm:px-6 lg:px-12 border-t border-white/10 select-none relative overflow-hidden"
    >
      {/* Background Ambience Glow */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#FECD08]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-[#FECD08]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Section Header: FEATURED PRODUCTS */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-[#FECD08] fill-[#FECD08]" />
              <span className="font-rajdhani font-black text-sm sm:text-base tracking-[0.25em] text-[#FECD08] uppercase">
                FEATURED PRODUCTS
              </span>
            </div>

            <h2 className="font-rajdhani font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-none">
              GEAR UP FOR WHAT&apos;S{' '}
              <span className="text-[#FECD08]">
                NEXT
              </span>
            </h2>

            <p className="font-sora text-base sm:text-lg text-zinc-400 mt-3 font-medium">
              – Handpicked essentials for your next adventure. (10 Premium Picks)
            </p>
          </div>

          {/* Action Area: Mode Switcher & Navigation Controls */}
          <div className="flex items-center flex-wrap gap-3">
            {/* 2-Row Grid vs Slider Switcher */}
            <div className="flex items-center bg-[#1E1E1E] p-1 rounded-xl border border-zinc-800 shadow-inner">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-rajdhani font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#FECD08] text-slate-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
                title="View in 2 Rows Grid (10 Products)"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>2 Rows Grid</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('slider')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-rajdhani font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  viewMode === 'slider'
                    ? 'bg-[#FECD08] text-slate-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
                title="View in Carousel Slider"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Slider</span>
              </button>
            </div>

            {/* View All Products CTA */}
            <button
              type="button"
              onClick={onNavigateCategories}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 border-[#FECD08] bg-[#FECD08] hover:bg-transparent text-slate-950 hover:text-[#FECD08] font-rajdhani font-black text-xs sm:text-sm uppercase tracking-widest transition-all duration-200 shadow-md group cursor-pointer"
            >
              <span>VIEW ALL</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Product Cards Container: 2-Row Grid OR Interactive Slider */}
        {viewMode === 'grid' ? (
          /* 1. Mobile-Optimized 2-Column Grid (5 columns on desktop) */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isAdded={!!addedItems[product.id]}
                onAddToCart={handleAddToCart}
                onSelectProduct={onSelectProduct}
                coupon={getApplicableCoupon(coupons, product)}
              />
            ))}
          </div>
        ) : (
          /* 2. Interactive Horizontal Slider Carousel */
          <div className="relative group/slider">
            <button
              type="button"
              onClick={() => scrollSlider('left')}
              aria-label="Scroll left"
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FECD08] hover:bg-white text-[#212121] shadow-xl shadow-[#FECD08]/30 border border-black/10 absolute left-1 sm:-left-5 top-1/2 -translate-y-1/2 z-20 cursor-pointer transition-all hover:scale-110 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider('right')}
              aria-label="Scroll right"
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FECD08] hover:bg-white text-[#212121] shadow-xl shadow-[#FECD08]/30 border border-black/10 absolute right-1 sm:-right-5 top-1/2 -translate-y-1/2 z-20 cursor-pointer transition-all hover:scale-110 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div
              ref={sliderRef}
              className="flex gap-3 sm:gap-6 overflow-x-auto scroll-smooth pb-4 no-scrollbar snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="w-[175px] sm:w-[280px] shrink-0 snap-start"
                >
                  <ProductCard
                    product={product}
                    isAdded={!!addedItems[product.id]}
                    onAddToCart={handleAddToCart}
                    onSelectProduct={onSelectProduct}
                    coupon={getApplicableCoupon(coupons, product)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function ProductCard({ product, isAdded, onAddToCart, onSelectProduct, coupon }) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const wishlisted = isWishlisted(product.id)

  return (
    <div
      onClick={() => {
        if (onSelectProduct) onSelectProduct(product.slug || product.id)
      }}
      className="group relative flex flex-col justify-between bg-[#1C1C1C] rounded-xl sm:rounded-2xl p-2.5 sm:p-4 border border-zinc-800/90 shadow-xl hover:border-[#FECD08]/60 hover:shadow-[0_16px_36px_rgba(254,205,8,0.12)] hover:-translate-y-1.5 transition-all duration-300 h-full cursor-pointer"
    >
      {/* Product Image Box */}
      <div className="relative w-full aspect-[4/3] rounded-lg sm:rounded-xl overflow-hidden bg-black/60 mb-2.5 sm:mb-4 border border-zinc-800/80">
        <img
          src={product.image}
          alt={product.name}
          onError={handleImgError}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
        />

        {/* Top-Right Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            toggleWishlist(product)
          }}
          aria-label="Toggle Wishlist"
          className="absolute top-2 right-2 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-black/90 transition-all cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
              wishlisted ? 'fill-[#FECD08] text-[#FECD08]' : 'text-zinc-300 hover:text-white'
            }`}
          />
        </button>

        {/* Top Product Badge (Bestseller, New, Radar Tech) */}
        {product.badge && (
          <span
            className={`absolute top-2 left-2 font-rajdhani text-[9px] sm:text-xs tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded shadow-lg uppercase ${product.badgeBg}`}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="flex flex-col flex-grow justify-between">
        <div>
          {coupon && <div className="mb-2"><CouponOfferBadge coupon={coupon} compact /></div>}
          <h3 className="font-rajdhani font-bold text-xs sm:text-base md:text-lg text-white group-hover:text-[#FECD08] transition-colors line-clamp-2 leading-snug min-h-[2.4rem] sm:min-h-[3rem]">
            {product.name}
          </h3>

          {/* Star Rating & Review Count */}
          <div className="flex items-center gap-1.5 sm:gap-2 mt-1.5 sm:mt-2.5">
            <div className="flex items-center text-[#FECD08]">
              {[...Array(Math.max(0, Math.min(5, Math.round(Number(product.rating) || 5))))].map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 sm:w-4 sm:h-4 fill-[#FECD08] text-[#FECD08]"
                />
              ))}
            </div>
            {Number(product.reviewsCount) > 0 && (
              <span className="font-sora text-[10px] sm:text-xs font-semibold text-zinc-400">
                ({product.reviewsCount})
              </span>
            )}
          </div>
        </div>

        {/* Calm White Price & Add to Cart Action */}
        <div className="flex items-center justify-between mt-3 sm:mt-5 pt-2.5 sm:pt-3.5 border-t border-zinc-800">
          <div className="font-rajdhani font-black text-base sm:text-2xl text-white tracking-tight leading-none">
            ₹ {product.price.toLocaleString('en-IN')}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onAddToCart(product)
            }}
            aria-label={`Add ${product.name} to cart`}
            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md ${
              isAdded
                ? 'bg-white text-slate-950 font-bold shadow-md shadow-white/20'
                : 'bg-[#FECD08] hover:bg-white text-slate-950'
            }`}
            title={isAdded ? 'Added to Cart' : 'Add to Cart'}
          >
            {isAdded ? (
              <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
            ) : (
              <ShoppingCart className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
