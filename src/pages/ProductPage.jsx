import { useState, useEffect } from 'react'
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  CreditCard,
  CheckCircle2,
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight,
  Compass,
  ArrowRight,
  ShoppingCart,
  Zap,
  X,
  MapPin,
  Maximize2,
  Clock,
  Sparkles,
  Award,
  Layers,
  MessageCircle,
  Box,
  Sliders,
  Check
} from 'lucide-react'
import { PRODUCTS_DATA, RELATED_PRODUCTS } from '../data/productsData'
import { CATEGORIES_DATA } from '../data/categoriesData'
import { API_BASE_URL, handleImgError, mapBackendProductToDetail } from '../utils/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import Footer from '../components/Footer'
import NotFoundPage from './NotFoundPage'
import { navigateToPath } from '../utils/navigate'
import { getApplicableCoupon, useCouponOffers } from '../hooks/useCouponOffers'
import CouponOfferBadge from '../components/CouponOfferBadge'

function splitHtmlAndImages(html = '') {
  if (!html || typeof window === 'undefined') {
    return { textHtml: html, images: [] }
  }
  const parser = new DOMParser()
  const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html')
  const container = doc.body.firstChild
  if (!container) return { textHtml: html, images: [] }

  const imgNodes = Array.from(container.querySelectorAll('img'))
  const seen = new Set()
  const images = []

  imgNodes.forEach((img) => {
    const src = img.getAttribute('src')?.trim()
    if (src && !seen.has(src)) {
      seen.add(src)
      images.push({
        url: src,
        alt: img.getAttribute('alt')?.trim() || ''
      })
    }
    const parent = img.parentElement
    img.remove()
    if (
      parent &&
      parent !== container &&
      !parent.textContent.replace(/\u00a0/g, '').trim() &&
      parent.querySelectorAll('img, iframe, video, table').length === 0
    ) {
      parent.remove()
    }
  })

  // Strip empty nested sections (e.g. legacy empty #features-section white blocks)
  Array.from(container.querySelectorAll('section')).forEach((sec) => {
    const hasMedia = sec.querySelectorAll('img, iframe, video, table, hr').length > 0
    const text = sec.textContent.replace(/\u00a0/g, '').trim()
    if (!hasMedia && !text) {
      sec.remove()
    }
  })

  // Keep every blank line as a controlled 9px spacer so 1 Enter = ~9px gap
  Array.from(container.children).forEach((el) => {
    const isMedia = el.querySelectorAll('img, iframe, video, table, hr').length > 0
    const text = el.textContent.replace(/\u00a0/g, '').trim()
    if (!isMedia && !text) {
      el.className = 'desc-gap'
      el.innerHTML = ''
    }
  })

  // Trim leading / trailing empty spacer paragraphs
  while (container.firstElementChild?.classList?.contains('desc-gap')) {
    container.firstElementChild.remove()
  }
  while (container.lastElementChild?.classList?.contains('desc-gap')) {
    container.lastElementChild.remove()
  }

  return {
    textHtml: container.innerHTML.trim(),
    images
  }
}

export default function ProductPage({
  productId = 'carpuride-w702bs',
  onNavigateHome,
  onNavigateCategories,
  onNavigateCheckout,
  onSelectProduct
}) {
  const { addToCart } = useCart()
  const coupons = useCouponOffers()
  const { isWishlisted, toggleWishlist, setIsWishlistOpen } = useWishlist()
  const fallbackProduct = PRODUCTS_DATA[productId] || null
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [selectedBundleId, setSelectedBundleId] = useState('standard')
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('features')
  const [isAddedToCart, setIsAddedToCart] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [cartPopupOpen, setCartPopupOpen] = useState(false)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [notifyEmail, setNotifyEmail] = useState('')
  const [notifyStatus, setNotifyStatus] = useState('')
  const [activeOffer, setActiveOffer] = useState(null)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [reviewForm, setReviewForm] = useState({ author: '', bike: '', rating: 5, title: '', comment: '' })
  const [reviewImages, setReviewImages] = useState([])
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (!lightbox) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightbox(null)
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev && prev.images.length > 1
            ? { ...prev, index: (prev.index + 1) % prev.images.length }
            : prev
        )
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev && prev.images.length > 1
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : prev
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightbox])
  const [reviewVideo, setReviewVideo] = useState(null)
  const [reviewSubmitting, setReviewSubmitting] = useState(false)

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!reviewForm.author.trim() || !reviewForm.comment.trim()) return
    setReviewSubmitting(true)
    try {
      let res = null
      if (product.dbId) {
        const fd = new FormData()
        fd.append('product_id', String(product.dbId))
        fd.append('author', reviewForm.author.trim())
        fd.append('bike', reviewForm.bike.trim() || 'Rider')
        fd.append('rating', String(Number(reviewForm.rating) || 5))
        fd.append('title', reviewForm.title.trim() || 'Verified Rider Review')
        fd.append('comment', reviewForm.comment.trim())
        reviewImages.slice(0, 5).forEach((file) => fd.append('images', file))
        if (reviewVideo) fd.append('video', reviewVideo)

        res = await fetch(`${API_BASE_URL}/api/reviews/`, {
          method: 'POST',
          body: fd,
        })
      }
      if (!res || res.ok) {
        setReviewForm({ author: '', bike: '', rating: 5, title: '', comment: '' })
        setReviewImages([])
        setReviewVideo(null)
        setShowReviewForm(false)
        setToastMessage('Thank you! Your review has been submitted.')
        setTimeout(() => setToastMessage(''), 3500)
      } else {
        setToastMessage('Could not submit review. Please try again.')
        setTimeout(() => setToastMessage(''), 3000)
      }
    } finally {
      setReviewSubmitting(false)
    }
  }

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products/?limit=12`)
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        const arr = Array.isArray(list) ? list : (list?.results || [])
        const filtered = arr
          .filter((p) => p && String(p.slug || p.id) !== String(productId))
          .slice(0, 5)
          .map((p) => {
            const mapped = mapBackendProductToDetail(p)
            return {
              id: p.slug || p.id,
              name: mapped.name || p.title,
              price: mapped.price ?? Number(p.price || 0),
              badge: mapped.badge || p.category || 'GEAR',
              image: mapped.images?.[0]?.url || p.image || '',
            }
          })
        setRelatedProducts(filtered)
      })
      .catch(() => {})
  }, [productId])

  useEffect(() => {
    if (!product) return
    fetch(`${API_BASE_URL}/api/coupons/`)
      .then((r) => (r.ok ? r.json() : []))
      .then((coupons) => {
        if (!Array.isArray(coupons)) return
        const now = Date.now()
        const match = coupons.find((c) => {
          if (c.is_active === false) return false
          if (c.valid_from && new Date(c.valid_from).getTime() > now) return false
          if (c.valid_to && new Date(c.valid_to).getTime() < now) return false
          const scope = c.applies_to || 'all'
          if (scope === 'all') return true
          if (scope === 'products' && Array.isArray(c.products)) return c.products.map(String).includes(String(product.id))
          if (scope === 'categories' && Array.isArray(c.categories)) return c.categories.some((cat) => String(cat).toLowerCase() === String(product.category || '').toLowerCase())
          return false
        })
        setActiveOffer(match || null)
      })
      .catch(() => {})
  }, [product])

  useEffect(() => {
    if (product?.name) {
      document.title = `${product.name} | LBC Moto`
    } else if (!loading && !product) {
      document.title = 'Product Not Found | LBC Moto'
    }
    return () => {
      document.title = 'LBC Moto — Live by Compass. Not by Time.'
    }
  }, [product?.name, loading, product])

  useEffect(() => {
    let active = true
    const localFallback = PRODUCTS_DATA[productId] || null
    setLoading(true)
    setProduct(null)
    setActiveImageIdx(0)

    fetch(`${API_BASE_URL}/api/products/${encodeURIComponent(productId)}/`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Not found'))))
      .then(async (data) => {
        if (!active || !data || !data.id) return
        const mapped = mapBackendProductToDetail(data)
        try {
          const revRes = await fetch(`${API_BASE_URL}/api/reviews/?product=${data.id}`)
          if (revRes.ok) {
            const revs = await revRes.json()
            if (Array.isArray(revs) && revs.length > 0) {
              mapped.reviews = revs.map((r) => ({
                author: r.author,
                bike: r.bike || 'Rider',
                rating: r.rating || 5,
                date: new Date(r.created_at).toLocaleDateString(),
                verified: r.verified !== false,
                title: r.title || 'Verified Review',
                comment: r.comment || '',
              }))
              mapped.reviewsCount = revs.length
            } else if (localFallback?.reviews?.length > 0 && data.slug === localFallback.id) {
              mapped.reviews = localFallback.reviews
              mapped.reviewsCount = localFallback.reviewsCount
            }
          }
        } catch {
          // ignore review fetch errors
        }
        if (active) {
          setProduct(mapped)
          const variantParam = new URLSearchParams(window.location.search).get('variant')
          const matchedBundle = variantParam
            ? mapped.bundles?.find(
                (b) =>
                  String(b.id) === String(variantParam) ||
                  String(b.name || '').toLowerCase() === String(variantParam).toLowerCase()
              )
            : null
          const initialBundle = matchedBundle || mapped.bundles?.[0] || null
          setSelectedBundleId(initialBundle?.id || 'standard')
          if (initialBundle?.image && Array.isArray(mapped.images)) {
            const matchIdx = mapped.images.findIndex((im) => im.url === initialBundle.image)
            if (matchIdx >= 0) setActiveImageIdx(matchIdx)
          }
          const tv = mapped.tabVisibility || { features: true, specs: true, inTheBox: true, reviews: true }
          const firstVisible = ['features', 'specs', 'inTheBox', 'reviews'].find((k) => tv[k] !== false)
          if (firstVisible) setActiveTab(firstVisible)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setProduct(localFallback)
          setSelectedBundleId(localFallback?.bundles?.[0]?.id || 'standard')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [productId])

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora pt-16 sm:pt-20">
        <div className="max-w-[1536px] mx-auto w-full px-4 sm:px-8 xl:px-12 2xl:px-16 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 animate-pulse">
            <div className="lg:col-span-6 aspect-[4/3] sm:aspect-square rounded-2xl bg-[#10141D] border border-white/10" />
            <div className="lg:col-span-6 space-y-5 py-2">
              <div className="h-5 w-36 rounded-lg bg-white/10" />
              <div className="h-10 w-3/4 rounded-xl bg-white/10" />
              <div className="h-4 w-full rounded bg-white/5" />
              <div className="h-12 w-48 rounded-xl bg-white/10" />
              <div className="grid grid-cols-2 gap-3 pt-4">
                <div className="h-20 rounded-xl bg-white/5 border border-white/10" />
                <div className="h-20 rounded-xl bg-white/5 border border-white/10" />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <NotFoundPage
        onNavigateHome={onNavigateHome}
        onNavigateCategories={onNavigateCategories}
      />
    )
  }

  const productCoupon = getApplicableCoupon(coupons, product)

  // Calculate pricing based on bundle
  const selectedBundle = product.bundles?.find((b) => b.id === selectedBundleId)
  const bundleOffset = selectedBundle?.priceOffset || 0
  const finalPrice = (product.price + bundleOffset) * quantity
  const finalOriginalPrice = (product.originalPrice + bundleOffset) * quantity
  const totalSavings = finalOriginalPrice - finalPrice

  const handleAddToCart = () => {
    addToCart(
      {
        ...product,
        price: product.price + bundleOffset,
        originalPrice: product.originalPrice + bundleOffset
      },
      quantity,
      selectedBundle?.name || 'Standard'
    )
    setIsAddedToCart(true)
    setTimeout(() => {
      setIsAddedToCart(false)
    }, 2800)
  }

  const handleBuyNow = () => {
    addToCart(
      {
        ...product,
        price: product.price + bundleOffset,
        originalPrice: product.originalPrice + bundleOffset
      },
      quantity,
      selectedBundle?.name || 'Standard'
    )
    if (onNavigateCheckout) {
      onNavigateCheckout()
    } else {
      navigateToPath('/checkout')
    }
  }

  return (
    <div className="w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora selection:bg-[#FECD08] selection:text-[#212121] pt-16 sm:pt-20">
      
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-[#141822] border-2 border-[#FECD08] text-white px-5 py-3.5 rounded-2xl shadow-2xl shadow-black/80 flex items-center gap-3 animate-fade-in backdrop-blur-md">
          <CheckCircle2 className="w-5 h-5 text-[#FECD08]" />
          <span className="font-rajdhani font-bold text-sm tracking-wide">{toastMessage}</span>
        </div>
      )}

      {/* Add to Cart Popup Modal */}
      {cartPopupOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCartPopupOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#10141D] border border-white/15 rounded-2xl p-6 shadow-2xl shadow-black/80 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCartPopupOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close popup"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <CheckCircle2 className="w-6 h-6 text-[#FECD08] shrink-0" />
              <h3 className="font-rajdhani font-black text-xl tracking-wide uppercase text-white">
                Added to Cart
              </h3>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 mb-5">
              <div className="min-w-0">
                <p className="font-rajdhani font-bold text-base text-white line-clamp-2 leading-snug">
                  {product.name}
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  Variant: <span className="text-zinc-200">{selectedBundle?.name || 'Standard'}</span> · Qty: <span className="text-zinc-200">{quantity}</span>
                </p>
                <p className="font-rajdhani font-black text-base text-[#FECD08] mt-1">
                  ₹{((product.price + bundleOffset) * quantity).toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCartPopupOpen(false)}
                className="py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-rajdhani font-bold text-sm uppercase tracking-wider transition-colors"
              >
                Continue Shopping
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartPopupOpen(false)
                  if (onNavigateCheckout) {
                    onNavigateCheckout()
                  } else {
                    navigateToPath('/checkout')
                  }
                }}
                className="py-2.5 px-4 rounded-xl bg-[#FECD08] hover:bg-[#ffe047] text-[#111] font-rajdhani font-black text-sm uppercase tracking-wider transition-colors"
              >
                Go to Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb Navigation Bar */}
      <section className="w-full border-b border-white/10 bg-[#0A0C10]/95 backdrop-blur-md py-4 sm:py-5">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1.5 sm:gap-x-2.5 text-xs sm:text-[13px] md:text-sm font-rajdhani font-bold tracking-wider uppercase text-zinc-300 leading-relaxed"
          >
            <button
              onClick={onNavigateHome}
              className="hover:text-[#FECD08] transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0"
            >
              <Compass className="w-4 h-4 text-[#FECD08] shrink-0" />
              <span>HOME</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-500 shrink-0" />
            <button
              onClick={onNavigateCategories}
              className="hover:text-[#FECD08] transition-colors cursor-pointer shrink-0"
            >
              CATEGORIES
            </button>
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-500 shrink-0" />
            <button
              type="button"
              onClick={() => {
                const norm = (s = '') => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
                const target = norm(product.category)
                const match = CATEGORIES_DATA.find(
                  (c) => norm(c.name) === target || norm(c.shortName) === target || norm(c.id) === target
                )
                navigateToPath(match ? `/categories/${match.id}` : '/categories')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="text-zinc-300 hover:text-[#FECD08] transition-colors cursor-pointer uppercase break-words text-left"
            >
              {product.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-500 shrink-0" />
            <span className="text-[#FECD08] break-words min-w-0 max-w-full">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Main Product Showcase Section */}
      <main className="flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 py-6 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
          
          {/* =========================================================================
              LEFT COLUMN: Interactive Gallery & Visuals (5 or 6 cols)
             ========================================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col gap-4 sticky lg:top-24">
            
            {/* Primary Image Viewport */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[1/1] rounded-2xl overflow-hidden bg-[#10141D] border border-white/10 shadow-2xl flex items-center justify-center group">
              <img
                src={product.images[activeImageIdx]?.url || product.images[0]?.url}
                alt={product.images[activeImageIdx]?.alt || product.name}
                onError={handleImgError}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />

              {/* Top Product Tag Badges */}
              <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap gap-2">
                {product.isNewModel && (
                  <span className="px-3 py-1 rounded-md text-xs font-rajdhani uppercase tracking-wider shadow-lg bg-red-600 text-white font-black">
                    NEW MODEL
                  </span>
                )}
                {product.isTopSeller && (
                  <span className="px-3 py-1 rounded-md text-xs font-rajdhani uppercase tracking-wider shadow-lg bg-[#FECD08] text-slate-950 font-black">
                    TOP SELLER
                  </span>
                )}
                {!product.isNewModel && !product.isTopSeller && product.badge && (
                  <span className={`px-3 py-1 rounded-md text-xs font-rajdhani uppercase tracking-wider shadow-lg ${product.badgeColor}`}>
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Top-Right Wishlist Button (replaces branding tag) */}
              <button
                type="button"
                onClick={() => {
                  const added = toggleWishlist(product)
                  setToastMessage(added ? 'Saved to your Wishlist!' : 'Removed from Wishlist.')
                  setTimeout(() => setToastMessage(''), 2500)
                }}
                aria-label="Toggle Wishlist"
                title={isWishlisted(product.id) ? 'Saved in Wishlist' : 'Add to Wishlist'}
                className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-black/75 backdrop-blur-md border border-white/20 hover:border-[#FECD08] flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${
                    isWishlisted(product.id)
                      ? 'fill-[#FECD08] text-[#FECD08]'
                      : 'text-white hover:text-[#FECD08]'
                  }`}
                />
              </button>

              {/* Subtle Bottom Ambient Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-3 left-3 flex items-center text-[11px] font-sora text-zinc-300 pointer-events-none">
                <span className="bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-white/10">
                  Image {activeImageIdx + 1} of {product.images.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative shrink-0 w-[calc((100%-2.5rem)/5)] sm:w-[calc((100%-3rem)/5)] aspect-[4/3] rounded-xl overflow-hidden bg-black/50 border transition-all cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-[#FECD08] shadow-lg shadow-[#FECD08]/20 ring-2 ring-[#FECD08]/40 scale-[1.02]'
                      : 'border-white/10 hover:border-white/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    onError={handleImgError}
                    className="w-full h-full object-cover object-center"
                  />
                  {activeImageIdx === idx && (
                    <div className="absolute inset-0 border-2 border-[#FECD08] rounded-xl pointer-events-none" />
                  )}
                </button>
              ))}
            </div>

            {/* Key Tech Chips below Gallery (Dynamic from Admin 4 Quick Badges or Specs) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              {(product.techChips && product.techChips.length > 0
                ? product.techChips
                : (product.specs || []).slice(0, 4).map((s) => ({ title: s.label, subtitle: s.value }))
              ).map((chip, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                  <div className="text-[#FECD08] font-rajdhani font-black text-xs sm:text-sm truncate">{chip.title}</div>
                  <div className="text-[10px] text-zinc-400 font-sora truncate">{chip.subtitle}</div>
                </div>
              ))}
            </div>

          </div>

          {/* =========================================================================
              RIGHT COLUMN: Product Meta, Pricing, Bundles & CTAs (6 cols)
             ========================================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col gap-6">
            
            {/* Brand, Tagline & Title */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-rajdhani font-black text-[#FECD08] tracking-widest uppercase">
                  {product.brand} OFFICIAL STORE
                </span>
                <span className="text-zinc-600">•</span>
                <span className="text-xs font-rajdhani font-bold text-zinc-400 tracking-wider uppercase">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="font-rajdhani font-black text-2xl sm:text-4xl lg:text-[42px] uppercase tracking-tight text-white leading-tight">
                {product.name}
              </h1>

              <p className="font-sora text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
                {product.tagline}
              </p>
              {productCoupon && <div className="mt-3 max-w-xl"><CouponOfferBadge coupon={productCoupon} /></div>}

              {/* Rating, Reviews & Authenticity Badge */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 pt-3 border-t border-white/10">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center text-[#FECD08]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${(product.reviews?.length || 0) > 0 && i <= Math.round(product.rating || 0) ? 'fill-[#FECD08] text-[#FECD08]' : 'text-zinc-600'}`} />
                    ))}
                  </div>
                  {(product.reviewsCount || 0) > 0 && (
                    <span className="font-rajdhani font-black text-sm text-white">
                      {((product.reviews || []).reduce((s, r) => s + Number(r.rating || 5), 0) / (product.reviews?.length || 1)).toFixed(1)}
                    </span>
                  )}
                  <a href="#reviews" className="font-sora text-xs text-zinc-400 hover:text-[#FECD08] underline ml-1">
                    {(product.reviewsCount || 0) > 0
                      ? `(${product.reviewsCount} ${product.reviewsCount === 1 ? 'verified review' : 'verified reviews'})`
                      : '(No reviews yet)'}
                  </a>
                </div>

                <span className="text-zinc-700">|</span>

                <div className="flex items-center gap-1.5 text-xs font-rajdhani font-bold text-[#FECD08] uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Genuine Authorized Warranty</span>
                </div>
              </div>
            </div>

            {/* Price Box with Big Figures & Savings Callout */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#121620] to-[#0D1017] border border-white/10 shadow-xl">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-rajdhani font-black text-3xl sm:text-5xl text-white tracking-tight">
                  ₹ {finalPrice.toLocaleString('en-IN')}
                </span>
                <span className="font-rajdhani font-bold text-lg sm:text-2xl text-zinc-500 line-through">
                  ₹ {finalOriginalPrice.toLocaleString('en-IN')}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08] text-xs font-rajdhani font-black tracking-wider uppercase">
                  SAVE ₹ {totalSavings.toLocaleString('en-IN')} ({product.discountPercentage}% OFF)
                </span>
              </div>

              <div className="flex items-center gap-2 mt-2 text-xs font-sora text-zinc-400">
                <span>Inclusive of all GST & taxes</span>
                <span>•</span>
                <span className="text-[#FECD08] font-semibold">Free Insured Express Shipping</span>
              </div>
            </div>

            {/* Choose Bundle Package Selector */}
            {product.bundles && product.bundles.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-rajdhani font-black tracking-wider uppercase text-zinc-300 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#FECD08]" />
                    <span>SELECT MOUNT & ACCESSORY BUNDLE:</span>
                  </label>
                  <span className="text-[11px] font-sora text-zinc-400">Choose configuration</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.bundles.map((bundle) => {
                    const isSelected = selectedBundleId === bundle.id
                    return (
                      <button
                        key={bundle.id}
                        type="button"
                        onClick={() => {
                          setSelectedBundleId(bundle.id)
                          if (bundle.image && Array.isArray(product.images)) {
                            const matchIdx = product.images.findIndex((im) => im.url === bundle.image)
                            if (matchIdx >= 0) setActiveImageIdx(matchIdx)
                          }
                          try {
                            const u = new URL(window.location.href)
                            u.searchParams.set('variant', String(bundle.id))
                            window.history.replaceState({}, '', `${u.pathname}${u.search}${u.hash}`)
                          } catch {}
                        }}
                        className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#FECD08]/10 border-[#FECD08] shadow-lg shadow-[#FECD08]/15 ring-1 ring-[#FECD08]'
                            : 'bg-white/5 border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className={`font-rajdhani font-bold text-sm uppercase flex items-center gap-2 ${isSelected ? 'text-[#FECD08]' : 'text-white'}`}>
                            {bundle.colorCode && (
                              <span
                                className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                                style={{ backgroundColor: bundle.colorCode }}
                              />
                            )}
                            <span>{bundle.name}</span>
                          </span>
                          <span className={`text-xs font-rajdhani font-black ${isSelected ? 'text-[#FECD08]' : 'text-zinc-400'}`}>
                            {bundle.priceOffset === 0 ? 'INCLUDED' : `+ ₹ ${bundle.priceOffset.toLocaleString('en-IN')}`}
                          </span>
                        </div>
                        <p className="text-[11px] font-sora text-zinc-400 mt-1 leading-snug">
                          {bundle.desc}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector & Action CTAs */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-rajdhani font-black tracking-wider uppercase text-zinc-400">
                  QUANTITY:
                </span>
                <div className="flex items-center border border-white/20 rounded-xl bg-black/50 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 font-black text-lg transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-rajdhani font-black text-base text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 font-black text-lg transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
                {(() => {
                  const selectedVar = Array.isArray(product.variants)
                    ? product.variants.find((v) => v && (v.color === selectedBundle?.name || v.name === selectedBundle?.name))
                    : null
                  const rawStock = selectedVar?.stock_quantity ?? product.stock_quantity ?? product.stock ?? 0
                  const liveStock = Number(rawStock) || 0
                  if (liveStock <= 0) {
                    return <span className="text-xs font-sora font-bold text-rose-500">Out of Stock</span>
                  }
                  if (liveStock <= 9) {
                    return <span className="text-xs font-sora font-bold text-rose-500">Only {liveStock} left!</span>
                  }
                  return <span className="text-xs font-sora text-zinc-400">In Stock ({liveStock} available)</span>
                })()}
              </div>

              {/* High-Impact CTA Buttons (or Notify Me when Out of Stock) */}
              {(() => {
                const selectedVar = Array.isArray(product.variants)
                  ? product.variants.find((v) => v && (v.color === selectedBundle?.name || v.name === selectedBundle?.name))
                  : null
                const rawStock = selectedVar?.stock_quantity ?? product.stock_quantity ?? product.stock ?? 0
                const liveStock = Number(rawStock) || 0
                if (liveStock <= 0) {
                  return (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault()
                        if (!notifyEmail.trim()) return
                        setNotifyStatus('Saving...')
                        try {
                          await fetch(`${API_BASE_URL}/api/stock-alerts/`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ product_id: product.id, email: notifyEmail.trim() }),
                          })
                          setNotifyStatus('We will email you as soon as this item is back in stock!')
                          setNotifyEmail('')
                        } catch {
                          setNotifyStatus('Saved! We will notify you when restocked.')
                        }
                      }}
                      className="p-4 rounded-2xl bg-zinc-800/90 border border-white/60 shadow-lg space-y-2.5"
                    >
                      <div className="text-xs font-rajdhani font-black uppercase tracking-wider text-white">
                        Currently Out of Stock — Notify Me When Available
                      </div>
                      <div className="flex gap-2">
                        <input aria-label="Input"
                          type="email"
                          required
                          value={notifyEmail}
                          onChange={(e) => setNotifyEmail(e.target.value)}
                          placeholder="Enter your email address"
                          className="flex-1 px-3 py-2 rounded-xl bg-black/60 border border-white/15 text-xs text-white placeholder-zinc-400 focus:border-[#FECD08] outline-none"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-[#FECD08] hover:bg-white text-black font-rajdhani font-black text-xs uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Notify Me
                        </button>
                      </div>
                      {notifyStatus && <p className="text-[11px] text-[#FECD08] font-sora">{notifyStatus}</p>}
                    </form>
                  )
                }
                return (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* 1. Add to Cart Button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`w-full py-3.5 px-6 rounded-xl font-rajdhani font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-lg ${
                    isAddedToCart
                      ? 'bg-white text-slate-950 font-black scale-102 shadow-white/20'
                      : 'bg-[#FECD08] hover:bg-white text-slate-950 shadow-[#FECD08]/20 hover:shadow-white/20'
                  }`}
                >
                  {isAddedToCart ? (
                    <>
                      <Check className="w-5 h-5 stroke-[3]" />
                      <span>ADDED TO CART</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      <span>ADD TO CART</span>
                    </>
                  )}
                </button>

                {/* 2. Buy It Now Button */}
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full py-3.5 px-6 rounded-xl bg-transparent hover:bg-white/10 text-white border-2 border-[#FECD08] font-rajdhani font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-[#FECD08]/20"
                >
                  <Zap className="w-5 h-5 text-[#FECD08]" />
                  <span>BUY IT NOW</span>
                </button>
              </div>
                )
              })()}

              {/* Direct WhatsApp Specialist Contact */}
              <a
                href={`https://wa.me/919113267548?text=${encodeURIComponent(`Hi LBC Moto, I have questions about ${product.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#FECD08]/10 hover:bg-[#FECD08]/20 border border-[#FECD08]/30 text-[#FECD08] font-rajdhani font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Talk with an LBC Moto Specialist on WhatsApp</span>
              </a>
            </div>

            {/* Trust Assurance Grid */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                <Truck className="w-5 h-5 text-[#FECD08] shrink-0" />
                <div>
                  <div className="font-rajdhani font-bold text-xs text-white uppercase">Pan-India Shipping</div>
                  <div className="text-[10px] text-zinc-400">2–10 business days delivery</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                <Clock className="w-5 h-5 text-[#FECD08] shrink-0" />
                <div>
                  <div className="font-rajdhani font-bold text-xs text-white uppercase">Dispatch Time</div>
                  <div className="text-[10px] text-zinc-400">24–48 business hours</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                <ShieldCheck className="w-5 h-5 text-[#FECD08] shrink-0" />
                <div>
                  <div className="font-rajdhani font-bold text-xs text-white uppercase leading-tight">1 Year Warranty + 1 Year Paid Support</div>
                  <div className="text-[10px] text-zinc-400">Official LBC Moto Support</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5">
                <CreditCard className="w-5 h-5 text-[#FECD08] shrink-0" />
                <div>
                  <div className="font-rajdhani font-bold text-xs text-white uppercase">Flexible Payments</div>
                  <div className="text-[10px] text-zinc-400">UPI, Cards, No-Cost EMI & COD</div>
                </div>
              </div>
            </div>

            {/* Warranty Disclaimer (Controlled by Admin Toggle) */}
            {product.showWarrantyDisclaimer !== false && (
              <div className="pt-3 border-t border-white/10 text-[#FECD08] font-sora text-[11px] leading-relaxed italic space-y-1.5">
                <div className="font-bold uppercase tracking-wide">WARRANTY DISCLAIMER:</div>
                <div>
                  <u className="font-bold">What is Covered:</u>
                  <div>The warranty applies strictly to manufacturing defects in materials and workmanship.</div>
                </div>
                <div>
                  <u className="font-bold">What is NOT Covered:</u>
                  <div>Power Wash Damage: Damage caused by high-pressure water jets, power washers, or direct high-pressure spraying is strictly excluded from warranty coverage.</div>
                  <div>High pressure can force water past the IP67 seals.</div>
                  <div>Physical Damage: Any damage resulting from drops, crashes, impacts, misuse, alterations, or improper installation will void the warranty.</div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* =========================================================================
            DEEP-DIVE TABS: Features | Tech Specs | In The Box | Rider Reviews
           ========================================================================= */}
        <section id="reviews" className="mt-14 sm:mt-20 border-t border-white/10 pt-8 sm:pt-12">
          
          {/* Tab Selector Header */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
            {[
              { id: 'features', label: 'Key Features', icon: Sparkles },
              { id: 'specs', label: 'Tech Specifications', icon: Sliders },
              { id: 'inTheBox', label: "What's In The Box", icon: Box },
              { id: 'reviews', label: `Rider Reviews (${product.reviewsCount})`, icon: Star }
            ]
              .filter((tab) => product.tabVisibility?.[tab.id] !== false)
              .map((tab) => {
              const Icon = tab.icon
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-6 py-2.5 rounded-xl font-rajdhani font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 flex items-center gap-2 shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FECD08] text-[#212121] shadow-lg shadow-[#FECD08]/20 font-black'
                      : 'bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Body Content */}
          <div className="mt-8">
            
            {/* Tab 1: Features & Big Description */}
            {activeTab === 'features' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {product.features?.map((feat, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-[#10141D] border border-white/10 hover:border-[#FECD08]/50 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FECD08]/10 border border-[#FECD08]/30 flex items-center justify-center text-[#FECD08] font-rajdhani font-black text-lg mb-3">
                      0{i + 1}
                    </div>
                    <h3 className="font-rajdhani font-black text-lg uppercase text-white tracking-wide">
                      {feat.title}
                    </h3>
                    <p className="font-sora text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                ))}
                </div>

                {(() => {
                  const raw = product.longDescription || ''
                  const boxMatch = raw.match(/(<(?:h[1-6]|p|strong|b|div)[^>]*>\s*(?:what['’]?s\s+in\s+(?:the\s+)?box|in\s+the\s+box)\b[\s\S]*$)/i)
                  const cleanLongDesc = boxMatch ? raw.slice(0, boxMatch.index).trim() : raw
                  if (!cleanLongDesc) return null
                  const { textHtml, images } = splitHtmlAndImages(cleanLongDesc)
                  return (
                    <div className="space-y-6">
                      {textHtml && (
                        <div className="p-5 sm:p-7 rounded-2xl bg-[#10141D] border border-white/10 overflow-x-auto text-zinc-300 font-sora text-xs sm:text-sm leading-relaxed [&_p]:mb-1.5 [&_p:last-child]:mb-0 [&_.desc-gap]:h-[9px] [&_.desc-gap]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-1 [&_ul]:mb-2 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mt-1 [&_ol]:mb-2 [&_ol]:space-y-1 [&_li]:leading-snug [&_table]:w-full [&_table]:border-collapse [&_td]:p-2 [&_td]:border [&_td]:border-white/10 [&_a]:text-[#FECD08] [&_h1]:font-rajdhani [&_h1]:text-white [&_h1]:font-black [&_h1]:text-2xl [&_h1]:mt-4 [&_h1]:mb-1.5 [&_h2]:font-rajdhani [&_h2]:text-white [&_h2]:font-black [&_h2]:text-xl [&_h2]:mt-4 [&_h2]:mb-1.5 [&_h3]:font-rajdhani [&_h3]:text-white [&_h3]:font-bold [&_h3]:text-lg [&_h3]:mt-3 [&_h3]:mb-1 [&_strong]:text-white [&_b]:text-white">
                          <div dangerouslySetInnerHTML={{ __html: textHtml }} />
                        </div>
                      )}

                      {images.length > 0 && (
                        <div className="p-4 sm:p-6 rounded-2xl bg-[#10141D] border border-white/10">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                            <div className="flex items-center gap-2">
                              <Maximize2 className="w-4 h-4 text-[#FECD08]" />
                              <h3 className="font-rajdhani font-black text-base sm:text-lg uppercase text-white tracking-wide">
                                Product Visual Gallery
                              </h3>
                            </div>
                            <span className="text-[11px] font-rajdhani font-bold uppercase tracking-wider text-zinc-400">
                              {images.length} {images.length === 1 ? 'Image' : 'Images'} • Tap to View
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                            {images.map((img, idx) => (
                              <button
                                key={`${img.url}-${idx}`}
                                type="button"
                                onClick={() => setLightbox({ images, index: idx })}
                                className="group relative aspect-square rounded-xl overflow-hidden bg-black/50 border border-white/10 hover:border-[#FECD08] transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FECD08]"
                                aria-label={img.alt || `View gallery image ${idx + 1}`}
                              >
                                <img
                                  src={img.url}
                                  alt={img.alt || `${product.name} image ${idx + 1}`}
                                  onError={handleImgError}
                                  loading="lazy"
                                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 border border-[#FECD08]/60 text-[#FECD08] font-rajdhani font-bold text-[11px] uppercase tracking-wider">
                                    <Maximize2 className="w-3.5 h-3.5" />
                                    View
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })()}
              </div>
            )}

            {/* Tab 2: Specs */}
            {activeTab === 'specs' && (
              <div className="max-w-4xl rounded-2xl bg-[#10141D] border border-white/10 overflow-hidden shadow-xl">
                <div className="p-4 sm:p-6 border-b border-white/10 bg-white/5 flex items-center justify-between">
                  <h3 className="font-rajdhani font-black text-lg uppercase text-white tracking-wide">
                    Full Technical Specifications
                  </h3>
                  <span className="text-xs font-rajdhani font-bold text-[#FECD08] uppercase">
                    Official {product.brand} Specs
                  </span>
                </div>
                <div className="divide-y divide-white/5">
                  {product.specs?.map((spec, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-1 sm:grid-cols-3 p-3.5 sm:p-4 text-xs sm:text-sm font-sora hover:bg-white/5 transition-colors"
                    >
                      <span className="text-zinc-400 font-semibold">{spec.label}</span>
                      <span className="sm:col-span-2 text-white font-medium mt-1 sm:mt-0">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: In The Box */}
            {activeTab === 'inTheBox' && (() => {
              const raw = product.longDescription || ''
              const boxMatch = raw.match(/(<(?:h[1-6]|p|strong|b|div)[^>]*>\s*(?:what['’]?s\s+in\s+(?:the\s+)?box|in\s+the\s+box)\b[\s\S]*$)/i)
              const extractedBoxHtml = boxMatch ? boxMatch[1].trim() : ''
              return (
                <div className="max-w-3xl rounded-2xl bg-[#10141D] border border-white/10 p-6 sm:p-8">
                  <h3 className="font-rajdhani font-black text-xl uppercase text-white tracking-wide mb-4">
                    Package Contents Included in Shipment
                  </h3>
                  {extractedBoxHtml ? (
                    <div
                      className="text-zinc-300 font-sora text-xs sm:text-sm leading-relaxed [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-xl [&_img]:mx-auto [&_img]:my-4 [&_ul]:space-y-2 [&_li]:flex [&_li]:items-start [&_li]:gap-2 [&_a]:text-[#FECD08]"
                      dangerouslySetInnerHTML={{ __html: extractedBoxHtml }}
                    />
                  ) : (
                    <ul className="space-y-3 font-sora text-xs sm:text-sm text-zinc-300">
                      {product.inTheBox?.map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-[#FECD08]/20 text-[#FECD08] flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })()}

            {/* Tab 4: Reviews */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-[#10141D] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  {(() => {
                    const reviewCount = product.reviews?.length || 0
                    const avgRating =
                      reviewCount > 0
                        ? product.reviews.reduce((s, r) => s + Number(r.rating || 5), 0) / reviewCount
                        : 0
                    return (
                      <div>
                        <div className="font-rajdhani font-black text-4xl text-white">
                          {reviewCount > 0 ? `${avgRating.toFixed(1)} / 5.0` : 'No Reviews Yet'}
                        </div>
                        <div className="flex items-center text-[#FECD08] my-1.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                reviewCount > 0 && i < Math.round(avgRating)
                                  ? 'fill-[#FECD08] text-[#FECD08]'
                                  : 'text-zinc-600'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-xs font-sora text-zinc-400">
                          {reviewCount > 0
                            ? `Based on ${reviewCount} verified ${reviewCount === 1 ? 'review' : 'reviews'}`
                            : 'Be the first rider to review this product'}
                        </p>
                      </div>
                    )
                  })()}

                  <button
                    type="button"
                    onClick={() => setShowReviewForm((prev) => !prev)}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-[#FECD08] text-white hover:text-[#212121] font-rajdhani font-black text-xs uppercase tracking-wider border border-white/20 transition-all cursor-pointer self-start sm:self-auto"
                  >
                    {showReviewForm ? 'CANCEL REVIEW' : 'WRITE A REVIEW'}
                  </button>
                </div>

                {showReviewForm && (
                  <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
                    onClick={() => setShowReviewForm(false)}
                  >
                    <form
                      onSubmit={handleReviewSubmit}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full max-w-lg p-6 rounded-2xl bg-[#10141D] border border-[#FECD08]/40 space-y-4 shadow-2xl"
                    >
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <h3 className="font-rajdhani font-black text-xl uppercase text-white tracking-wider">
                          Write a Product Review
                        </h3>
                        <button
                          type="button"
                          onClick={() => setShowReviewForm(false)}
                          className="text-zinc-400 hover:text-white text-sm font-bold cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-rajdhani font-bold uppercase text-zinc-400 mr-2">
                          Your Rating:
                        </span>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewForm((p) => ({ ...p, rating: star }))}
                            className="cursor-pointer transition-transform hover:scale-110"
                            aria-label={`Rate ${star} stars`}
                          >
                            <Star
                              className={`w-6 h-6 ${
                                star <= reviewForm.rating
                                  ? 'fill-[#FECD08] text-[#FECD08]'
                                  : 'text-zinc-600'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input aria-label="Input"
                          type="text"
                          required
                          placeholder="Your Name *"
                          value={reviewForm.author}
                          onChange={(e) => setReviewForm((p) => ({ ...p, author: e.target.value }))}
                          className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
                        />
                        <input aria-label="Input"
                          type="text"
                          placeholder="Motorcycle Model (e.g. Himalayan 450)"
                          value={reviewForm.bike}
                          onChange={(e) => setReviewForm((p) => ({ ...p, bike: e.target.value }))}
                          className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
                        />
                      </div>
                      <input aria-label="Input"
                        type="text"
                        placeholder="Review Headline"
                        value={reviewForm.title}
                        onChange={(e) => setReviewForm((p) => ({ ...p, title: e.target.value }))}
                        className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
                      />
                      <textarea
                        required
                        rows={4}
                        placeholder="Share your experience on the road... *"
                        value={reviewForm.comment}
                        onChange={(e) => setReviewForm((p) => ({ ...p, comment: e.target.value }))}
                        className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div>
                          <label className="block text-[11px] font-rajdhani font-bold uppercase text-zinc-400 mb-1.5">
                            Add Photos (Max 5) — {reviewImages.length}/5
                          </label>
                          <input aria-label="Input"
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => {
                              const picked = Array.from(e.target.files || [])
                              setReviewImages((prev) => [...prev, ...picked].slice(0, 5))
                              e.target.value = ''
                            }}
                            className="w-full text-[11px] text-zinc-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-white/10 file:text-white file:font-bold file:cursor-pointer"
                          />
                          {reviewImages.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {reviewImages.map((f, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => setReviewImages((prev) => prev.filter((_, i) => i !== idx))}
                                  className="px-2 py-0.5 rounded bg-white/10 text-[10px] text-zinc-200 hover:bg-rose-500/30 cursor-pointer"
                                  title="Remove image"
                                >
                                  {f.name.slice(0, 12)} ✕
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        <div>
                          <label className="block text-[11px] font-rajdhani font-bold uppercase text-zinc-400 mb-1.5">
                            Add Video (Max 1)
                          </label>
                          <input aria-label="Input"
                            type="file"
                            accept="video/*"
                            onChange={(e) => setReviewVideo(e.target.files?.[0] || null)}
                            className="w-full text-[11px] text-zinc-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-white/10 file:text-white file:font-bold file:cursor-pointer"
                          />
                          {reviewVideo && (
                            <button
                              type="button"
                              onClick={() => setReviewVideo(null)}
                              className="mt-2 px-2 py-0.5 rounded bg-white/10 text-[10px] text-zinc-200 hover:bg-rose-500/30 cursor-pointer"
                            >
                              {reviewVideo.name.slice(0, 18)} ✕
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setShowReviewForm(false)}
                          className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-rajdhani font-bold text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={reviewSubmitting}
                          className="px-6 py-2.5 rounded-xl bg-[#FECD08] hover:bg-[#e5b807] text-[#212121] font-rajdhani font-black text-xs uppercase tracking-wider cursor-pointer disabled:opacity-60"
                        >
                          {reviewSubmitting ? 'SUBMITTING...' : 'SUBMIT REVIEW'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Review Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {product.reviews?.map((rev, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-[#10141D] border border-white/10 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
                          <span className="font-rajdhani font-bold text-zinc-400 uppercase">{rev.bike}</span>
                          <span>{rev.date}</span>
                        </div>
                        <div className="flex items-center text-[#FECD08] mb-2">
                          {[...Array(Math.max(0, Math.min(5, Math.round(Number(rev.rating) || 5))))].map((_, j) => (
                            <Star key={j} className="w-3.5 h-3.5 fill-[#FECD08] text-[#FECD08]" />
                          ))}
                        </div>
                        <h4 className="font-rajdhani font-black text-sm uppercase text-white mb-2">
                          "{rev.title}"
                        </h4>
                        <p className="font-sora text-xs text-zinc-300 leading-relaxed">
                          {rev.comment}
                        </p>
                        {((Array.isArray(rev.images) && rev.images.length > 0) || rev.video) && (
                          <div className="flex flex-wrap items-center gap-2 mt-3">
                            {(Array.isArray(rev.images) ? rev.images : []).slice(0, 5).map((imgUrl, idx) => (
                              <img
                                key={idx}
                                src={resolveMediaUrl(imgUrl)}
                                alt={`Review media ${idx + 1}`}
                                className="w-14 h-14 rounded-lg object-cover border border-white/10"
                              />
                            ))}
                            {rev.video && (
                              <video
                                src={resolveMediaUrl(rev.video)}
                                controls
                                className="h-14 w-24 rounded-lg border border-white/10 bg-black object-cover"
                              />
                            )}
                          </div>
                        )}
                      </div>

                      <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-sora text-zinc-400">
                        <span className="font-semibold text-white">{rev.author}</span>
                        <span className="text-[#FECD08] flex items-center gap-1 font-rajdhani font-bold uppercase">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified Rider
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </section>

        {/* =========================================================================
            FREQUENTLY BOUGHT TOGETHER / RELATED GEAR
           ========================================================================= */}
        <section className="mt-16 sm:mt-24 border-t border-white/10 pt-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-rajdhani font-black text-[#FECD08] tracking-widest uppercase">
                COMPLETE YOUR COCKPIT
              </span>
              <h2 className="font-rajdhani font-black text-2xl sm:text-3xl uppercase tracking-tight text-white mt-1">
                Frequently Bought Together
              </h2>
            </div>
            <button
              onClick={onNavigateCategories}
              className="text-xs font-rajdhani font-bold text-[#FECD08] hover:underline uppercase flex items-center gap-1 cursor-pointer"
            >
              <span>View All Gear</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  if (onSelectProduct) onSelectProduct(item.id)
                }}
                className="group overflow-hidden rounded-2xl bg-[#10141D] border border-white/10 hover:border-[#FECD08] transition-all cursor-pointer flex flex-col justify-between hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-black/60 border-b border-white/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#FECD08] text-[#212121] text-[10px] font-rajdhani font-black uppercase">
                    {item.badge}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="font-rajdhani font-bold text-sm text-white group-hover:text-[#FECD08] transition-colors line-clamp-2">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/5">
                    <span className="font-rajdhani font-black text-lg text-white">
                      ₹ {item.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-rajdhani font-bold text-[#FECD08] uppercase flex items-center gap-1">
                      View <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Global Brand Footer */}
      <Footer />

      {/* Fullscreen Image Lightbox Modal */}
      {lightbox && lightbox.images?.length > 0 && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Product image viewer"
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-6xl flex items-center justify-between mb-3 px-1"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 font-rajdhani font-bold text-xs sm:text-sm text-[#FECD08] tracking-wider uppercase">
              {lightbox.index + 1} / {lightbox.images.length}
            </span>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image viewer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FECD08] text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Area */}
          <div
            className="relative w-full max-w-6xl flex-1 min-h-0 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {lightbox.images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) => ({
                    ...prev,
                    index: (prev.index - 1 + prev.images.length) % prev.images.length
                  }))
                }
                aria-label="Previous image"
                className="absolute left-1 sm:left-3 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 hover:bg-[#FECD08] border border-white/20 text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}

            <img
              src={lightbox.images[lightbox.index]?.url}
              alt={lightbox.images[lightbox.index]?.alt || `${product.name} image ${lightbox.index + 1}`}
              onError={handleImgError}
              className="max-h-[72vh] sm:max-h-[76vh] max-w-[92vw] sm:max-w-[82vw] w-auto h-auto object-contain rounded-xl shadow-2xl select-none"
            />

            {lightbox.images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) => ({
                    ...prev,
                    index: (prev.index + 1) % prev.images.length
                  }))
                }
                aria-label="Next image"
                className="absolute right-1 sm:right-3 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 hover:bg-[#FECD08] border border-white/20 text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          {lightbox.images.length > 1 && (
            <div
              className="mt-4 max-w-full overflow-x-auto flex items-center gap-2 px-2 py-1"
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.images.map((thumb, idx) => (
                <button
                  key={`${thumb.url}-thumb-${idx}`}
                  type="button"
                  onClick={() => setLightbox((prev) => ({ ...prev, index: idx }))}
                  className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === lightbox.index
                      ? 'border-[#FECD08] scale-105'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`Jump to image ${idx + 1}`}
                >
                  <img
                    src={thumb.url}
                    alt={thumb.alt || `Thumbnail ${idx + 1}`}
                    onError={handleImgError}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  )
}
