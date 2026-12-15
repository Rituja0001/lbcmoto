export default function SosButtonTermsPage() {
  return (
    <div className="w-full min-h-screen bg-[#07090D] text-white pt-28 pb-20 px-4 sm:px-8 font-sora">
      <div className="max-w-4xl mx-auto bg-[#10141D] border border-white/10 rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="border-b border-white/10 pb-6">
          <p className="text-xs font-rajdhani font-black uppercase tracking-widest text-[#FECD08] mb-2">
            Legal &amp; App Terms
          </p>
          <h1 className="font-rajdhani font-black text-3xl sm:text-4xl uppercase tracking-wide text-white">
            SOS Button – Terms of Service
          </h1>
          <p className="text-xs text-zinc-400 mt-2">Effective date: 15 December 2026</p>
        </div>

        <p className="text-sm text-zinc-300 leading-relaxed">
          These Terms of Service (&quot;<strong>Terms</strong>&quot;) govern your use of the <strong>SOS Button</strong> Android app
          (package <code className="text-[#FECD08]">com.lbc.sosbutton</code>) (the &quot;<strong>App</strong>&quot;), provided by{" "}
          <strong>LBC Moto</strong> (www.lbcmoto.com), Venkataswamy Reddy Building, 94/14, Annasandrapalya Main Rd,
          Annasandrapalya Extension, Vinayaka Nagar, HAL, Bengaluru, Karnataka, 560017, India (&quot;<strong>LBC Moto</strong>&quot;,
          &quot;<strong>we</strong>&quot;, &quot;<strong>us</strong>&quot; or &quot;<strong>our</strong>&quot;). Please read them carefully.
        </p>

        <div className="p-4 rounded-2xl bg-[#FECD08]/10 border border-[#FECD08]/30 text-sm text-zinc-200 leading-relaxed">
          <strong className="text-[#FECD08]">Important:</strong> SOS Button is a convenience tool. It is{" "}
          <strong>not</strong> an emergency service and does <strong>not</strong> replace calling emergency services. In an
          emergency, call <strong>112</strong> (India) or your local emergency number immediately.
        </div>

        <section className="space-y-2">
          <h2 className="font-rajdhani font-black text-xl uppercase text-[#FECD08]">1. Acceptance of these Terms</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            By downloading, installing or using the App, you agree to these Terms and to our Privacy Policy. If you do not
            agree, do not use the App and uninstall it.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-rajdhani font-black text-xl uppercase text-[#FECD08]">2. Eligibility</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            You must be at least 18 years old, or the age of majority where you live, to use the App. If you are younger,
            you may use the App only with the involvement and consent of a parent or legal guardian, who accepts these Terms
            on your behalf. You must be legally able to enter into a binding agreement and not barred from using the App under
            applicable law.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-rajdhani font-black text-xl uppercase text-[#FECD08]">3. What the App does</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            The App helps you alert people you trust when you need help. In particular, it lets you:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-zinc-300">
            <li><strong>Save emergency contacts</strong>, either by typing them in or by choosing them from your phone&apos;s contacts (with your permission).</li>
            <li><strong>Trigger an SOS</strong> by pressing your phone&apos;s power button 5 times, using the home-screen widget, or tapping the SOS button in the App.</li>
            <li><strong>Cancel a false trigger</strong> during a countdown screen shown before any alert is sent.</li>
            <li><strong>Send an alert</strong> containing your GPS location (as a Google Maps link) to your emergency contacts by SMS from your phone, and optionally via WhatsApp. WhatsApp sending uses an Android Accessibility Service that opens WhatsApp and automatically taps its send button on your behalf.</li>
            <li><strong>Stay protected in the background:</strong> while protection is switched on, the App runs a foreground location service and shows a persistent notification.</li>
            <li><strong>AI Crash Detection (PRO):</strong> if you buy the PRO upgrade, the App can use your phone&apos;s accelerometer to detect high G-force impacts and start the SOS countdown automatically.</li>
          </ul>
          <p className="text-sm text-zinc-300 leading-relaxed">
            To work, the App asks for permissions including location (precise, approximate and foreground-service location),
            sending SMS, reading contacts, notifications, full-screen alerts, display over other apps, high-sampling-rate
            sensors and an accessibility service. You can refuse or withdraw any permission in your phone settings, but some
            features will then stop working.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-rajdhani font-black text-xl uppercase text-[#FECD08]">4. Not a replacement for emergency services</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            The App does <strong>not</strong> contact the police, ambulance, fire service or any other emergency service, and
            we do not monitor alerts or respond to them. Your contacts may not see or act on an alert.{" "}
            <strong>Always call 112 in India, or your local emergency number, if you or someone else is in danger.</strong> Do
            not rely on the App as your only means of getting help.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-rajdhani font-black text-xl uppercase text-[#FECD08]">5. No guarantee of delivery, timing or accuracy</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            We work hard to make the App reliable, but we <strong>cannot guarantee</strong> that an alert will be sent,
            delivered, received, read or acted upon, or that it will arrive on time or show an accurate location. Things
            outside our control that can affect the App include mobile network coverage, SMS balance/plan limits, GPS
            availability, phone battery/power-saving modes, and third-party app changes (such as WhatsApp updates).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-rajdhani font-black text-xl uppercase text-[#FECD08]">6. Contact Us</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            For questions regarding these Terms, contact us at{" "}
            <a href="mailto:support@lbcmoto.com" className="text-[#FECD08] hover:underline">support@lbcmoto.com</a> or{" "}
            <span className="text-white">+91-9113267548</span>.
          </p>
        </section>
      </div>
    </div>
  )
}
