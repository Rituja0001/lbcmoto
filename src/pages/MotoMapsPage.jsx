import { Compass, ChevronRight, Map, Navigation, Route, MessageCircle, ArrowRight } from 'lucide-react'
import Footer from '../components/Footer'
import roadBg from '../assets/images/category-road-bg.webp'

export default function MotoMapsPage({ onNavigateHome, onNavigateCategories, onNavigateCollection }) {
  const highlights = [
    {
      icon: Route,
      title: 'Curated Touring Routes',
      desc: 'Hand-picked motorcycle routes across Himalayas, Western Ghats, Rajasthan & coastal highways.'
    },
    {
      icon: Navigation,
      title: 'Offline GPX & Nav Packs',
      desc: 'Plug-and-play route files ready for LBC MOTO, Carpuride, Aoocci & smartphone navigation screens.'
    },
    {
      icon: Map,
      title: 'Fuel, Stay & Trail Notes',
      desc: 'Essential pit stops, altitude advisories, road conditions & emergency checkpoints mapped by riders.'
    }
  ]

  return (
    <div className="relative w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora selection:bg-[#FECD08] selection:text-[#212121] pt-16 sm:pt-20 overflow-x-hidden">
      {/* Subtle Full-Page Moody Road Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={roadBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090D]/80 via-[#07090D]/70 to-[#07090D]/95" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 w-full border-b border-white/10 py-10 sm:py-16 lg:py-20">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-1.5 gap-y-1 sm:gap-x-2 text-[10px] sm:text-xs font-rajdhani font-bold tracking-wider uppercase text-zinc-400 mb-4"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#FECD08] transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              <Compass className="w-3.5 h-3.5 text-[#FECD08]" />
              <span>HOME</span>
            </button>
            <ChevronRight className="w-3 h-3 text-zinc-600" />
            <button
              type="button"
              onClick={onNavigateCategories}
              className="hover:text-[#FECD08] transition-colors cursor-pointer"
            >
              TOURING GEARS
            </button>
            <ChevronRight className="w-3 h-3 text-zinc-600" />
            <span className="text-[#FECD08]">MOTO MAPS</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FECD08]/10 border border-[#FECD08]/30 text-[#FECD08] font-rajdhani font-bold text-xs uppercase tracking-widest mb-4">
              <Map className="w-3.5 h-3.5" />
              Coming Soon • Rider Route Library
            </span>

            <h1 className="font-rajdhani font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-white">
              MOTO <span className="text-[#FECD08]">MAPS</span>
            </h1>

            <p className="font-sora text-sm sm:text-base text-zinc-300 leading-relaxed mt-4 max-w-2xl">
              Your dedicated motorcycle route hub by LBC Moto. Detailed maps, curated adventure loops, and downloadable GPX packs are being prepared and will be published here shortly.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <button
                type="button"
                onClick={() => onNavigateCollection && onNavigateCollection('lbc-moto-navigation-radar')}
                className="px-6 py-3 rounded-xl bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer shadow-lg shadow-[#FECD08]/15"
              >
                <span>Explore Navigation Gear</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/919113267548?text=${encodeURIComponent('Hi LBC Moto, please share updates on MOTO Maps & touring routes!')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-rajdhani font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FECD08]" />
                <span>Get Notified on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Preview Grid */}
      <main className="relative z-10 flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#10141D]/85 backdrop-blur-sm border border-white/10 hover:border-[#FECD08]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FECD08]/10 border border-[#FECD08]/25 text-[#FECD08] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-rajdhani font-black text-xl uppercase text-white tracking-wide">
                  {item.title}
                </h2>
                <p className="font-sora text-xs sm:text-sm text-zinc-400 leading-relaxed mt-2">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Ready-for-content Placeholder Banner */}
        <div className="mt-10 p-6 sm:p-10 rounded-2xl bg-[#10141D]/80 backdrop-blur-sm border border-dashed border-[#FECD08]/35 text-center">
          <p className="font-rajdhani font-black text-lg sm:text-2xl uppercase text-white tracking-wide">
            Route Maps & Content <span className="text-[#FECD08]">Launching Soon</span>
          </p>
          <p className="font-sora text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto mt-2 leading-relaxed">
            Detailed route guides, interactive map embeds, and downloadable navigation files will appear in this section once finalized.
          </p>
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
