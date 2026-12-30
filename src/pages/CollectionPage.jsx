import { useState, useMemo, useEffect } from 'react'
import {
  ChevronRight,
  Compass,
  Heart,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Check,
  Star,
  ArrowRight,
  ShoppingCart,
  X,
  Filter,
  Eye
} from 'lucide-react'
import { COLLECTION_PRODUCTS, COLLECTION_FILTERS } from '../data/collectionData'
import { CATEGORIES_DATA } from '../data/categoriesData'
import { API_BASE_URL, MODEL_TAG_ORDER, handleImgError, mapBackendProductToCard } from '../utils/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import Footer from '../components/Footer'
import heroBg from '../assets/images/hero-banner.webp'
import roadBg from '../assets/images/category-road-bg.webp'

export default function CollectionPage({
  categorySlug = '',
  onNavigateHome,
  onNavigateCategories,
  onSelectProduct
}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('featured')
  const [selectedType, setSelectedType] = useState('All Types')
  const [selectedModel, setSelectedModel] = useState('All Models')
  const [priceRange, setPriceRange] = useState('all')
  const [priceOpen, setPriceOpen] = useState(true)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  
  // Accordion toggle states
  const [sortOpen, setSortOpen] = useState(true)
  const [typeOpen, setTypeOpen] = useState(true)
  const [modelOpen, setModelOpen] = useState(true)

  // Track chosen variant per product & currently open custom variant dropdown
  const [selectedVariants, setSelectedVariants] = useState({})
  const [openVariantMenuId, setOpenVariantMenuId] = useState(null)

  useEffect(() => {
    if (!openVariantMenuId) return
    const closeMenu = () => setOpenVariantMenuId(null)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenVariantMenuId(null)
    }
    window.addEventListener('click', closeMenu)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('click', closeMenu)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openVariantMenuId])

  useEffect(() => {
    setSelectedType('All Types')
    setSelectedModel('All Models')
    setInStockOnly(false)
    setSortBy('featured')
  }, [categorySlug])

  useEffect(() => {
    let active = true
    setLoading(true)
    fetch(`${API_BASE_URL}/api/products/`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed'))))
      .then((data) => {
        if (!active || !Array.isArray(data)) return
        const mapped = data.map(mapBackendProductToCard)
        setProducts(mapped)
        setSelectedVariants((prev) => {
          const next = { ...prev }
          mapped.forEach((p) => {
            if (!next[p.id] && p.variants?.length > 0) {
              next[p.id] = p.variants[0]
            }
          })
          return next
        })
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const [addedItems, setAddedItems] = useState({})
  const [notifiedItems, setNotifiedItems] = useState({})

  const { addToCart } = useCart()
  const { isWishlisted: checkWishlisted, toggleWishlist: toggleGlobalWishlist } = useWishlist()

  const toggleWishlist = (product, e) => {
    e.stopPropagation()
    toggleGlobalWishlist(product)
  }

  const handleAddToCart = (product, e) => {
    e.stopPropagation()
    const variant = selectedVariants[product.id] || product.variants?.[0] || 'Standard'
    addToCart(product, 1, variant)
    setAddedItems((prev) => ({ ...prev, [product.id]: true }))
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }))
    }, 2200)
  }

  // Filter & Sort Logic
  const activeCategoryObj = useMemo(
    () => CATEGORIES_DATA.find((c) => c.id === categorySlug) || null,
    [categorySlug]
  )

  useEffect(() => {
    const titleName = activeCategoryObj?.name || (categorySlug ? categorySlug.replace(/-/g, ' ') : 'All Gear')
    document.title = `${titleName} | LBC Moto`
    return () => {
      document.title = 'LBC Moto — Live by Compass. Not by Time.'
    }
  }, [activeCategoryObj, categorySlug])

  const normalizeCat = (s = '') =>
    String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

  const categoryProducts = useMemo(() => {
    if (!categorySlug) return products
    const targetName = normalizeCat(activeCategoryObj?.name || '')
    const targetShort = normalizeCat(activeCategoryObj?.shortName || '')
    const targetSlug = normalizeCat(categorySlug || '')

    const matchesExactOrWord = (haystack, needle) => {
      if (!haystack || !needle) return false
      if (haystack === needle) return true
      const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      return new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`).test(haystack)
    }

    return products.filter((item) => {
      const itemType = normalizeCat(item.type || '')
      const itemRawCat = normalizeCat(item.raw?.category || '')
      return (
        matchesExactOrWord(itemType, targetName) ||
        matchesExactOrWord(itemRawCat, targetName) ||
        matchesExactOrWord(itemType, targetShort) ||
        matchesExactOrWord(itemRawCat, targetShort) ||
        matchesExactOrWord(itemType, targetSlug) ||
        matchesExactOrWord(itemRawCat, targetSlug)
      )
    })
  }, [products, categorySlug, activeCategoryObj])

  const dynamicFilters = useMemo(() => {
    const source = categoryProducts
    const types = ['All Types', ...new Set(source.map((p) => p.type).filter(Boolean))]
    const tagSet = new Set()
    source.forEach((p) => {
      if (Array.isArray(p.modelTags)) {
        p.modelTags.forEach((tag) => {
          if (tag) tagSet.add(tag)
        })
      }
    })
    const orderedModels = [...tagSet].sort((a, b) => {
      const ia = MODEL_TAG_ORDER.indexOf(a)
      const ib = MODEL_TAG_ORDER.indexOf(b)
      if (ia !== -1 && ib !== -1) return ia - ib
      if (ia !== -1) return -1
      if (ib !== -1) return 1
      return a.localeCompare(b)
    })
    const models = ['All Models', ...orderedModels]
    return { types, models }
  }, [categoryProducts])

  const filteredProducts = useMemo(() => {
    let result = categoryProducts.filter((item) => {
      const matchType = selectedType === 'All Types' || item.type === selectedType
      const matchModel =
        selectedModel === 'All Models' ||
        (Array.isArray(item.modelTags) && item.modelTags.includes(selectedModel)) ||
        item.model === selectedModel
      const matchStock = !inStockOnly || item.inStock
      const price = Number(item.price || 0)
      const matchPrice =
        priceRange === 'all' ||
        (priceRange === '0-2000' && price <= 2000) ||
        (priceRange === '2000-10000' && price > 2000 && price <= 10000) ||
        (priceRange === '10000-25000' && price > 10000 && price <= 25000) ||
        (priceRange === '25000+' && price > 25000)
      return matchType && matchModel && matchStock && matchPrice
    })

    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    }

    return result
  }, [categoryProducts, selectedType, selectedModel, priceRange, inStockOnly, sortBy])

  const hasActiveFilters =
    selectedType !== 'All Types' ||
    selectedModel !== 'All Models' ||
    priceRange !== 'all' ||
    inStockOnly

  const resetFilters = () => {
    setSelectedType('All Types')
    setSelectedModel('All Models')
    setPriceRange('all')
    setInStockOnly(false)
    setSortBy('featured')
  }

  return (
    <div className="relative w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora selection:bg-[#FECD08] selection:text-[#212121] pt-16 sm:pt-20 overflow-x-hidden">
      {/* Subtle Low-Opacity Moody Road Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={roadBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-[0.20]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090D]/75 via-[#07090D]/70 to-[#07090D]/95" />
      </div>
      
      {/* =========================================================================
          HERO BANNER FOR COLLECTION (EXACTLY MATCHING CATEGORIES PAGE AESTHETICS)
         ========================================================================= */}
      <section className="relative z-10 w-full overflow-hidden border-b border-white/10 py-6 sm:py-8 lg:py-10 bg-black/80">
        {/* Cinematic Background Mountain Road Overlay (High Visibility) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src={heroBg}
            alt="Motorcycle Navigation Background"
            className="w-full h-full object-cover object-center opacity-65"
          />
          {/* Balanced cinematic gradients so mountain curves and sunset glow are clearly visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-black/45" />
        </div>

        {/* Ambient Golden Radial Glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#FECD08]/10 blur-[140px] pointer-events-none rounded-full" />

        <div className="relative z-10 w-full max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16">
          
          {/* Breadcrumbs (Compact Height matching Categories page) */}
          <nav className="flex items-center gap-2 text-xs font-rajdhani font-bold tracking-wider uppercase text-zinc-300 mb-2 sm:mb-3 overflow-x-auto no-scrollbar">
            <button
              onClick={onNavigateHome}
              className="hover:text-[#FECD08] transition-colors cursor-pointer flex items-center gap-1 shrink-0"
            >
              <Compass className="w-3.5 h-3.5 text-[#FECD08]" />
              <span>HOME</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <button
              onClick={onNavigateCategories}
              className="hover:text-[#FECD08] transition-colors cursor-pointer shrink-0"
            >
              CATEGORIES
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span className="text-[#FECD08] shrink-0">
              {activeCategoryObj ? activeCategoryObj.name.toUpperCase() : 'ALL PRODUCTS'}
            </span>
          </nav>

          {/* Header Title & Tagline matching Selected Category */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <h1 className="font-rajdhani font-black text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[0.95] drop-shadow-md">
                {activeCategoryObj ? (
                  <span className="text-[#FECD08]">{activeCategoryObj.name}</span>
                ) : (
                  <>
                    LBC MOTO <br className="hidden sm:inline" />
                    <span className="text-[#FECD08]">ALL PRODUCTS</span>
                  </>
                )}
              </h1>

              <p className="font-sora text-xs sm:text-sm text-zinc-200 mt-2.5 leading-relaxed drop-shadow">
                {activeCategoryObj
                  ? activeCategoryObj.desc
                  : 'Precision CarPlay / Android Auto motorcycle cockpit screens, intercoms, auxiliary lighting, and touring gear.'}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          MAIN LAYOUT: SIDEBAR FILTERS (LEFT) + PRODUCTS GRID (RIGHT)
         ========================================================================= */}
      <main className="relative z-10 flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 py-6 sm:py-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* -----------------------------------------------------------------------
              LEFT COLUMN: FILTERS & SORT BY ACCORDIONS (3 Cols on Desktop)
              Fixed space between Box 1 and Box 2 with mb-6 and space-y-6!
             ----------------------------------------------------------------------- */}
          <aside className="hidden lg:block lg:col-span-3 w-full sticky lg:top-28 space-y-6">
            
            {/* Box 1: Sort By Accordion with explicit mb-6 to guarantee separation */}
            <div className="w-full rounded-2xl bg-[#10141D] border border-white/10 p-4 sm:p-5 shadow-xl mb-6">
              <button
                type="button"
                onClick={() => setSortOpen(!sortOpen)}
                className="w-full flex items-center justify-between text-xs sm:text-sm font-rajdhani font-black uppercase tracking-wider text-white cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#FECD08]" />
                  <span>SORT BY : {sortBy.replace('-', ' ')}</span>
                </div>
                {sortOpen ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400" />
                ) : (
                  <span className="text-[#FECD08] font-bold text-lg leading-none">+</span>
                )}
              </button>

              {sortOpen && (
                <div className="mt-3.5 pt-3.5 border-t border-white/10 flex flex-col gap-1.5 font-sora text-xs">
                  {[
                    { id: 'featured', label: 'Featured' },
                    { id: 'price-low', label: 'Price: Low to High' },
                    { id: 'price-high', label: 'Price: High to Low' },
                    { id: 'rating', label: 'Customer Rating' },
                    { id: 'name', label: 'Alphabetical A-Z' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortBy(opt.id)}
                      className={`text-left px-3 py-2 rounded-xl transition-colors cursor-pointer flex items-center justify-between ${
                        sortBy === opt.id
                          ? 'bg-[#FECD08] text-slate-950 font-bold shadow-md'
                          : 'text-zinc-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {sortBy === opt.id && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Box 2: Filters Accordion (Cleanly separated from Box 1) */}
            <div className="w-full rounded-2xl bg-[#10141D] border border-white/10 p-4 sm:p-5 shadow-xl flex flex-col gap-5">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs sm:text-sm font-rajdhani font-black uppercase tracking-wider text-white">
                  FILTERS
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-[11px] font-sora text-[#FECD08] hover:underline cursor-pointer"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* Sub-Filter: Type */}
              <div>
                <button
                  type="button"
                  onClick={() => setTypeOpen(!typeOpen)}
                  className="w-full flex items-center justify-between text-xs font-rajdhani font-bold uppercase tracking-wider text-zinc-300 hover:text-white cursor-pointer"
                >
                  <span>TYPE</span>
                  <span className="text-[#FECD08] text-lg leading-none">{typeOpen ? '−' : '+'}</span>
                </button>

                {typeOpen && (
                  <div className="mt-3 space-y-1.5 font-sora text-xs">
                    {dynamicFilters.types.map((type) => {
                      const isSel = selectedType === type
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                            isSel
                              ? 'text-[#FECD08] font-semibold bg-white/5'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <span>{type}</span>
                          {isSel && <div className="w-2 h-2 rounded-full bg-[#FECD08]" />}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Sub-Filter: Model */}
              {dynamicFilters.models.length > 1 && (
                <div className="pt-3 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setModelOpen(!modelOpen)}
                    className="w-full flex items-center justify-between text-xs font-rajdhani font-bold uppercase tracking-wider text-zinc-300 hover:text-white cursor-pointer"
                  >
                    <span>MODEL</span>
                    <span className="text-[#FECD08] text-lg leading-none">{modelOpen ? '−' : '+'}</span>
                  </button>

                  {modelOpen && (
                    <div className="mt-3 space-y-1.5 font-sora text-xs">
                      {dynamicFilters.models.map((mod) => {
                        const isSel = selectedModel === mod
                        return (
                          <button
                            key={mod}
                            type="button"
                            onClick={() => setSelectedModel(mod)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                              isSel
                                ? 'text-[#FECD08] font-semibold bg-white/5'
                                : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            <span>{mod}</span>
                            {isSel && <div className="w-2 h-2 rounded-full bg-[#FECD08]" />}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Sub-Filter: Price Range */}
              <div className="pt-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setPriceOpen(!priceOpen)}
                  className="w-full flex items-center justify-between text-xs font-rajdhani font-bold uppercase tracking-wider text-zinc-300 hover:text-white cursor-pointer"
                >
                  <span>PRICE RANGE</span>
                  <span className="text-[#FECD08] text-lg leading-none">{priceOpen ? '−' : '+'}</span>
                </button>
                {priceOpen && (
                  <div className="mt-3 space-y-1.5 font-sora text-xs">
                    {[
                      { id: 'all', label: 'All Prices' },
                      { id: '0-2000', label: 'Under ₹2,000' },
                      { id: '2000-10000', label: '₹2,000 – ₹10,000' },
                      { id: '10000-25000', label: '₹10,000 – ₹25,000' },
                      { id: '25000+', label: 'Above ₹25,000' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPriceRange(opt.id)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                          priceRange === opt.id
                            ? 'text-[#FECD08] font-semibold bg-white/5'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {priceRange === opt.id && <div className="w-2 h-2 rounded-full bg-[#FECD08]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sub-Filter: In Stock Only Checkbox */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between cursor-pointer">
                <span className="text-xs font-rajdhani font-bold uppercase tracking-wider text-zinc-300">
                  IN STOCK ONLY
                </span>
                <input aria-label="Input"
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#FECD08] cursor-pointer rounded"
                />
              </div>

            </div>

          </aside>

          {/* -----------------------------------------------------------------------
              RIGHT COLUMN: PRODUCTS GRID (9 Cols on Desktop, 3 items per row)
              Fully responsive across all mobile screens (2 columns on mobile, 3 on desktop)
             ----------------------------------------------------------------------- */}
          <section className="lg:col-span-9 flex flex-col gap-6 w-full">
            
            {/* Mobile Filter & Sort Trigger Bar (Only on mobile/tablet screens so products are immediately visible) */}
            <div className="lg:hidden flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#10141D] border border-white/10 shadow-lg">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="flex items-center gap-2 py-2 px-3.5 rounded-xl bg-[#FECD08]/10 border border-[#FECD08]/40 text-xs font-rajdhani font-bold uppercase tracking-wider text-[#FECD08] hover:bg-[#FECD08] hover:text-black transition-all cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>FILTER & SORT</span>
                {hasActiveFilters && (
                  <span className="w-2 h-2 rounded-full bg-[#FECD08]" />
                )}
              </button>

              <div className="text-xs font-sora text-zinc-400">
                <strong className="text-white">{filteredProducts.length}</strong> Products Available
              </div>
            </div>
            
            {/* Top Stats & Active Filter Tags Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-sora text-zinc-400 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span>Showing <strong className="text-white">{filteredProducts.length}</strong> of <strong>{categoryProducts.length}</strong> items</span>
                {hasActiveFilters && (
                  <span className="text-[#FECD08] font-semibold">• Filter Active</span>
                )}
              </div>

              {/* Active Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {selectedType !== 'All Types' && (
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-[11px] flex items-center gap-1.5">
                    {selectedType}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-[#FECD08]"
                      onClick={() => setSelectedType('All Types')}
                    />
                  </span>
                )}
                {selectedModel !== 'All Models' && (
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-[11px] flex items-center gap-1.5">
                    {selectedModel}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-[#FECD08]"
                      onClick={() => setSelectedModel('All Models')}
                    />
                  </span>
                )}
                {inStockOnly && (
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-[11px] flex items-center gap-1.5">
                    In Stock Only
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-[#FECD08]"
                      onClick={() => setInStockOnly(false)}
                    />
                  </span>
                )}
              </div>
            </div>

            {/* Main Product Grid: 2-Cols on Mobile, 3-Cols on Desktop */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl overflow-hidden bg-[#10141D] border border-white/10 animate-pulse"
                  >
                    <div className="w-full aspect-[4/3] sm:aspect-[1/1] bg-white/5" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 w-3/4 rounded bg-white/10" />
                      <div className="h-3 w-1/2 rounded bg-white/5" />
                      <div className="h-9 w-full rounded-xl bg-white/10 mt-4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-20 text-center rounded-2xl bg-white/5 border border-white/10 p-8">
                <p className="font-rajdhani font-black text-2xl uppercase text-white">No products found</p>
                <p className="font-sora text-xs sm:text-sm text-zinc-400 mt-2">Try clearing your filters or browsing another category.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 px-6 py-2.5 rounded-xl bg-[#FECD08] text-slate-950 font-rajdhani font-black text-xs uppercase tracking-wider cursor-pointer"
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
                {filteredProducts.map((product) => {
                  const isWishlisted = checkWishlisted(product.id)
                  const isAdded = !!addedItems[product.id]
                  const hasMultiVariants = Array.isArray(product.variantObjects) && product.variantObjects.length > 1
                  const currentVariant = selectedVariants[product.id] || product.variants?.[0]
                  const activeVariantObj = hasMultiVariants
                    ? product.variantObjects.find((v) => v.name === currentVariant) || product.variantObjects[0]
                    : product.variantObjects?.[0] || null
                  const displayImage = activeVariantObj?.image || product.image
                  const displayPrice = activeVariantObj?.price ?? product.price
                  const mrpPrice = product.mrp && Number(product.mrp) > Number(displayPrice) ? Number(product.mrp) : null
                  const discountPct = mrpPrice ? Math.round(((mrpPrice - Number(displayPrice)) / mrpPrice) * 100) : 0

                  const isMenuOpen = openVariantMenuId === product.id

                  return (
                    <div
                      key={product.id}
                      onClick={() => {
                        if (onSelectProduct) {
                          onSelectProduct(
                            product.slug || product.id,
                            hasMultiVariants ? (activeVariantObj?.id || activeVariantObj?.name || '') : ''
                          )
                        }
                      }}
                      className={`group relative rounded-2xl overflow-visible bg-[#10141D] border border-white/10 hover:border-[#FECD08]/60 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FECD08]/15 hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer ${
                        isMenuOpen ? 'z-30 border-[#FECD08]/70' : 'z-0'
                      }`}
                    >
                      
                      {/* Upper Thumbnail Box */}
                      <div className="relative w-full aspect-[4/3] sm:aspect-[1/1] rounded-t-2xl overflow-hidden bg-black/60 flex items-center justify-center p-3 sm:p-5">
                        <img
                          src={displayImage}
                          alt={product.name}
                          onError={handleImgError}
                          className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-500"
                          loading="lazy"
                        />

                        {/* Top-Right Wishlist Heart Button */}
                        <button
                          type="button"
                          onClick={(e) => toggleWishlist(product, e)}
                          aria-label="Add to Wishlist"
                          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-black/90 transition-all cursor-pointer"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
                              isWishlisted
                                ? 'fill-[#FECD08] text-[#FECD08]'
                                : 'text-zinc-300 hover:text-white'
                            }`}
                          />
                        </button>

                        {/* Product Tag Badges (OUT OF STOCK / NEW MODEL / TOP SELLER / SALE) */}
                        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 flex flex-wrap gap-1.5 max-w-[75%]">
                          {!product.inStock && (
                            <span className="px-2 py-0.5 rounded-md bg-zinc-800 border border-zinc-700 text-rose-400 font-rajdhani font-bold text-[9px] sm:text-[10px] tracking-wider uppercase shadow-md">
                              OUT OF STOCK
                            </span>
                          )}
                          {product.inStock && product.isNewModel && (
                            <span className="px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-md bg-red-600 text-white font-rajdhani font-black text-[9px] sm:text-[10px] tracking-wider uppercase shadow-md">
                              NEW MODEL
                            </span>
                          )}
                          {product.inStock && product.isTopSeller && (
                            <span className="px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-md bg-[#FECD08] text-slate-950 font-rajdhani font-black text-[9px] sm:text-[10px] tracking-wider uppercase shadow-md">
                              TOP SELLER
                            </span>
                          )}
                          {product.inStock && !product.isNewModel && !product.isTopSeller && product.isSale && (
                            <span className="px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-md bg-[#FECD08] text-slate-950 font-rajdhani font-black text-[9px] sm:text-[10px] tracking-wider uppercase shadow-md">
                              SALE
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Lower Content Box */}
                      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
                        
                        <div>
                          {/* Custom Pill Variant Dropdown (stays within card width & wraps long names) */}
                          {hasMultiVariants && (
                            <div className="relative mb-2 sm:mb-2.5" onClick={(e) => e.stopPropagation()}>
                              <button
                                type="button"
                                aria-haspopup="listbox"
                                aria-expanded={isMenuOpen}
                                aria-label={`Select variant for ${product.name}`}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setOpenVariantMenuId((prev) => (prev === product.id ? null : product.id))
                                }}
                                className={`w-full flex items-center justify-between gap-2 text-[11px] sm:text-xs font-sora font-medium bg-black/70 border rounded-full px-3 py-1.5 text-zinc-100 cursor-pointer transition-colors ${
                                  isMenuOpen
                                    ? 'border-[#FECD08] text-white'
                                    : 'border-white/25 hover:border-[#FECD08]/70'
                                }`}
                              >
                                <span className="truncate text-left">
                                  {activeVariantObj?.name || currentVariant}
                                </span>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 shrink-0 text-zinc-300 transition-transform duration-200 ${
                                    isMenuOpen ? 'rotate-180 text-[#FECD08]' : ''
                                  }`}
                                />
                              </button>

                              {isMenuOpen && (
                                <div
                                  role="listbox"
                                  className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-xl bg-[#10141D] border border-white/20 shadow-2xl shadow-black/80 max-h-56 overflow-y-auto py-1"
                                >
                                  {product.variantObjects.map((v) => {
                                    const isSelected = (activeVariantObj?.name || currentVariant) === v.name
                                    return (
                                      <button
                                        key={v.id || v.name}
                                        type="button"
                                        role="option"
                                        aria-selected={isSelected}
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          setSelectedVariants((prev) => ({
                                            ...prev,
                                            [product.id]: v.name,
                                          }))
                                          setOpenVariantMenuId(null)
                                        }}
                                        className={`w-full text-left px-3 py-2 text-[11px] sm:text-xs leading-snug break-words whitespace-normal transition-colors cursor-pointer ${
                                          isSelected
                                            ? 'bg-[#FECD08] text-slate-950 font-bold'
                                            : 'text-zinc-200 hover:bg-white/10 hover:text-white'
                                        }`}
                                      >
                                        {v.name}
                                      </button>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Product Title */}
                          <h3 className="font-rajdhani font-black text-xs sm:text-base text-white group-hover:text-[#FECD08] transition-colors line-clamp-2 leading-snug">
                            {product.name}
                          </h3>

                          {/* Price, MRP strikethrough, Offer % & Out of stock status */}
                          <div className="mt-2 sm:mt-3">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-none">
                              <span className="font-rajdhani font-black text-base sm:text-2xl text-white tracking-tight">
                                ₹ {Number(displayPrice).toLocaleString('en-IN')}
                              </span>
                              {mrpPrice && discountPct > 0 && (
                                <>
                                  <span className="font-rajdhani font-semibold text-xs sm:text-sm text-zinc-400 line-through">
                                    ₹ {mrpPrice.toLocaleString('en-IN')}
                                  </span>
                                  <span className="font-rajdhani font-black text-[10px] sm:text-xs text-[#FECD08] tracking-wide uppercase">
                                    {discountPct}% OFF
                                  </span>
                                </>
                              )}
                            </div>

                            {!product.inStock && (
                              <div className="text-[10px] sm:text-[11px] font-sora font-semibold text-rose-500 mt-1">
                                Out of stock
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Bar */}
                        <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/5 flex items-center justify-between gap-1.5 sm:gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              if (product.inStock) {
                                handleAddToCart(
                                  {
                                    ...product,
                                    price: displayPrice,
                                    image: displayImage,
                                    variantId: activeVariantObj?.id || null,
                                  },
                                  e
                                )
                              } else {
                                e.stopPropagation()
                                setNotifiedItems((prev) => ({ ...prev, [product.id]: true }))
                              }
                            }}
                            className={`flex-1 py-1.5 sm:py-2 px-2 sm:px-3 rounded-lg sm:rounded-xl font-rajdhani font-black text-[10px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1 sm:gap-1.5 transition-all duration-200 cursor-pointer shadow-md ${
                              !product.inStock
                                ? notifiedItems[product.id]
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                  : 'bg-white/5 text-zinc-500 border border-white/10 hover:text-white'
                                : isAdded
                                ? 'bg-white text-slate-950 font-black shadow-white/20'
                                : 'bg-[#FECD08] hover:bg-white text-slate-950 shadow-[#FECD08]/15'
                            }`}
                          >
                            {!product.inStock ? (
                              <span>{notifiedItems[product.id] ? 'NOTIFIED ✓' : 'NOTIFY'}</span>
                            ) : isAdded ? (
                              <>
                                <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                                <span>ADDED</span>
                              </>
                            ) : (
                              <>
                                <ShoppingCart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                                <span>ADD</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              if (onSelectProduct) {
                                onSelectProduct(
                                  product.slug || product.id,
                                  hasMultiVariants ? (activeVariantObj?.id || activeVariantObj?.name || '') : ''
                                )
                              }
                            }}
                            aria-label="View product details"
                            className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
                          >
                            <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        </div>

                      </div>

                    </div>
                  )
                })}
              </div>
            )}

          </section>

        </div>

      </main>

      {/* =========================================================================
          MOBILE SLIDE-UP FILTER & SORT DRAWER (CLEAN & NON-INTRUSIVE)
         ========================================================================= */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileFiltersOpen(false)}
          />

          {/* Drawer Sheet */}
          <div className="relative z-10 w-full max-h-[85vh] bg-[#0E121A] border-t border-white/20 rounded-t-3xl p-5 overflow-y-auto shadow-2xl flex flex-col animate-in slide-in-from-bottom-5 duration-300">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 font-rajdhani font-black text-lg uppercase text-white">
                <SlidersHorizontal className="w-4 h-4 text-[#FECD08]" />
                <span>Filter & Sort Cockpit Units</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="py-4 space-y-5">
              {/* Sort By Section */}
              <div>
                <span className="text-xs font-rajdhani font-black uppercase text-[#FECD08] tracking-wider block mb-2">
                  Sort By
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs font-sora">
                  {[
                    { id: 'featured', label: 'Featured' },
                    { id: 'price-low', label: 'Price: Low-High' },
                    { id: 'price-high', label: 'Price: High-Low' },
                    { id: 'rating', label: 'Top Rated' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortBy(opt.id)}
                      className={`px-3 py-2 rounded-xl text-left transition-colors flex items-center justify-between ${
                        sortBy === opt.id
                          ? 'bg-[#FECD08] text-slate-950 font-bold'
                          : 'bg-white/5 text-zinc-300 border border-white/5'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {sortBy === opt.id && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div className="pt-3 border-t border-white/10">
                <span className="text-xs font-rajdhani font-black uppercase text-[#FECD08] tracking-wider block mb-2">
                  Category / Series
                </span>
                <div className="flex flex-wrap gap-2 text-xs font-sora">
                  {dynamicFilters.types.map((type) => {
                    const isSel = selectedType === type
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`px-3 py-1.5 rounded-xl transition-colors ${
                          isSel
                            ? 'bg-[#FECD08] text-slate-950 font-bold'
                            : 'bg-white/5 text-zinc-300 border border-white/5 hover:bg-white/10'
                        }`}
                      >
                        {type}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Model Filter */}
              {dynamicFilters.models.length > 1 && (
                <div className="pt-3 border-t border-white/10">
                  <span className="text-xs font-rajdhani font-black uppercase text-[#FECD08] tracking-wider block mb-2">
                    MODEL
                  </span>
                  <div className="flex flex-wrap gap-2 text-xs font-sora">
                    {dynamicFilters.models.map((mod) => {
                      const isSel = selectedModel === mod
                      return (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => setSelectedModel(mod)}
                          className={`px-3 py-1.5 rounded-xl transition-colors ${
                            isSel
                              ? 'bg-[#FECD08] text-slate-950 font-bold'
                              : 'bg-white/5 text-zinc-300 border border-white/5 hover:bg-white/10'
                          }`}
                        >
                          {mod}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* In Stock Only Switch */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-rajdhani font-bold uppercase text-white">
                  Show In Stock Units Only
                </span>
                <input aria-label="Input"
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-5 h-5 accent-[#FECD08] cursor-pointer rounded"
                />
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="pt-4 border-t border-white/10 flex items-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="py-3 px-4 rounded-xl bg-white/5 border border-white/15 text-xs font-rajdhani font-bold uppercase text-zinc-300"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-3 px-6 rounded-xl bg-[#FECD08] text-slate-950 font-rajdhani font-black text-sm uppercase tracking-wider shadow-lg shadow-[#FECD08]/20"
              >
                View {filteredProducts.length} Products
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Brand Footer */}
      <div className="relative z-10">
        <Footer />
      </div>

    </div>
  )
}
