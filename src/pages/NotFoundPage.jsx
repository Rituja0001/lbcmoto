import { Compass, ArrowRight, Home } from 'lucide-react'
import Footer from '../components/Footer'
import roadBg from '../assets/images/category-road-bg.webp'

export default function NotFoundPage({ onNavigateHome, onNavigateCategories }) {
  return (
    <div className="relative w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora pt-16 sm:pt-20 overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={roadBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090D]/80 via-[#07090D]/75 to-[#07090D]/95" />
      </div>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-20 text-center">
        <div className="max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-[#FECD08]/10 border border-[#FECD08]/30 text-[#FECD08] flex items-center justify-center mx-auto mb-6">
            <Compass className="w-8 h-8" />
          </div>

          <p className="font-rajdhani font-black text-7xl sm:text-8xl leading-none text-[#FECD08] tracking-tight">
            404
          </p>
          <h1 className="font-rajdhani font-black text-2xl sm:text-4xl uppercase tracking-wide text-white mt-3">
            Off the Route — Page Not Found
          </h1>
          <p className="font-sora text-xs sm:text-sm text-zinc-400 mt-3 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get you back on track.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <button
              type="button"
              onClick={onNavigateHome}
              className="px-6 py-3 rounded-xl bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <button
              type="button"
              onClick={onNavigateCategories}
              className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-rajdhani font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Browse Gear</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
