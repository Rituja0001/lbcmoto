import { useState, useEffect } from 'react'
import {
  ShieldCheck,
  Truck,
  Lock,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  CreditCard,
  QrCode,
  Banknote,
  Sparkles,
  ShoppingBag,
  HelpCircle,
  Clock,
  PhoneCall
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { API_BASE_URL } from '../utils/api'
import Footer from '../components/Footer'

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir',
  'Ladakh', 'Lakshadweep', 'Puducherry'
]

export default function CheckoutPage({
  onNavigateHome,
  onNavigateCart,
  onNavigateCategories
}) {
  const {
    cartItems,
    cartSubtotal,
    discountAmount,
    appliedCoupon,
    shippingFee,
    cartTotal,
    clearCart,
    cartCount
  } = useCart()
  const { user, refreshProfile } = useAuth()

  // Form States
  const [formData, setFormData] = useState({
    email: user?.email || '',
    phone: user?.phone || '',
    firstName: user?.first_name || '',
    lastName: user?.last_name || '',
    address1: user?.address || '',
    address2: '',
    city: user?.city || '',
    state: user?.state || '',
    pincode: user?.pincode || '',
    bikeModel: '',
    deliverySpeed: 'standard', // 'standard' or 'priority'
    paymentMethod: 'razorpay', // 'razorpay' or 'cod'
    orderNotes: ''
  })

  useEffect(() => {
    if (!user) return
    setFormData((prev) => ({
      ...prev,
      email: prev.email || user.email || '',
      phone: prev.phone || user.phone || '',
      firstName: prev.firstName || user.first_name || '',
      lastName: prev.lastName || user.last_name || '',
      address1: prev.address1 || user.address || '',
      city: prev.city || user.city || '',
      state: !prev.state && user.state ? user.state : prev.state,
      pincode: prev.pincode || user.pincode || '',
    }))
  }, [user])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [paymentError, setPaymentError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setPaymentError('')
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Auto-fill State & City from 6-digit Indian PIN code
    if (name === 'pincode' && /^\d{6}$/.test(value.trim())) {
      fetch(`https://api.postalpincode.in/pincode/${value.trim()}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          const po = data?.[0]?.PostOffice?.[0]
          if (!po) return
          setFormData((prev) => ({
            ...prev,
            city: prev.city || po.District || po.Block || '',
            state: INDIAN_STATES.includes(po.State) ? po.State : prev.state
          }))
        })
        .catch(() => {})
    }
  }

  const priorityDeliveryFee = appliedCoupon?.discount_type === 'free_shipping' ? 0 : (formData.deliverySpeed === 'priority' ? 199 : 0)
  const finalDeliveryFee = shippingFee + priorityDeliveryFee
  const finalPayableTotal = cartTotal + priorityDeliveryFee

  const submitFinalOrder = async (rpMeta = {}) => {
    const payload = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      full_name: `${formData.firstName} ${formData.lastName}`.trim() || 'Rider',
      email: formData.email,
      phone: formData.phone,
      address: [formData.address1, formData.address2].filter(Boolean).join(', '),
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      country: 'India',
      payment_method: formData.paymentMethod === 'cod' ? 'COD' : `RAZORPAY (${formData.paymentMethod.toUpperCase()})`,
      is_paid: formData.paymentMethod !== 'cod',
      razorpay_order_id: rpMeta.razorpay_order_id || '',
      razorpay_payment_id: rpMeta.razorpay_payment_id || '',
      status: 'Pending',
      subtotal: cartSubtotal,
      discount_amount: discountAmount,
      coupon_code: appliedCoupon?.code || '',
      shipping_fee: finalDeliveryFee,
      total_price: finalPayableTotal,
      notes: [
        formData.bikeModel ? `Bike: ${formData.bikeModel}` : '',
        formData.deliverySpeed === 'priority' ? 'Priority Air Express' : 'Standard Delivery',
        formData.orderNotes,
      ]
        .filter(Boolean)
        .join(' | '),
      items: cartItems.map((item) => ({
        product_id: item.dbId || null,
        title: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
        color: item.variant || '',
      })),
    }

    const res = await fetch(`${API_BASE_URL}/api/orders/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      throw new Error('Failed to save order')
    }
    const created = await res.json()
    setOrderId(created.order_number || String(created.id))
    setOrderSuccess(true)
    clearCart()
    refreshProfile()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    if (!cartItems.length) return
    setPaymentError('')

    const missing = []
    if (!formData.email.trim()) missing.push('Email')
    if (!formData.phone.trim()) missing.push('Phone')
    if (!formData.firstName.trim()) missing.push('First Name')
    if (!formData.address1.trim()) missing.push('Address')
    if (!formData.city.trim()) missing.push('City')
    if (!formData.state.trim()) missing.push('State')
    if (!/^\d{6}$/.test(formData.pincode.trim())) missing.push('Valid 6-digit PIN Code')
    if (missing.length > 0) {
      setPaymentError(`Please complete required fields: ${missing.join(', ')}.`)
      return
    }

    setIsSubmitting(true)

    try {
      if (formData.paymentMethod === 'cod' || finalPayableTotal <= 0) {
        await submitFinalOrder()
        setIsSubmitting(false)
        return
      }

      if (typeof window.Razorpay === 'undefined') {
        throw new Error('Razorpay SDK failed to load. Please refresh and try again.')
      }

      const rpOrderRes = await fetch(`${API_BASE_URL}/api/payments/razorpay/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalPayableTotal,
          currency: 'INR',
          receipt: `lbc_${Date.now()}`,
        }),
      })
      const rpOrder = await rpOrderRes.json()
      if (!rpOrderRes.ok || !rpOrder.order_id) {
        throw new Error(rpOrder.error || 'Could not initiate Razorpay order')
      }

      const options = {
        key: rpOrder.key_id,
        amount: rpOrder.amount,
        currency: rpOrder.currency || 'INR',
        name: 'LBC MOTO',
        description: `Order Payment (${cartCount} items)`,
        order_id: rpOrder.order_id,
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          contact: formData.phone,
        },
        theme: { color: '#FECD08' },
        handler: async (response) => {
          try {
            const verifyRes = await fetch(`${API_BASE_URL}/api/payments/razorpay/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response),
            })
            const verifyData = await verifyRes.json()
            if (!verifyRes.ok || !verifyData.verified) {
              throw new Error(verifyData.error || 'Payment verification failed')
            }
            await submitFinalOrder(response)
          } catch (err) {
            setPaymentError(err.message || 'Payment verification failed')
          } finally {
            setIsSubmitting(false)
          }
        },
        modal: {
          ondismiss: () => {
            setIsSubmitting(false)
            setPaymentError('Payment window was closed before completing payment.')
          },
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.on('payment.failed', (resp) => {
        setPaymentError(resp?.error?.description || 'Payment failed. Please try again.')
        setIsSubmitting(false)
      })
      rzp.open()
    } catch (err) {
      setPaymentError(err.message || 'Unable to process checkout')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora selection:bg-[#FECD08] selection:text-[#212121] pt-16 sm:pt-20">
      
      {/* =========================================================================
          ORDER SUCCESS MODAL / SCREEN
         ========================================================================= */}
      {orderSuccess ? (
        <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-12 sm:py-20 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-[#FECD08]/15 border-2 border-[#FECD08] text-[#FECD08] flex items-center justify-center mb-6 shadow-2xl shadow-[#FECD08]/25">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <div className="inline-block px-3 py-1 rounded-full bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08] text-xs font-rajdhani font-black tracking-widest uppercase mb-3">
            ORDER CONFIRMED & DISPATCH READY
          </div>

          <h1 className="font-rajdhani font-black text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
            THANK YOU FOR RIDING WITH US!
          </h1>

          <p className="font-sora text-xs sm:text-sm text-zinc-300 mt-3 max-w-md leading-relaxed">
            Your adventure gear order <strong className="text-[#FECD08] font-bold">#{orderId}</strong> has been received and verified. Our dispatch team is packing your kit for insured transit.
          </p>

          {/* Order Details Card */}
          <div className="w-full rounded-2xl bg-[#10141D] border border-white/10 p-5 sm:p-6 text-left my-8 shadow-2xl space-y-3 font-sora text-xs sm:text-sm">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-zinc-400">Order Reference:</span>
              <span className="font-rajdhani font-black text-base text-[#FECD08]">#{orderId}</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-zinc-400">Recipient:</span>
              <span className="font-medium text-white">{formData.firstName || 'Rider'} {formData.lastName}</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-zinc-400">Delivery Address:</span>
              <span className="font-medium text-white text-right max-w-xs truncate">
                {formData.address1 || 'Delivery Address'}, {formData.city || 'City'}
              </span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-zinc-400">Payment Mode:</span>
              <span className="font-rajdhani font-bold text-white uppercase">{formData.paymentMethod}</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="font-rajdhani font-bold text-white uppercase">Amount Paid:</span>
              <span className="font-rajdhani font-black text-xl text-[#FECD08]">
                ₹ {finalPayableTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onNavigateHome}
              className="px-8 py-3.5 rounded-xl bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#FECD08]/20 transition-colors"
            >
              <span>RETURN TO HOME</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNavigateCategories}
              className="px-8 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-rajdhani font-bold text-xs uppercase tracking-wider hover:bg-white/10 cursor-pointer transition-colors"
            >
              EXPLORE MORE GEAR
            </button>
          </div>
        </main>
      ) : (
        <>
          {/* Breadcrumb Navigation Strip */}
          <section className="w-full border-b border-white/10 bg-[#0A0C10]/90 backdrop-blur-md py-3 sm:py-3.5">
            <div className="max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 flex items-center justify-between">
              <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] font-rajdhani font-bold tracking-wider uppercase text-zinc-300 leading-relaxed">
                <button
                  onClick={onNavigateHome}
                  className="hover:text-[#FECD08] transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                >
                  <Compass className="w-3.5 h-3.5 text-[#FECD08]" />
                  <span>HOME</span>
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                <button
                  onClick={onNavigateCart}
                  className="hover:text-[#FECD08] transition-colors cursor-pointer shrink-0"
                >
                  CART ({cartCount})
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                <span className="text-[#FECD08] shrink-0">SECURE CHECKOUT</span>
              </nav>

              <div className="flex items-center gap-1.5 text-xs font-rajdhani font-bold text-[#FECD08] uppercase">
                <Lock className="w-3.5 h-3.5" />
                <span>256-Bit SSL Encrypted</span>
              </div>
            </div>
          </section>

          {/* Main Checkout Viewport */}
          <main className="flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 py-6 sm:py-10 lg:py-12">
            
            <div className="mb-8">
              <span className="text-xs font-rajdhani font-black text-[#FECD08] tracking-widest uppercase">
                STEP 2 OF 2 • FINAL DISPATCH
              </span>
              <h1 className="font-rajdhani font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-tight mt-1">
                EXPRESS <span className="text-[#FECD08]">CHECKOUT</span>
              </h1>
            </div>

            <form noValidate onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              {/* -------------------------------------------------------------------
                  LEFT COLUMN: CHECKOUT FORM FIELDS (8 cols on desktop)
                 ------------------------------------------------------------------- */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                
                {/* 1. Contact Info Card */}
                <div className="rounded-2xl bg-[#10141D] border border-white/10 p-5 sm:p-6 shadow-xl">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                    <h2 className="font-rajdhani font-black text-base sm:text-lg uppercase tracking-wide text-white flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#FECD08] text-slate-950 font-black text-xs flex items-center justify-center">1</span>
                      <span>CONTACT DETAILS</span>
                    </h2>
                    <span className="text-[11px] font-sora text-zinc-400">For tracking & OTP</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        Email Address *
                      </label>
                      <input aria-label="Input"
                        type="email"
                        name="email"
                        required
                        placeholder="rider@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        WhatsApp / Mobile Phone *
                      </label>
                      <input aria-label="Input"
                        type="tel"
                        name="phone"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Shipping Address Card */}
                <div className="rounded-2xl bg-[#10141D] border border-white/10 p-5 sm:p-6 shadow-xl">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                    <h2 className="font-rajdhani font-black text-base sm:text-lg uppercase tracking-wide text-white flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#FECD08] text-slate-950 font-black text-xs flex items-center justify-center">2</span>
                      <span>SHIPPING ADDRESS</span>
                    </h2>
                    <span className="text-[11px] font-sora text-[#FECD08] flex items-center gap-1 font-semibold">
                      <Truck className="w-3.5 h-3.5" /> Insured Delivery
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        First Name *
                      </label>
                      <input aria-label="Input"
                        type="text"
                        name="firstName"
                        required
                        placeholder="e.g. Vikram"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        Last Name *
                      </label>
                      <input aria-label="Input"
                        type="text"
                        name="lastName"
                        required
                        placeholder="e.g. Sharma"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        Flat, House no., Building, Apartment *
                      </label>
                      <input aria-label="Input"
                        type="text"
                        name="address1"
                        required
                        placeholder="House / Flat / Studio No., Building Name"
                        value={formData.address1}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        Street Address / Area / Landmark
                      </label>
                      <input aria-label="Input"
                        type="text"
                        name="address2"
                        placeholder="Road, Sector, Landmark (Optional)"
                        value={formData.address2}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        City *
                      </label>
                      <input aria-label="Input"
                        type="text"
                        name="city"
                        required
                        placeholder="e.g. Pune / Bengaluru"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        State *
                      </label>
                      <select
                        aria-label="State"
                        name="state"
                        required
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white focus:border-[#FECD08] outline-none font-sora cursor-pointer"
                      >
                        <option value="" className="bg-[#10141D] text-zinc-400">Select State</option>
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st} className="bg-[#10141D] text-white">
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5">
                        PIN Code *
                      </label>
                      <input aria-label="PIN Code"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        name="pincode"
                        required
                        placeholder="411001"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora"
                      />
                    </div>

                    {/* Motorcycle Model Input for Hardware Fitment Check */}
                    <div className="sm:col-span-2 pt-2">
                      <label className="text-xs font-rajdhani font-bold text-zinc-300 uppercase tracking-wider block mb-1.5 flex items-center justify-between">
                        <span>Your Motorcycle Model & Year (Optional)</span>
                        <span className="text-[#FECD08] text-[10px] font-sora">Free mount compatibility check</span>
                      </label>
                      <input aria-label="Input"
                        type="text"
                        name="bikeModel"
                        placeholder="e.g. BMW R1250 GS (2023), Himalayan 450, Triumph Tiger"
                        value={formData.bikeModel}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-zinc-500 focus:border-[#FECD08] outline-none font-sora"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Delivery Method */}
                <div className="rounded-2xl bg-[#10141D] border border-white/10 p-5 sm:p-6 shadow-xl">
                  <h2 className="font-rajdhani font-black text-base sm:text-lg uppercase tracking-wide text-white flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                    <span className="w-6 h-6 rounded-full bg-[#FECD08] text-slate-950 font-black text-xs flex items-center justify-center">3</span>
                    <span>DELIVERY SPEED</span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label
                      className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        formData.deliverySpeed === 'standard'
                          ? 'bg-[#FECD08]/10 border-[#FECD08] ring-1 ring-[#FECD08]'
                          : 'bg-white/5 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input aria-label="Input"
                          type="radio"
                          name="deliverySpeed"
                          value="standard"
                          checked={formData.deliverySpeed === 'standard'}
                          onChange={handleInputChange}
                          className="accent-[#FECD08]"
                        />
                        <div>
                          <div className="font-rajdhani font-bold text-sm text-white uppercase">Standard Express</div>
                          <div className="text-[11px] text-zinc-400 font-sora">24–48 business hours dispatch • 2–10 business days delivery</div>
                        </div>
                      </div>
                      <span className="font-rajdhani font-black text-xs text-[#FECD08] uppercase">FREE</span>
                    </label>

                    <label
                      className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        formData.deliverySpeed === 'priority'
                          ? 'bg-[#FECD08]/10 border-[#FECD08] ring-1 ring-[#FECD08]'
                          : 'bg-white/5 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input aria-label="Input"
                          type="radio"
                          name="deliverySpeed"
                          value="priority"
                          checked={formData.deliverySpeed === 'priority'}
                          onChange={handleInputChange}
                          className="accent-[#FECD08]"
                        />
                        <div>
                          <div className="font-rajdhani font-bold text-sm text-white uppercase">Next-Day Priority</div>
                          <div className="text-[11px] text-zinc-400 font-sora">Fastest dispatch pipeline</div>
                        </div>
                      </div>
                      <span className="font-rajdhani font-black text-xs text-[#FECD08]">+ ₹ 199</span>
                    </label>
                  </div>
                </div>

                {/* 4. Payment Method Card */}
                <div className="rounded-2xl bg-[#10141D] border border-white/10 p-5 sm:p-6 shadow-xl">
                  <h2 className="font-rajdhani font-black text-base sm:text-lg uppercase tracking-wide text-white flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                    <span className="w-6 h-6 rounded-full bg-[#FECD08] text-slate-950 font-black text-xs flex items-center justify-center">4</span>
                    <span>PAYMENT METHOD</span>
                  </h2>

                  <div className="space-y-3">
                    {[
                      {
                        id: 'razorpay',
                        title: 'Proceed with Razorpay (UPI / Cards / NetBanking / EMI)',
                        desc: 'Instant secure payment portal — supports Google Pay, PhonePe, Paytm, Visa, MasterCard, RuPay & NetBanking',
                        icon: CreditCard
                      },
                      {
                        id: 'cod',
                        title: 'Cash on Delivery (COD)',
                        desc: 'Pay cash or UPI at the doorstep upon parcel inspection',
                        icon: Banknote
                      }
                    ].map((method) => {
                      const Icon = method.icon
                      const isSel = formData.paymentMethod === method.id
                      return (
                        <label
                          key={method.id}
                          className={`p-4 rounded-xl border flex items-start gap-3.5 cursor-pointer transition-all ${
                            isSel
                              ? 'bg-[#FECD08]/10 border-[#FECD08] ring-1 ring-[#FECD08]'
                              : 'bg-white/5 border-white/10 hover:border-white/25'
                          }`}
                        >
                          <input aria-label="Input"
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={isSel}
                            onChange={handleInputChange}
                            className="mt-1 accent-[#FECD08]"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-rajdhani font-bold text-sm text-white uppercase flex items-center gap-2">
                                <Icon className="w-4 h-4 text-[#FECD08]" />
                                {method.title}
                              </span>
                            </div>
                            <p className="text-[11px] font-sora text-zinc-400 mt-1 leading-snug">
                              {method.desc}
                            </p>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </div>

                {paymentError && (
                  <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300 font-sora">
                    {paymentError}
                  </div>
                )}

                {/* Submit Action Button on Mobile/Tablet */}
                <button
                  type="submit"
                  disabled={isSubmitting || cartItems.length === 0}
                  className="w-full py-4 px-6 rounded-xl bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-xl shadow-[#FECD08]/20 disabled:opacity-50"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {isSubmitting
                      ? 'OPENING RAZORPAY PORTAL...'
                      : formData.paymentMethod === 'cod'
                      ? `PLACE COD ORDER • ₹ ${finalPayableTotal.toLocaleString('en-IN')}`
                      : `PROCEED FOR PAYMENT • ₹ ${finalPayableTotal.toLocaleString('en-IN')}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>

              {/* -------------------------------------------------------------------
                  RIGHT COLUMN: ORDER REVIEW SIDEBAR (4 cols on desktop)
                 ------------------------------------------------------------------- */}
              <div className="lg:col-span-4 flex flex-col gap-5 sticky lg:top-24">
                
                {/* Order Items Review */}
                <div className="rounded-2xl bg-[#10141D] border border-white/10 p-5 sm:p-6 shadow-2xl flex flex-col gap-4">
                  <div className="pb-3 border-b border-white/10 flex items-center justify-between">
                    <h2 className="font-rajdhani font-black text-base uppercase tracking-wider text-white">
                      ITEMS IN ORDER ({cartCount})
                    </h2>
                    <button
                      type="button"
                      onClick={onNavigateCart}
                      className="text-xs font-rajdhani font-bold text-[#FECD08] hover:underline uppercase"
                    >
                      Edit
                    </button>
                  </div>

                  {/* Scrollable list of items */}
                  <div className="space-y-3 max-h-72 overflow-y-auto no-scrollbar divide-y divide-white/5">
                    {cartItems.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 pt-2">
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-black/60 border border-white/10 shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-0 right-0 px-1 rounded-tl bg-black/80 text-[10px] font-rajdhani font-bold text-[#FECD08]">
                            x{item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-rajdhani font-bold text-xs text-white truncate">
                            {item.name}
                          </h4>
                          {item.variant && (
                            <span className="text-[10px] text-zinc-400 font-sora block truncate">
                              {item.variant}
                            </span>
                          )}
                          <span className="font-rajdhani font-black text-xs text-[#FECD08]">
                            ₹ {(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Calculations */}
                  <div className="pt-3 border-t border-white/10 space-y-2.5 font-sora text-xs">
                    <div className="flex justify-between text-zinc-400">
                      <span>Subtotal</span>
                      <span className="text-white font-rajdhani font-bold">
                        ₹ {cartSubtotal.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#FECD08] font-medium">
                        <span>Coupon ({appliedCoupon?.code})</span>
                        <span className="font-rajdhani font-bold">
                          − ₹ {discountAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-zinc-400">
                      <span>Shipping</span>
                      <span className="text-[#FECD08] font-rajdhani font-bold uppercase">
                        {finalDeliveryFee === 0 ? 'FREE' : `₹ ${finalDeliveryFee}`}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                      <span className="font-rajdhani font-black text-sm uppercase text-white">
                        TOTAL PAYABLE
                      </span>
                      <span className="font-rajdhani font-black text-2xl text-[#FECD08]">
                        ₹ {finalPayableTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Reassurance notes */}
                  <div className="pt-3 border-t border-white/10 space-y-2 text-[11px] font-sora text-zinc-400">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#FECD08] shrink-0" />
                      <span>1-Year Official Brand Warranty</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#FECD08] shrink-0" />
                      <span>Pan-India Shipping • 2–10 Business Days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-[#FECD08] shrink-0" />
                      <span>Bank-Grade 256-Bit SSL Protection</span>
                    </div>
                  </div>

                </div>

              </div>

            </form>

          </main>
        </>
      )}

      {/* Global Brand Footer */}
      <Footer />

    </div>
  )
}
