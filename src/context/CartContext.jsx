import { createContext, useContext, useState, useEffect } from 'react'
import { API_BASE_URL } from '../utils/api'

const CartContext = createContext(null)

const INITIAL_CART = []

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('lbc_cart')
        if (saved) return JSON.parse(saved)
      } catch (err) {
        console.error('Error loading cart from localStorage', err)
      }
    }
    return INITIAL_CART
  })

  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponError, setCouponError] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem('lbc_cart', JSON.stringify(cartItems))
    } catch (err) {
      console.error('Error saving cart to localStorage', err)
    }
  }, [cartItems])

  const triggerFlyToCart = (imgSrc) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return
    const cartTarget = document.querySelector('header a[href="/cart"], header button[aria-label*="cart" i], header [data-cart-icon]')
    if (!cartTarget) return
    const targetRect = cartTarget.getBoundingClientRect()
    const startX = window.__lbcLastClickX || window.innerWidth / 2
    const startY = window.__lbcLastClickY || window.innerHeight / 2

    const flyer = document.createElement('div')
    flyer.style.cssText = `
      position: fixed;
      left: ${startX - 24}px;
      top: ${startY - 24}px;
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: #FECD08;
      border: 2px solid #fff;
      box-shadow: 0 10px 25px rgba(254, 205, 8, 0.6);
      z-index: 99999;
      pointer-events: none;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease;
    `
    if (imgSrc) {
      const img = document.createElement('img')
      img.src = imgSrc
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;'
      flyer.appendChild(img)
    }
    document.body.appendChild(flyer)

    const dx = targetRect.left + targetRect.width / 2 - startX
    const dy = targetRect.top + targetRect.height / 2 - startY
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        flyer.style.transform = `translate(${dx}px, ${dy}px) scale(0.25)`
        flyer.style.opacity = '0.2'
      })
    })
    setTimeout(() => {
      flyer.remove()
    }, 700)
  }

  useEffect(() => {
    const onPointerDown = (e) => {
      window.__lbcLastClickX = e.clientX
      window.__lbcLastClickY = e.clientY
    }
    window.addEventListener('pointerdown', onPointerDown, true)
    return () => window.removeEventListener('pointerdown', onPointerDown, true)
  }, [])

  const addToCart = (product, quantity = 1, variant = '') => {
    triggerFlyToCart(product.image || (product.images && product.images[0]?.url))
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.id === product.id && item.variant === (variant || item.variant || 'Standard')
      )

      if (existingIdx > -1) {
        const updated = [...prev]
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity
        }
        return updated
      }

      return [
        ...prev,
        {
          id: product.id,
          dbId: product.dbId || null,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice || Math.round(product.price * 1.15),
          image: product.image || (product.images && product.images[0]?.url) || '/images/products/carpuride-w702bs/carpuride-w702bs-main.jpg',
          variant: variant || (product.bundles && product.bundles[0]?.name) || (product.variants && product.variants[0]) || 'Standard Kit',
          quantity: quantity,
          inStock: product.inStock !== false
        }
      ]
    })
  }

  const updateQuantity = (id, variant, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id, variant)
      return
    }
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id && item.variant === variant) {
          return { ...item, quantity }
        }
        return item
      })
    )
  }

  const removeFromCart = (id, variant) => {
    setCartItems((prev) => prev.filter((item) => !(item.id === id && item.variant === variant)))
  }

  const clearCart = () => {
    setCartItems([])
    setAppliedCoupon(null)
  }

  const applyCoupon = async (code) => {
    const cleanCode = code.trim().toUpperCase()
    try {
      const res = await fetch(`${API_BASE_URL}/api/coupons/`)
      if (res.ok) {
        const coupons = await res.json()
        const match = Array.isArray(coupons)
          ? coupons.find((c) => (c.code || '').toUpperCase() === cleanCode && c.is_active !== false)
          : null
        if (match) {
          const minAmount = Number(match.minimum_purchase_amount || 0)
          if (cartSubtotal < minAmount) {
            setCouponError(`Minimum purchase of ₹${minAmount} required for ${cleanCode}`)
            return false
          }
          const pct = Number(match.discount_percentage || 0)
          setAppliedCoupon({
            code: cleanCode,
            discountPercent: pct,
            label: `${pct}% Off (${cleanCode})`
          })
          setCouponError('')
          return true
        }
      }
    } catch {
      // backend unreachable
    }
    setCouponError('Invalid or expired coupon code.')
    return false
  }

  const removeCoupon = () => {
    setAppliedCoupon(null)
    setCouponError('')
  }

  // Calculations
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const cartOriginalTotal = cartItems.reduce((acc, item) => acc + (item.originalPrice || item.price) * item.quantity, 0)
  
  let discountAmount = 0
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent) {
      discountAmount = Math.round((cartSubtotal * appliedCoupon.discountPercent) / 100)
    } else if (appliedCoupon.flatDiscount) {
      discountAmount = Math.min(cartSubtotal, appliedCoupon.flatDiscount)
    }
  }

  const shippingFee = 0
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee)
  const totalSavings = (cartOriginalTotal - cartSubtotal) + discountAmount

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        cartOriginalTotal,
        discountAmount,
        appliedCoupon,
        couponError,
        applyCoupon,
        removeCoupon,
        shippingFee,
        cartTotal,
        totalSavings
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
