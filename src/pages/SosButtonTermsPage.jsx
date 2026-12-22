import { AlertTriangle, Mail, Phone } from 'lucide-react'
import PolicyLayout from '../components/PolicyLayout'

export default function SosButtonTermsPage({ onNavigateHome }) {
  return (
    <PolicyLayout
      activeTab="sos-terms"
      title="SOS BUTTON"
      highlight="TERMS OF SERVICE"
      subtitle="Terms governing your use of the SOS Button Android app (com.lbc.sosbutton), provided by LBC Moto."
      effectiveDate="15 December 2026"
      breadcrumbLabel="SOS APP TERMS"
      onNavigateHome={onNavigateHome}
    >
      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-white/10 p-5 sm:p-8 shadow-xl space-y-5">
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          These Terms of Service (&quot;<strong className="text-white">Terms</strong>&quot;) govern your use of the <strong className="text-white">SOS Button</strong> Android app
          (package <code className="text-[#FECD08] bg-black/40 px-1.5 py-0.5 rounded">com.lbc.sosbutton</code>) (the &quot;<strong className="text-white">App</strong>&quot;), provided by{' '}
          <strong className="text-white">LBC Moto</strong> (www.lbcmoto.com), Venkataswamy Reddy Building, 94/14, Annasandrapalya Main Rd,
          Annasandrapalya Extension, Vinayaka Nagar, HAL, Bengaluru, Karnataka, 560017, India (&quot;LBC Moto&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;). Please read them carefully.
        </p>

        <div className="p-4 rounded-xl bg-[#FECD08]/10 border border-[#FECD08]/30 flex items-start gap-3 text-xs sm:text-sm text-zinc-200 leading-relaxed">
          <AlertTriangle className="w-5 h-5 text-[#FECD08] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#FECD08]">Important:</strong> SOS Button is a convenience tool. It is <strong className="text-white">not</strong> an emergency service and does <strong className="text-white">not</strong> replace calling emergency services. In an emergency, call <strong className="text-[#FECD08]">112</strong> (India) or your local emergency number immediately.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-white/10 p-5 sm:p-8 shadow-xl divide-y divide-white/10">
        <section className="py-5 first:pt-0">
          <h2 className="font-rajdhani font-black text-lg sm:text-xl uppercase text-white flex items-center gap-2.5 mb-2">
            <span className="w-7 h-7 rounded-lg bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08] text-xs font-black flex items-center justify-center shrink-0">1</span>
            Acceptance of these Terms
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed sm:pl-9">
            By downloading, installing or using the App, you agree to these Terms and to our Privacy Policy. If you do not agree, do not use the App and uninstall it.
          </p>
        </section>

        <section className="py-5">
          <h2 className="font-rajdhani font-black text-lg sm:text-xl uppercase text-white flex items-center gap-2.5 mb-2">
            <span className="w-7 h-7 rounded-lg bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08] text-xs font-black flex items-center justify-center shrink-0">2</span>
            Eligibility
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed sm:pl-9">
            You must be at least 18 years old, or the age of majority where you live, to use the App. If you are younger, you may use the App only with the involvement and consent of a parent or legal guardian, who accepts these Terms on your behalf. You must be legally able to enter into a binding agreement and not barred from using the App under applicable law.
          </p>
        </section>

        <section className="py-5">
          <h2 className="font-rajdhani font-black text-lg sm:text-xl uppercase text-white flex items-center gap-2.5 mb-2">
            <span className="w-7 h-7 rounded-lg bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08] text-xs font-black flex items-center justify-center shrink-0">3</span>
            What the App does
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed sm:pl-9">
            <p>The App helps you alert people you trust when you need help. In particular, it lets you:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="text-white">Save emergency contacts</strong>, either by typing them in or by choosing them from your phone&apos;s contacts (with your permission).</li>
              <li><strong className="text-white">Trigger an SOS</strong> by pressing your phone&apos;s power button 5 times, using the home-screen widget, or tapping the SOS button in the App.</li>
              <li><strong className="text-white">Cancel a false trigger</strong> during a countdown screen shown before any alert is sent.</li>
              <li><strong className="text-white">Send an alert</strong> containing your GPS location (as a Google Maps link) to your emergency contacts by SMS from your phone, and optionally via WhatsApp. WhatsApp sending uses an Android Accessibility Service that opens WhatsApp and automatically taps its send button on your behalf.</li>
              <li><strong className="text-white">Stay protected in the background:</strong> while protection is switched on, the App runs a foreground location service and shows a persistent notification.</li>
              <li><strong className="text-white">AI Crash Detection (PRO):</strong> if you buy the PRO upgrade, the App can use your phone&apos;s accelerometer to detect high G-force impacts and start the SOS countdown automatically.</li>
            </ul>
            <p>
              To work, the App asks for permissions including location (precise, approximate and foreground-service location), sending SMS, reading contacts, notifications, full-screen alerts, display over other apps, high-sampling-rate sensors and an accessibility service. You can refuse or withdraw any permission in your phone settings, but some features will then stop working.
            </p>
          </div>
        </section>

        <section className="py-5">
          <h2 className="font-rajdhani font-black text-lg sm:text-xl uppercase text-white flex items-center gap-2.5 mb-2">
            <span className="w-7 h-7 rounded-lg bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08] text-xs font-black flex items-center justify-center shrink-0">4</span>
            Not a replacement for emergency services
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed sm:pl-9">
            The App does <strong className="text-white">not</strong> contact the police, ambulance, fire service or any other emergency service, and we do not monitor alerts or respond to them. Your contacts may not see or act on an alert. <strong className="text-white">Always call 112 in India, or your local emergency number, if you or someone else is in danger.</strong> Do not rely on the App as your only means of getting help.
          </p>
        </section>

        <section className="py-5 last:pb-0">
          <h2 className="font-rajdhani font-black text-lg sm:text-xl uppercase text-white flex items-center gap-2.5 mb-2">
            <span className="w-7 h-7 rounded-lg bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08] text-xs font-black flex items-center justify-center shrink-0">5</span>
            No guarantee of delivery, timing or accuracy
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed sm:pl-9">
            We work hard to make the App reliable, but we <strong className="text-white">cannot guarantee</strong> that an alert will be sent, delivered, received, read or acted upon, or that it will arrive on time or show an accurate location. Things outside our control that can affect the App include mobile network coverage, SMS balance/plan limits, GPS availability, phone battery/power-saving modes, and third-party app changes (such as WhatsApp updates).
          </p>
        </section>
      </div>

      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-[#FECD08]/30 p-5 sm:p-8 shadow-xl">
        <h2 className="font-rajdhani font-black text-xl uppercase text-white mb-4">6. Contact Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-rajdhani font-bold uppercase text-zinc-400 mb-1">
              <Mail className="w-3.5 h-3.5 text-[#FECD08]" /> Support Email
            </div>
            <a href="mailto:support@lbcmoto.com" className="text-[#FECD08] font-semibold hover:underline break-all">
              support@lbcmoto.com
            </a>
          </div>
          <div className="p-4 rounded-xl bg-black/40 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-rajdhani font-bold uppercase text-zinc-400 mb-1">
              <Phone className="w-3.5 h-3.5 text-[#FECD08]" /> Phone / WhatsApp
            </div>
            <span className="text-white font-semibold">+91-9113267548</span>
          </div>
        </div>
      </div>
    </PolicyLayout>
  )
}
