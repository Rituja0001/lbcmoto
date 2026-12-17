import { useEffect, useState } from 'react'
import { API_BASE_URL } from '../utils/api'

const asArray = (value) => {
  if (Array.isArray(value)) return value
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
  return []
}

export function useCouponOffers() {
  const [coupons, setCoupons] = useState([])

  useEffect(() => {
    let active = true
    fetch(`${API_BASE_URL}/api/coupons/`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) setCoupons(data)
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  return coupons
}

export function getApplicableCoupon(coupons, item) {
  const now = Date.now()
  const applicable = (coupons || []).filter((coupon) => {
    if (coupon.is_active === false) return false
    if (coupon.valid_from && now < new Date(coupon.valid_from).getTime()) return false
    if (coupon.valid_to && now > new Date(coupon.valid_to).getTime()) return false

    const scope = coupon.applies_to || 'all'
    if (scope === 'all') return true

    const productIds = asArray(coupon.products).map(String)
    const categories = asArray(coupon.categories).map((value) => String(value).toLowerCase())
    const collectionIds = asArray(coupon.collections).map(String)
    const variantIds = asArray(coupon.variants).map(String)

    if (scope === 'products') {
      const ids = [item.dbId, item.id, item.slug].filter((value) => value != null).map(String)
      return productIds.some((id) => ids.includes(id)) || (item.productIds || []).some((id) => productIds.includes(String(id))) || (item.products || []).some((product) => productIds.includes(String(product.id)) || productIds.includes(String(product.slug)))
    }
    if (scope === 'categories') {
      const itemCategories = [item.category, item.group, item.name].filter(Boolean).map((value) => String(value).toLowerCase())
      return categories.some((category) => itemCategories.includes(category)) || (item.products || []).some((product) => categories.includes(String(product.category || '').toLowerCase()))
    }
    if (scope === 'collections') {
      const ids = [item.collectionId, item.dbId].filter((value) => value != null).map(String)
      return collectionIds.some((id) => ids.includes(id)) || (item.collectionIds || []).some((id) => collectionIds.includes(String(id))) || (item.products || []).some((product) => asArray(product.collections).some((id) => collectionIds.includes(String(id))))
    }
    if (scope === 'variants') {
      return variantIds.some((id) => String(item.variantId) === id) || (item.variantIds || []).some((id) => variantIds.includes(String(id))) || asArray(item.variants).some((variant) => variantIds.includes(String(variant.id))) || (item.products || []).some((product) => asArray(product.variants).some((variant) => variantIds.includes(String(variant.id))))
    }
    return false
  })

  applicable.sort((a, b) => Number(b.discount_percentage || b.discount_amount || 0) - Number(a.discount_percentage || a.discount_amount || 0))
  return applicable[0] || null
}

export function couponOfferLabel(coupon) {
  if (!coupon) return ''
  const type = coupon.discount_type || 'percentage'
  if (type === 'percentage') return `${Number(coupon.discount_percentage || 0)}% OFF`
  if (type === 'fixed' || type === 'min_spend') return `₹${Number(coupon.discount_amount || 0)} OFF`
  if (type === 'tiered') return 'TIERED OFFER'
  if (type === 'free_shipping') return 'FREE SHIPPING'
  if (type === 'bogo') return 'BUY 1 GET 1'
  if (type === 'buy_x_get_y') return `BUY ${coupon.buy_qty || 1} GET ${coupon.get_qty || 1}`
  return 'SPECIAL OFFER'
}
