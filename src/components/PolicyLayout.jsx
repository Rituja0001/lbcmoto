import { Compass, ChevronRight, Lock, FileText, RotateCcw, Phone, Map } from 'lucide-react'
import Footer from './Footer'
import { navigateToPath } from '../utils/navigate'
import heroBg from '../assets/images/hero-banner.webp'
import roadBg from '../assets/images/category-road-bg.webp'

const POLICY_TABS = [
  { id: 'privacy', label: 'Privacy Policy', path: '/privacy-policy', icon: Lock },
  { id: 'terms', label: 'Terms & Conditions', path: '/terms-and-conditions', icon: FileText },
  { id: 'refund', label: 'Return & Warranty', path: '/refund-policy', icon: RotateCcw },
  { id: 'sos-terms', label: 'SOS App Terms', path: '/sos-button-terms', icon: Phone },
  { id: 'moto-maps-terms', label: 'MOTO Maps Terms', path: '/moto-maps-terms', icon: Map }
]

export default function PolicyLayout({
  activeTab,
  title,
  highlight,
  subtitle,
  effectiveDate,
  breadcrumbLabel,
  onNavigateHome,
  children
}) {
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

      {/* Hero Banner */}
      <section className="relative z-10 w-full min-h-[220px] sm:min-h-[260px] flex items-center bg-black/75 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={heroBg}
            alt="LBC Moto Legal"
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090D]/95 via-[#07090D]/75 to-[#07090D]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-black/30" />
        </div>

        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#FECD08]/12 blur-[120px] pointer-events-none rounded-full" />

        <div className="relative z-10 w-full max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 py-8 sm:py-10">
          {/* Responsive Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] font-rajdhani font-bold tracking-wider uppercase text-zinc-300 mb-3 sm:mb-4"
          >
            <button
              type="button"
              onClick={() => (onNavigateHome ? onNavigateHome() : navigateToPath('/'))}
              className="hover:text-[#FECD08] transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0"
            >
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FECD08]" />
              <span>HOME</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span className="text-zinc-400 shrink-0">POLICIES</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span className="text-[#FECD08]">{breadcrumbLabel}</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black uppercase leading-[0.95] tracking-tight mb-3 font-rajdhani text-white">
              {title} <span className="text-[#FECD08]">{highlight}</span>
            </h1>

            <p className="font-sora text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            {effectiveDate && (
              <span className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-rajdhani font-bold tracking-wider uppercase text-zinc-300">
                Effective Date: <span className="text-[#FECD08]">{effectiveDate}</span>
              </span>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FECD08] via-[#FECD08]/40 to-transparent z-20" />
      </section>

      {/* Quick Policy Navigation Tabs */}
      <div className="relative z-10 w-full border-b border-white/10 bg-[#0A0D13]/90 backdrop-blur-md">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 py-3">
          <div className="flex flex-wrap gap-2">
            {POLICY_TABS.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    navigateToPath(tab.path)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full font-rajdhani font-bold text-[11px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#FECD08] text-slate-950 shadow-md shadow-[#FECD08]/20'
                      : 'bg-white/5 text-zinc-300 border border-white/10 hover:border-[#FECD08]/50 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 py-8 sm:py-12 lg:py-14">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {children}
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
