import { useState } from 'react'
import { Package, Truck, CheckCircle2, Search, ArrowLeft, ExternalLink, Clock } from 'lucide-react'
import { API_BASE_URL } from '../utils/api'
import Footer from '../components/Footer'

const STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered']

export default function TrackOrderPage({ onNavigateHome, onNavigateContact }) {
  const [orderId, setOrderId] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)

  const handleTrack = async (e) => {
    e.preventDefault()
    setError('')
    setOrder(null)
    const idTrim = orderId.trim().replace(/^#/, '')
    const emailTrim = email.trim()
    if (!idTrim || !emailTrim) {
      setError('Please enter both your Order ID and billing email.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/orders/track?order_id=${encodeURIComponent(idTrim)}&email=${encodeURIComponent(emailTrim)}`
      )
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'No matching order found.')
      } else {
        setOrder(data)
      }
    } catch {
      setError('Unable to reach server. Please try again in a moment.')
    } finally {
      setLoading(false)
    }
  }

  const currentIdx = (() => {
    const st = String(order?.status || 'Pending').toLowerCase()
    if (st === 'delivered') return 3
    if (st === 'shipped') return 2
    if (st === 'processing' || st === 'confirmed') return 1
    return 0
  })()

  return (
    <div className="min-h-screen w-full bg-[#0A0C10] text-white flex flex-col font-sora pt-24">
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-xs font-rajdhani font-bold uppercase tracking-widest text-zinc-400 hover:text-[#FECD08] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="space-y-2">
          <span className="text-xs font-rajdhani font-black uppercase tracking-[0.25em] text-[#FECD08]">
            Order Lookup
          </span>
          <h1 className="text-3xl sm:text-4xl font-rajdhani font-black uppercase tracking-tight">
            Track Your Order
          </h1>
          <p className="text-sm text-zinc-400">
            Enter your Order ID (e.g. 1024 or ORD-1024) and the email used at checkout to check live dispatch status.
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="bg-[#10141D] border border-white/10 rounded-2xl p-6 space-y-4 shadow-xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-rajdhani font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                Order ID *
              </label>
              <input aria-label="Input"
                type="text"
                required
                placeholder="e.g. 1024"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-rajdhani font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                Order Email *
              </label>
              <input aria-label="Input"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={onNavigateContact}
              className="text-xs text-zinc-400 hover:text-[#FECD08] underline cursor-pointer"
            >
              Need help? Contact Support
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-[#FECD08] hover:bg-[#e5b807] text-[#212121] font-rajdhani font-black text-xs uppercase tracking-widest inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Search className="w-4 h-4" /> {loading ? 'Checking...' : 'Track Order'}
            </button>
          </div>
        </form>

        {order && (
          <div className="bg-[#10141D] border border-[#FECD08]/30 rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs text-zinc-400 uppercase font-rajdhani font-bold">
                  Order #{order.order_number || order.id}
                </p>
                <p className="text-lg font-rajdhani font-black text-white mt-0.5">
                  Status: <span className="text-[#FECD08]">{order.status || 'Processing'}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-zinc-400">Total Paid</p>
                <p className="text-xl font-rajdhani font-black text-white">
                  ₹{Number(order.total_price || 0).toLocaleString()}
                </p>
              </div>
            </div>

            {order.status !== 'Cancelled' && order.status !== 'Refunded' ? (
              <div className="grid grid-cols-4 gap-2">
                {STEPS.map((step, idx) => {
                  const done = idx <= currentIdx
                  return (
                    <div key={step} className="text-center space-y-2">
                      <div
                        className={`h-2 rounded-full ${
                          done ? 'bg-[#FECD08]' : 'bg-white/10'
                        }`}
                      />
                      <span
                        className={`text-[11px] font-rajdhani font-bold uppercase ${
                          done ? 'text-[#FECD08]' : 'text-zinc-500'
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-bold">
                This order is marked as {order.status}
                {order.refund_amount ? ` (Refunded ₹${Number(order.refund_amount).toLocaleString()})` : ''}.
              </div>
            )}

            {(order.tracking_number || order.courier_name) && (
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-[#FECD08]" />
                  <div className="text-xs">
                    <p className="font-bold text-white">
                      {order.courier_name || 'Courier'}: {order.tracking_number || 'Assigned'}
                    </p>
                    <p className="text-zinc-400">
                      Destination: {[order.city, order.state].filter(Boolean).join(', ')}
                    </p>
                  </div>
                </div>
                {order.tracking_url && (
                  <a
                    href={order.tracking_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#FECD08] text-[#212121] text-xs font-rajdhani font-black uppercase inline-flex items-center gap-1.5"
                  >
                    Live Tracking <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs font-rajdhani font-bold uppercase text-zinc-400 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#FECD08]" /> Items ({order.items?.length || 0})
              </p>
              <div className="divide-y divide-white/10">
                {(order.items || []).map((it, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                    <span className="text-zinc-200 font-medium">
                      {it.title} × {it.quantity}
                    </span>
                    <span className="font-bold text-white">₹{Number(it.price || 0).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer onNavigate={undefined} />
    </div>
  )
}
