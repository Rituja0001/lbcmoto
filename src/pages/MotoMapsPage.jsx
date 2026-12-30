import { useState } from 'react'
import {
  Check,
  Navigation,
  MapPin,
  Users,
  Smartphone,
  ShieldCheck,
  Link2,
  Disc,
  Play,
  MessageCircle,
  ArrowRight,
  Compass,
  Route,
  AlertTriangle,
  Search,
  Fuel,
  Utensils,
  Hotel,
  Wrench,
  QrCode,
  ShoppingCart,
  CheckCircle2,
  Mail
} from 'lucide-react'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'
import { navigateToPath } from '../utils/navigate'
import roadBg from '../assets/images/category-road-bg.webp'

const PASSES = [
  {
    id: '1-month',
    name: '1 Month',
    price: '₹149',
    amount: 149,
    period: '/ month',
    note: 'India pricing · $1.99/month in other countries',
    badge: 'Monthly',
    featured: true
  },
  {
    id: '3-months',
    name: '3 Months',
    price: '₹429',
    amount: 429,
    period: '',
    note: 'India pricing',
    badge: null,
    featured: false
  },
  {
    id: '6-months',
    name: '6 Months',
    price: '₹799',
    amount: 799,
    period: '',
    note: 'India pricing',
    badge: null,
    featured: false
  },
  {
    id: '1-year',
    name: '12 Months',
    price: '₹1,699',
    amount: 1699,
    period: '',
    note: 'India pricing',
    badge: null,
    featured: false
  }
]

const FEATURES = [
  {
    num: '01',
    kicker: 'Explore & search',
    title: 'Explore every road ahead of you',
    desc: "Find places the way you're used to, and jump straight to the stops riders need most.",
    checks: [
      'Google-style place search, plus voice search',
      'Nearby shortcuts: Petrol, Restaurants, Hotels and Bike service',
      'Save Home, Work and your favourite places',
      'Saved places synced to your Google account'
    ],
    img: '/images/moto-maps/screenshot-1-home-map.webp',
    alt: 'MOTO Maps home map with search bar and nearby shortcuts',
    portrait: true,
    reverse: false,
    note: null,
    mockup: 'explore'
  },
  {
    num: '02',
    kicker: 'Navigation',
    title: 'Turn-by-turn with live traffic',
    desc: 'Clear spoken directions and a route that shows you where traffic is building up.',
    checks: [
      'Spoken turn-by-turn directions',
      'Live traffic colours shown on your route',
      'Faster-route suggestions',
      'Multi-stop routes for longer rides',
      'Route options to avoid tolls, highways or ferries',
      'North-up map while navigating'
    ],
    img: '/images/moto-maps/screenshot-2-navigation-traffic.webp',
    alt: 'MOTO Maps turn-by-turn navigation with live traffic',
    portrait: true,
    reverse: true,
    note: null,
    mockup: 'navigation'
  },
  {
    num: '03',
    kicker: 'Group rides',
    title: 'Ride together with share & SOS alerts',
    desc: 'Keep your ride club connected from the meeting point to the last stop.',
    checks: [
      'Create or join a ride club with a group code or QR',
      'Share your live location with the group',
      'Plan a ride: set the date, meeting point and stops',
      'Broadcast statuses like Refueling, Food break and Restroom break',
      'Send an SOS / Need help alert to your group members'
    ],
    img: '/images/moto-maps/screenshot-3-group-ride-sharing.webp',
    alt: 'MOTO Maps ride sharing screen with group code, QR and SOS alert',
    portrait: true,
    reverse: false,
    note: 'The SOS / Need help status alerts members of your group ride only. It does not contact emergency services — in an emergency, call your local emergency number (112 in India).',
    mockup: 'group'
  },
  {
    num: '04',
    kicker: 'Android Auto',
    title: 'MOTO Maps on Android Auto',
    desc: 'See MOTO Maps on your Android Auto display.',
    checks: [
      'Runs on Android Auto',
      'Map and navigation on your bike or car display'
    ],
    img: '/images/moto-maps/screenshot-4-android-auto.webp',
    alt: 'MOTO Maps running on an Android Auto display',
    portrait: false,
    reverse: true,
    note: null,
    mockup: 'auto'
  }
]

const MORE_FEATURES = [
  {
    icon: Disc,
    title: 'Ride recording',
    desc: 'Record your rides and look back at them in My Rides history, with GPX tracks.'
  },
  {
    icon: Link2,
    title: 'Open shared map links',
    desc: 'Got a Google Maps location shared on WhatsApp? Open it in MOTO Maps and get directions.'
  },
  {
    icon: ShieldCheck,
    title: 'Sign in with Google',
    desc: 'Sign in with your Google account to keep your saved places in sync. Works on Android phones and Android Auto.'
  }
]

function FeatureVisual({ feature }) {
  const [imgFailed, setImgFailed] = useState(false)

  if (!imgFailed) {
    return (
      <img
        src={feature.img}
        alt={feature.alt}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`relative z-10 rounded-3xl border border-white/15 shadow-2xl shadow-black/70 object-cover ${
          feature.portrait ? 'w-full max-w-[340px]' : 'w-full'
        }`}
      />
    )
  }

  // Sleek LBC Moto dark-themed app preview fallback when screenshot file is not yet uploaded
  if (feature.mockup === 'explore') {
    return (
      <div className="relative z-10 w-full max-w-[340px] rounded-[2rem] border border-white/15 bg-[#0E131D] p-5 shadow-2xl space-y-4">
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-zinc-400 text-xs">
          <Search className="w-4 h-4 text-[#FECD08]" />
          <span>Search places or voice search...</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-xs font-rajdhani font-bold uppercase">
          {[
            { icon: Fuel, label: 'Petrol' },
            { icon: Utensils, label: 'Restaurants' },
            { icon: Hotel, label: 'Hotels' },
            { icon: Wrench, label: 'Bike Service' }
          ].map((s) => (
            <div key={s.label} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-200">
              <s.icon className="w-4 h-4 text-[#FECD08]" />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <div className="h-36 rounded-2xl bg-gradient-to-br from-[#141E30] via-[#0B101A] to-black border border-white/10 flex flex-col items-center justify-center text-center p-4">
          <MapPin className="w-8 h-8 text-[#FECD08] mb-2" />
          <span className="font-rajdhani font-black text-sm uppercase tracking-wider text-white">Explore Every Road</span>
          <span className="text-[11px] text-zinc-400 mt-0.5">Saved places synced with Google</span>
        </div>
      </div>
    )
  }

  if (feature.mockup === 'navigation') {
    return (
      <div className="relative z-10 w-full max-w-[340px] rounded-[2rem] border border-white/15 bg-[#0E131D] p-5 shadow-2xl space-y-4">
        <div className="p-3.5 rounded-xl bg-[#FECD08] text-slate-950 flex items-center gap-3">
          <Navigation className="w-6 h-6 shrink-0" />
          <div>
            <div className="font-rajdhani font-black text-base leading-none">In 400 m, turn right</div>
            <div className="text-[11px] font-semibold mt-0.5">NH 48 • Live traffic clear</div>
          </div>
        </div>
        <div className="h-44 rounded-2xl bg-gradient-to-br from-[#141E30] via-[#0B101A] to-black border border-white/10 relative overflow-hidden flex items-center justify-center">
          <Route className="w-20 h-20 text-[#FECD08]/70" />
          <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3 py-2 rounded-xl bg-black/80 border border-white/10 text-[11px]">
            <span className="text-[#FECD08] font-rajdhani font-bold uppercase">42 min • 28 km</span>
            <span className="text-zinc-300">North-up HUD</span>
          </div>
        </div>
      </div>
    )
  }

  if (feature.mockup === 'group') {
    return (
      <div className="relative z-10 w-full max-w-[340px] rounded-[2rem] border border-white/15 bg-[#0E131D] p-5 shadow-2xl space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-rajdhani font-black uppercase text-white">
            <Users className="w-4 h-4 text-[#FECD08]" /> Ride Club Live
          </div>
          <QrCode className="w-5 h-5 text-[#FECD08]" />
        </div>
        <div className="space-y-2 text-xs">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
            <span className="text-zinc-200 font-semibold">Refueling Stop</span>
            <span className="text-[10px] font-rajdhani font-bold text-[#FECD08] uppercase">Broadcast</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
            <span className="text-zinc-200 font-semibold">Food Break • 12 km</span>
            <span className="text-[10px] font-rajdhani font-bold text-zinc-400 uppercase">4 Riders</span>
          </div>
          <div className="p-3 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-between">
            <span className="text-red-300 font-bold">SOS / Need Help Alert</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative z-10 w-full rounded-3xl border border-white/15 bg-[#0E131D] p-6 sm:p-8 shadow-2xl">
      <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-[#141E30] via-[#0B101A] to-black border border-white/10 flex flex-col items-center justify-center text-center p-6">
        <Smartphone className="w-10 h-10 text-[#FECD08] mb-3" />
        <div className="font-rajdhani font-black text-2xl sm:text-3xl uppercase text-white tracking-wide">
          MOTO Maps on <span className="text-[#FECD08]">Android Auto</span>
        </div>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-md">
          Full cockpit navigation &amp; live route map right on your motorcycle or car display.
        </p>
      </div>
    </div>
  )
}

export default function MotoMapsPage() {
  const { addToCart } = useCart()
  const [heroFailed, setHeroFailed] = useState(false)
  const [addedPassId, setAddedPassId] = useState(null)

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleAddPassToCart = (plan) => {
    addToCart(
      {
        id: `moto-maps-${plan.id}`,
        dbId: null,
        name: `MOTO Maps Pass — ${plan.name}`,
        price: plan.amount,
        originalPrice: plan.amount,
        image: '/images/moto-maps/hero-feature.webp',
        category: 'MOTO Maps',
        slug: 'moto-maps',
      },
      1,
      `${plan.name} Digital Pass`
    )
    setAddedPassId(plan.id)
    setTimeout(() => {
      setAddedPassId((cur) => (cur === plan.id ? null : cur))
    }, 2400)
  }

  return (
    <div className="relative w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora selection:bg-[#FECD08] selection:text-[#212121] pt-16 sm:pt-20 overflow-x-hidden">
      {/* Subtle Full-Page Road Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={roadBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090D]/80 via-[#07090D]/75 to-[#07090D]/95" />
      </div>

      <main className="relative z-10 flex-1">
        {/* =====================================================================
            HERO
           ===================================================================== */}
        <section className="relative w-full border-b border-white/10 py-14 sm:py-20 lg:py-24 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#FECD08]/10 blur-[150px] pointer-events-none rounded-full" />

          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FECD08]/10 border border-[#FECD08]/30 text-[#FECD08] font-rajdhani font-bold text-xs uppercase tracking-[0.15em]">
                <Compass className="w-3.5 h-3.5" />
                Built for Riders · by LBC MOTO
              </span>

              <h1 className="font-rajdhani font-black text-4xl sm:text-6xl lg:text-[68px] uppercase leading-[0.98] tracking-tight text-white mt-5">
                MOTO Maps.
                <br />
                <span className="text-[#FECD08]">Every road ahead,</span>
                <br />
                made for riders.
              </h1>

              <p className="font-sora text-sm sm:text-base text-zinc-300 leading-relaxed mt-5 max-w-xl">
                Explore, navigate with live traffic, ride together with your group and see your route on Android Auto — all in one app for Android phones.
              </p>

              <div className="flex flex-wrap gap-3 mt-7">
                <button
                  type="button"
                  onClick={() => scrollTo('passes')}
                  className="px-6 py-3.5 rounded-full bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-lg shadow-[#FECD08]/20 cursor-pointer"
                >
                  <span>Get your MOTO Maps pass</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('features')}
                  className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-rajdhani font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>Explore features</span>
                </button>
              </div>

              <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-7 text-xs sm:text-sm text-zinc-300">
                {['Android phones', 'Android Auto', 'Sign in with Google'].map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FECD08] shadow-[0_0_10px_rgba(254,205,8,0.8)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="absolute -inset-4 bg-[#FECD08]/10 blur-3xl rounded-full pointer-events-none" />
              {!heroFailed ? (
                <img
                  src="/images/moto-maps/hero-feature.webp"
                  alt="MOTO Maps — Built for Riders • Android Auto & Group Rides"
                  onError={() => setHeroFailed(true)}
                  className="relative z-10 w-full rounded-3xl border border-white/15 shadow-2xl"
                />
              ) : (
                <div className="relative z-10 w-full aspect-[16/10] rounded-3xl border border-white/15 shadow-2xl overflow-hidden bg-[#0E131D]">
                  <img
                    src={roadBg}
                    alt="MOTO Maps mountain road"
                    className="w-full h-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-end p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-[#FECD08] font-rajdhani font-black text-xs uppercase tracking-[0.2em] mb-1.5">
                      <Navigation className="w-4 h-4" />
                      Android Auto &amp; Group Rides
                    </div>
                    <div className="font-rajdhani font-black text-2xl sm:text-3xl uppercase text-white">
                      MOTO Maps by LBC MOTO
                    </div>
                    <a
                      href="https://youtube.com/shorts/gqlql4J2IIQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-white/10 hover:bg-[#FECD08] text-white hover:text-slate-950 border border-white/20 font-rajdhani font-bold text-xs uppercase tracking-wider transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch Demo Video</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =====================================================================
            FEATURES
           ===================================================================== */}
        <section id="features" className="py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
              <span className="font-rajdhani font-black text-xs uppercase tracking-[0.2em] text-[#FECD08]">
                Features
              </span>
              <h2 className="font-rajdhani font-black text-3xl sm:text-5xl uppercase tracking-tight text-white mt-2">
                Everything you need on the road
              </h2>
              <p className="font-sora text-sm sm:text-base text-zinc-400 mt-3">
                From finding the next petrol stop to keeping your whole ride club in the loop.
              </p>
            </div>

            <div className="space-y-16 sm:space-y-24">
              {FEATURES.map((feat) => (
                <article
                  key={feat.num}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center"
                >
                  <div
                    className={`flex justify-center relative ${
                      feat.reverse ? 'md:order-2' : ''
                    }`}
                  >
                    <div className="absolute w-3/4 h-3/4 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FECD08]/10 blur-3xl pointer-events-none" />
                    <FeatureVisual feature={feat} />
                  </div>

                  <div className={feat.reverse ? 'md:order-1' : ''}>
                    <div className="inline-flex items-center gap-2.5 font-rajdhani font-black text-xs sm:text-sm uppercase tracking-[0.14em] text-[#FECD08]">
                      <span className="w-8 h-8 rounded-lg bg-[#FECD08]/15 border border-[#FECD08]/35 flex items-center justify-center">
                        {feat.num}
                      </span>
                      <span>{feat.kicker}</span>
                    </div>

                    <h3 className="font-rajdhani font-black text-2xl sm:text-4xl uppercase text-white leading-tight mt-4">
                      {feat.title}
                    </h3>

                    <p className="font-sora text-sm sm:text-base text-zinc-300 leading-relaxed mt-3 mb-5">
                      {feat.desc}
                    </p>

                    <ul className="space-y-2.5">
                      {feat.checks.map((c) => (
                        <li key={c} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-200">
                          <span className="w-5 h-5 rounded-full bg-[#FECD08]/15 text-[#FECD08] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>

                    {feat.note && (
                      <p className="mt-5 pl-3.5 border-l-2 border-[#FECD08]/60 text-xs text-zinc-400 leading-relaxed">
                        {feat.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* 3 Extra Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16 sm:mt-24">
              {MORE_FEATURES.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="p-6 sm:p-7 rounded-2xl bg-[#10141D]/90 border border-white/10 hover:border-[#FECD08]/40 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#FECD08]/10 border border-[#FECD08]/30 text-[#FECD08] flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-rajdhani font-black text-xl uppercase text-white tracking-wide">
                      {item.title}
                    </h3>
                    <p className="font-sora text-xs sm:text-sm text-zinc-400 leading-relaxed mt-2">
                      {item.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            PASSES PRICING
           ===================================================================== */}
        <section id="passes" className="py-16 sm:py-24 border-t border-white/10 scroll-mt-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <span className="font-rajdhani font-black text-xs uppercase tracking-[0.2em] text-[#FECD08]">
                Passes
              </span>
              <h2 className="font-rajdhani font-black text-3xl sm:text-5xl uppercase tracking-tight text-white mt-2">
                Get your MOTO Maps pass
              </h2>
              <p className="font-sora text-sm sm:text-base text-zinc-400 mt-3">
                Choose the pass that suits your riding and add it to your cart.
              </p>
              <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-[#FECD08]/10 border border-[#FECD08]/30 text-[#FECD08] text-xs font-sora font-semibold">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>Pass codes will be mailed to the email address provided.</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {PASSES.map((plan) => {
                const isAdded = addedPassId === plan.id
                return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl p-6 sm:p-7 text-center transition-all duration-200 hover:-translate-y-1 ${
                    plan.featured
                      ? 'bg-[#10141D] border-2 border-[#FECD08] shadow-2xl shadow-[#FECD08]/15'
                      : 'bg-[#10141D]/90 border border-white/10 hover:border-[#FECD08]/50'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#FECD08] text-slate-950 font-rajdhani font-black text-[11px] uppercase tracking-wider whitespace-nowrap">
                      {plan.badge}
                    </span>
                  )}

                  <h3 className="font-rajdhani font-black text-2xl uppercase text-white mt-2">
                    {plan.name}
                  </h3>

                  <div className="font-rajdhani font-black text-4xl text-[#FECD08] mt-3 leading-none">
                    {plan.price}
                    {plan.period && (
                      <span className="text-sm font-sora font-medium text-zinc-400 ml-1">
                        {plan.period}
                      </span>
                    )}
                  </div>

                  <p className="font-sora text-xs text-zinc-400 mt-3 min-h-[2.6em] leading-relaxed">
                    {plan.note}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleAddPassToCart(plan)}
                    className={`mt-auto w-full py-3.5 px-4 rounded-full font-rajdhani font-black text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-500 text-white'
                        : plan.featured
                        ? 'bg-[#FECD08] hover:bg-white text-slate-950'
                        : 'bg-white/10 hover:bg-[#FECD08] text-white hover:text-slate-950 border border-white/15'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4 shrink-0" />
                        <span>Add {plan.name}</span>
                      </>
                    )}
                  </button>
                </div>
                )
              })}
            </div>

            <div className="text-center text-xs sm:text-sm text-zinc-400 mt-10 space-y-3">
              <p className="text-zinc-300 font-medium">
                Pass codes will be mailed to the email address provided at checkout.
              </p>
              <p>
                Already have a voucher code? Redeem your pass code in the MOTO Maps app. Questions? Email{' '}
                <a href="mailto:feedback@lbcmoto.com" className="text-[#FECD08] hover:underline font-semibold">
                  feedback@lbcmoto.com
                </a>
                .
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-rajdhani font-bold uppercase tracking-wider">
                <a
                  href="https://youtube.com/shorts/gqlql4J2IIQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-[#FECD08] transition-colors inline-flex items-center gap-1"
                >
                  <Play className="w-3.5 h-3.5 text-[#FECD08]" /> Demo Video
                </a>
                <button
                  type="button"
                  onClick={() => navigateToPath('/privacy-policy')}
                  className="text-zinc-300 hover:text-[#FECD08] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => navigateToPath('/moto-maps-terms')}
                  className="text-zinc-300 hover:text-[#FECD08] transition-colors cursor-pointer"
                >
                  Terms of Use
                </button>
              </div>
              <p className="text-[11px] text-zinc-500">
                Google Maps is a trademark of Google LLC.
              </p>
            </div>
          </div>
        </section>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
