import { TicketPercent } from 'lucide-react'
import { couponOfferLabel } from '../hooks/useCouponOffers'

export default function CouponOfferBadge({ coupon, compact = false }) {
  if (!coupon) return null
  return (
    <div className={`flex items-center gap-2 rounded-lg border border-[#FECD08]/40 bg-[#FECD08]/10 text-[#FECD08] ${compact ? 'px-2 py-1' : 'px-3 py-2'}`}>
      <TicketPercent className="w-4 h-4 shrink-0" />
      <span className="min-w-0 text-[10px] sm:text-xs font-rajdhani font-bold uppercase tracking-wide truncate">
        {couponOfferLabel(coupon)} · USE {coupon.code}
        {Number(coupon.minimum_purchase_amount || 0) > 0 && ` · MIN ₹${Number(coupon.minimum_purchase_amount).toLocaleString('en-IN')}`}
      </span>
    </div>
  )
}
