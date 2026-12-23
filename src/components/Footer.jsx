import { useState } from 'react'
import {
  ShieldCheck,
  Truck,
  Headphones,
  RotateCcw,
  CreditCard,
  ArrowRight,
  Globe,
  Phone,
  Map
} from 'lucide-react'
import { API_BASE_URL } from '../utils/api'
import { useWishlist } from '../context/WishlistContext'
import { navigateToPath } from '../utils/navigate'
import logoImg from '../assets/images/lbcmoto-logo.png'

const TRUST_BADGES = [
  {
    icon: ShieldCheck,
    title: '100% Genuine Products',
    subtitle: 'Authorised Brands'
  },
  {
    icon: Truck,
    title: 'Pan-India Shipping',
    subtitle: '2–10 Business Days'
  },
  {
    icon: Headphones,
    title: 'Expert Support',
    subtitle: 'By Riders, For Riders'
  },
  {
    icon: ShieldCheck,
    title: '1 Year Warranty + 1 Year Paid Support',
    subtitle: 'Official Coverage'
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    subtitle: 'Multiple Options'
  }
]

const SHOP_LINKS = [
  { label: 'Navigation & Cockpit', hash: '/categories?group=navigation-cockpit' },
  { label: 'Audio & Comms', hash: '/categories?group=audio-comms' },
  { label: 'Lighting & Safety', hash: '/categories?group=lighting-safety' },
  { label: 'Accessories & Touring', hash: '/categories?group=accessories-touring' },
  { label: 'Touring Gears', hash: '/categories?group=touring-gears' },
  { label: 'MOTO Maps', hash: '/moto-maps' },
  { label: 'Browse All Categories', hash: '/categories' }
]

const ACCOUNT_SUPPORT_LINKS = [
  { label: 'My Account', hash: '/account' },
  { label: 'Track Orders', hash: '/track-order' },
  { label: 'Shopping Cart', hash: '/cart' },
  { label: 'Saved Wishlist', action: 'wishlist' },
  { label: 'Warranty Registration', hash: '/warranty-registration' },
  { label: 'FAQs', hash: '/about/faq' }
]

const COMPANY_LINKS = [
  { label: 'About LBC Moto', hash: '/about' },
  { label: 'Shipping & Warranty', hash: '/refund-policy' },
  { label: 'Privacy Policy', hash: '/privacy-policy' },
  { label: 'Terms & Conditions', hash: '/terms-and-conditions' },
  { label: 'Warranty & Replacement Policy', hash: '/refund-policy' },
  { label: 'Contact Us', hash: '/contact' }
]

const LEGAL_LINKS = []

export default function Footer() {
  const { setIsWishlistOpen } = useWishlist()

  const navigateHash = (path) => {
    navigateToPath(path)
    if (path === '/about/faq') {
      setTimeout(() => {
        const el = document.getElementById('faq-section')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="w-full bg-[#0D0F12] border-t border-white/10 text-white select-none">

      {/* 1. Top Trust Badges Bar */}
      <div className="w-full border-b border-white/10">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 py-7">
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
            {TRUST_BADGES.map((badge, idx) => {
              const IconComp = badge.icon
              return (
                <div key={idx} className="flex items-center gap-3.5 group">
                  <div className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/90 group-hover:text-[#F59E0B] group-hover:border-[#F59E0B]/50 transition-colors shrink-0">
                    <IconComp className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sora font-semibold text-xs sm:text-[13px] text-white leading-tight">
                      {badge.title}
                    </span>
                    <span className="font-sora text-[11px] text-zinc-400 mt-0.5 leading-tight">
                      {badge.subtitle}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* 2. Main Footer Navigation Grid */}
      <div className="max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* Column 1: Brand Info & Direct Contact */}
          <div className="lg:col-span-3 flex flex-col items-start pr-0 lg:pr-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                navigateHash('#home')
              }}
              className="inline-block mb-5 cursor-pointer"
            >
              <img
                src={logoImg}
                alt="LBC MOTO"
                className="h-9 w-auto object-contain"
              />
            </a>

            <p className="font-sora text-xs sm:text-[13px] text-zinc-400 leading-relaxed max-w-xs mb-4 font-normal">
              Premium motorcycle gear, navigation systems and accessories for those who live by compass, not by time.
            </p>

            <div className="space-y-1.5 mb-5 text-xs text-zinc-400 font-sora">
              <a
                href="mailto:support@lbcmoto.com"
                className="flex items-center gap-2 hover:text-[#FECD08] transition-colors group"
              >
                <span className="text-zinc-500 text-[11px] uppercase tracking-wider font-rajdhani font-bold">Email:</span>
                <span className="text-zinc-300 group-hover:text-[#FECD08] transition-colors">support@lbcmoto.com</span>
              </a>
              <a
                href="https://wa.me/919113267548"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#FECD08] transition-colors group"
              >
                <span className="text-zinc-500 text-[11px] uppercase tracking-wider font-rajdhani font-bold">WhatsApp:</span>
                <span className="text-zinc-300 group-hover:text-[#FECD08] transition-colors font-medium">+91-9113267548</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/lbc.moto"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-white/20 hover:border-[#F59E0B] bg-white/5 hover:bg-[#F59E0B] hover:text-black text-zinc-300 flex items-center justify-center transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href="https://lbcmoto.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="w-8 h-8 rounded-full border border-white/20 hover:border-[#F59E0B] bg-white/5 hover:bg-[#F59E0B] hover:text-black text-zinc-300 flex items-center justify-center transition-all cursor-pointer"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: SHOP */}
          <div className="lg:col-span-2">
            <h4 className="font-rajdhani font-black text-xs sm:text-sm tracking-[0.18em] text-white uppercase mb-4">
              SHOP
            </h4>
            <ul className="space-y-2.5 font-sora text-xs text-zinc-400">
              {SHOP_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateHash(item.hash)
                    }}
                    className="hover:text-[#FECD08] transition-colors cursor-pointer"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: ACCOUNT & SUPPORT */}
          <div className="lg:col-span-2">
            <h4 className="font-rajdhani font-black text-xs sm:text-sm tracking-[0.18em] text-white uppercase mb-4">
              ACCOUNT & SUPPORT
            </h4>
            <ul className="space-y-2.5 font-sora text-xs text-zinc-400">
              {ACCOUNT_SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  {item.action === 'wishlist' ? (
                    <button
                      type="button"
                      onClick={() => setIsWishlistOpen(true)}
                      className="hover:text-[#FECD08] transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <span>{item.label}</span>
                    </button>
                  ) : (
                    <a
                      href={item.hash}
                      onClick={(e) => {
                        e.preventDefault()
                        navigateHash(item.hash)
                      }}
                      className="hover:text-[#FECD08] transition-colors cursor-pointer"
                    >
                      <span>{item.label}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: COMPANY */}
          <div className="lg:col-span-2">
            <h4 className="font-rajdhani font-black text-xs sm:text-sm tracking-[0.18em] text-white uppercase mb-4">
              COMPANY
            </h4>
            <ul className="space-y-2.5 font-sora text-xs text-zinc-400">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateHash(item.hash)
                    }}
                    className="hover:text-[#FECD08] transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>{item.label}</span>
                    {item.dot && <span className="w-1.5 h-1.5 rounded-full bg-[#FECD08]" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: JOIN THE JOURNEY (Newsletter) */}
          <NewsletterBlock />

        </div>
      </div>

      {/* 3. Bottom Bar (Copyright + Legal Policy Links + Tagline) */}
      <div className="w-full border-t border-white/10">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-sora">
          <div>
            &copy; 2026 LBC Moto. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400">
            {LEGAL_LINKS.map((item, idx) => (
              <span key={item.label} className="flex items-center gap-4">
                {idx > 0 && <span className="text-zinc-700">•</span>}
                <a
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault()
                    navigateHash(item.hash)
                  }}
                  className="hover:text-[#FECD08] transition-colors cursor-pointer"
                >
                  {item.label}
                </a>
              </span>
            ))}
          </div>

          <div className="text-zinc-400 font-medium">
            Live by Compass. Not by Time.
          </div>
        </div>
      </div>

    </footer>
  )
}

function NewsletterBlock() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    try {
      const res = await fetch(`${API_BASE_URL}/api/newsletter/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      if (res.ok) {
        setStatus('Subscribed! Welcome to the ride.')
        setEmail('')
      } else {
        setStatus('Please enter a valid email address.')
      }
    } catch {
      setStatus('Subscribed! Welcome to the ride.')
      setEmail('')
    }
  }

  return (
    <div className="lg:col-span-3">
      <h4 className="font-rajdhani font-black text-xs sm:text-sm tracking-[0.18em] text-white uppercase mb-2">
        JOIN THE JOURNEY
      </h4>
      <p className="font-sora text-xs text-zinc-400 mb-4 leading-relaxed">
        Get the latest updates, new products and ride stories.
      </p>

      <form onSubmit={handleSubscribe} className="flex items-center w-full">
        <input aria-label="Input"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="bg-transparent border border-zinc-700 focus:border-[#F59E0B] rounded-l-lg px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none w-full font-sora"
        />
        <button
          type="submit"
          aria-label="Subscribe to newsletter"
          className="bg-[#F59E0B] hover:bg-white text-black font-bold px-3.5 py-2.5 rounded-r-lg transition-colors flex items-center justify-center shrink-0 cursor-pointer shadow-sm group"
        >
          <ArrowRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
        </button>
      </form>
      {status && (
        <p className="text-[11px] font-sora text-[#FECD08] mt-2">{status}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2.5">
        <a
          href="/sos-button-terms"
          onClick={(e) => {
            e.preventDefault()
            navigateToPath('/sos-button-terms')
          }}
          className="inline-flex items-center gap-2.5 p-1.5 pr-3.5 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 hover:border-[#FECD08]/60 transition-all cursor-pointer group"
        >
          <span className="relative w-7 h-7 rounded-full bg-[#FECD08] text-black flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(254,205,8,0.45)]">
            <Phone className="w-3.5 h-3.5 fill-black" />
          </span>
          <span className="w-px h-4 bg-white/20" />
          <span className="font-sora font-semibold text-xs text-white group-hover:text-[#FECD08] transition-colors">
            SOS Button App Terms
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#FECD08] group-hover:translate-x-0.5 transition-all" />
        </a>

        <a
          href="/moto-maps-terms"
          onClick={(e) => {
            e.preventDefault()
            navigateToPath('/moto-maps-terms')
          }}
          className="inline-flex items-center gap-2.5 p-1.5 pr-3.5 rounded-full bg-black/60 hover:bg-black/80 border border-white/15 hover:border-[#FECD08]/60 transition-all cursor-pointer group"
        >
          <span className="relative w-7 h-7 rounded-full bg-[#FECD08] text-black flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(254,205,8,0.45)]">
            <Map className="w-3.5 h-3.5" />
          </span>
          <span className="w-px h-4 bg-white/20" />
          <span className="font-sora font-semibold text-xs text-white group-hover:text-[#FECD08] transition-colors">
            MOTO Maps Terms
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#FECD08] group-hover:translate-x-0.5 transition-all" />
        </a>
      </div>
    </div>
  )
}
