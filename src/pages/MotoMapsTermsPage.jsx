import { AlertTriangle, ShieldCheck, Mail, Globe, MapPin } from 'lucide-react'
import PolicyLayout from '../components/PolicyLayout'

const TERMS_SECTIONS = [
  {
    num: '1',
    title: 'Eligibility',
    content: (
      <p>
        You must be at least 18 years old, or the age of majority where you live, and hold any licence required to ride or drive. You are responsible for following all traffic laws while using the App.
      </p>
    )
  },
  {
    num: '2',
    title: 'Ride safety (important)',
    highlight: true,
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li>Keep your attention on the road. Do not look at, touch or set up the App while riding or driving. Set routes before you start, or stop safely first.</li>
        <li>Routes, turn instructions, traffic, speed information, place details and arrival times come from third-party data and may be wrong, out of date or unsuitable for motorcycles. Road closures, construction, weather and local rules can change at any time.</li>
        <li>Always obey road signs, traffic signals, police directions and actual road conditions over the App&apos;s instructions.</li>
        <li>The App&apos;s &quot;Need help / SOS&quot; status only shows an alert to members of your group ride. It <strong className="text-white">does not contact emergency services</strong>. In an emergency, call your local emergency number (<strong className="text-[#FECD08]">112</strong> in India).</li>
        <li>You use the App at your own risk.</li>
      </ul>
    )
  },
  {
    num: '3',
    title: 'Your account',
    content: (
      <p>
        You can use some features as a guest. Group rides, saved-place sync and passes require signing in with Google. Keep your account secure; you are responsible for activity on it. You can delete your account at any time in <strong className="text-white">Settings &gt; Account &gt; Delete account</strong>.
      </p>
    )
  },
  {
    num: '4',
    title: 'Group rides',
    content: (
      <p>
        When you join or create a group ride, your live location, name, photo and ride status are shared with that group&apos;s members. Only share group codes or QR codes with people you trust. You are responsible for the content and statuses you share and for your conduct towards other riders. We may remove users or groups that misuse the feature.
      </p>
    )
  },
  {
    num: '5',
    title: 'Passes, subscriptions and vouchers',
    content: (
      <div className="space-y-3">
        <p><strong className="text-white">a) Free features and trial.</strong> Some features are free. Premium features may need an active pass. A free trial, where offered, is limited to one per person and device; abuse of trials may lead to the pass being removed.</p>
        <p><strong className="text-white">b) Google Play subscriptions.</strong> Subscriptions bought in the App are billed through your Google Play account and renew automatically until cancelled. You can cancel anytime in Google Play &gt; Payments &amp; subscriptions; access continues until the end of the paid period. Refunds for Play purchases follow Google Play&apos;s refund policy.</p>
        <p><strong className="text-white">c) Voucher passes.</strong> Voucher codes (1 month, 3 months, 6 months or 1 year) are bought from LBC Moto or authorised dealers outside the App. Each code can be redeemed once, on one account. A pass starts when the code is redeemed and ends after its stated duration. Redeemed codes cannot be refunded, transferred or exchanged for cash, except where required by law. Codes obtained through fraud, theft or unauthorised resale may be cancelled without notice.</p>
        <p><strong className="text-white">d) Changes.</strong> We may change features, plan prices or what is included in a pass. Price changes will not affect a pass or subscription period you have already paid for.</p>
      </div>
    )
  },
  {
    num: '6',
    title: 'Acceptable use',
    content: (
      <>
        <p className="mb-2">You agree not to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>use the App for any unlawful purpose, or to stalk, track or harass anyone;</li>
          <li>share another person&apos;s location without their consent;</li>
          <li>copy, modify, reverse engineer, decompile or resell the App, except where the law allows;</li>
          <li>tamper with, bypass or abuse passes, trials, voucher codes or our servers and database;</li>
          <li>scrape or extract map or place data from the App;</li>
          <li>interfere with the App&apos;s security or other users&apos; use of it.</li>
        </ul>
      </>
    )
  },
  {
    num: '7',
    title: 'Third-party services',
    content: (
      <p>
        The App uses Google Maps Platform, Google Firebase, Google Play services, Google Play Billing and Android Auto. Your use of map and place features is also subject to the{' '}
        <a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer" className="text-[#FECD08] hover:underline break-all">
          Google Maps/Google Earth Additional Terms of Service
        </a>{' '}
        and{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#FECD08] hover:underline break-all">
          Google&apos;s Privacy Policy
        </a>
        . We are not responsible for third-party services, data or outages.
      </p>
    )
  },
  {
    num: '8',
    title: 'Intellectual property',
    content: (
      <p>
        The App, its design, code, logos and the MOTO Maps and LBC Moto names belong to LBC Moto or its licensors. We grant you a personal, non-exclusive, non-transferable, revocable licence to use the App on devices you own or control, under these Terms. Map data and imagery belong to their respective providers.
      </p>
    )
  },
  {
    num: '9',
    title: 'Updates and availability',
    content: (
      <p>
        We may update, change, suspend or discontinue the App or any feature at any time. Some features need an internet connection, GPS and a compatible device or car. We do not guarantee that the App will be uninterrupted, error-free or available everywhere.
      </p>
    )
  },
  {
    num: '10',
    title: 'Disclaimer',
    content: (
      <p>
        The App is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind, express or implied, including accuracy of routes, traffic or locations, fitness for a particular purpose and non-infringement, to the fullest extent permitted by law.
      </p>
    )
  },
  {
    num: '11',
    title: 'Limitation of liability',
    content: (
      <p>
        To the fullest extent permitted by law, LBC Moto will not be liable for any indirect, incidental, special or consequential damages, or for any accident, injury, death, vehicle damage, traffic fine, loss of data or delay arising from use of, or reliance on, the App. Our total liability for any claim related to the App is limited to the amount you paid us for the App in the 12 months before the claim, or INR 1,000, whichever is higher. Nothing in these Terms limits liability that cannot be limited under applicable law.
      </p>
    )
  },
  {
    num: '12',
    title: 'Indemnity',
    content: (
      <p>
        You agree to indemnify LBC Moto against claims, losses and expenses arising from your breach of these Terms, your misuse of the App or your violation of any law or third-party rights.
      </p>
    )
  },
  {
    num: '13',
    title: 'Termination',
    content: (
      <p>
        You can stop using the App and delete your account at any time. We may suspend or terminate your access if you breach these Terms or misuse the App. Sections 2, 7, 8, 10, 11, 12 and 14 survive termination.
      </p>
    )
  },
  {
    num: '14',
    title: 'Governing law',
    content: (
      <p>
        These Terms are governed by the laws of India. The courts in Bengaluru, Karnataka have exclusive jurisdiction over any disputes.
      </p>
    )
  },
  {
    num: '15',
    title: 'Changes to these Terms',
    content: (
      <p>
        We may update these Terms. We will post the new version on this page with a new effective date and, for significant changes, notify you in the App. Continuing to use the App means you accept the updated Terms.
      </p>
    )
  }
]

export default function MotoMapsTermsPage({ onNavigateHome }) {
  return (
    <PolicyLayout
      activeTab="moto-maps-terms"
      title="MOTO MAPS"
      highlight="TERMS OF USE"
      subtitle="Terms governing your use of the MOTO Maps app on Android phones and Android Auto, provided by LBC Moto."
      effectiveDate="17 December 2026"
      breadcrumbLabel="MOTO MAPS TERMS"
      onNavigateHome={onNavigateHome}
    >
      {/* Intro Card */}
      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-white/10 p-5 sm:p-8 shadow-xl space-y-4">
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          These Terms of Use (&quot;<strong className="text-white">Terms</strong>&quot;) govern your use of the <strong className="text-white">MOTO Maps</strong> app on Android phones and Android Auto (the &quot;<strong className="text-white">App</strong>&quot;), provided by <strong className="text-white">LBC Moto</strong> (&quot;LBC Moto&quot;, &quot;we&quot;, &quot;us&quot;). By downloading or using the App, you agree to these Terms and to our Privacy Policy at{' '}
          <a href="/privacy-policy" className="text-[#FECD08] hover:underline break-all">
            https://www.lbcmoto.com/privacy-policy
          </a>
          . If you do not agree, do not use the App.
        </p>

        <div className="p-4 rounded-xl bg-[#FECD08]/10 border border-[#FECD08]/30 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#FECD08] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
            <strong className="text-[#FECD08]">Safety Notice:</strong> Keep your attention on the road. The App&apos;s &quot;Need help / SOS&quot; status only alerts group ride members and <strong>does not contact emergency services</strong>. Call <strong>112</strong> in India for emergencies.
          </p>
        </div>
      </div>

      {/* Terms Sections */}
      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-white/10 p-5 sm:p-8 shadow-xl divide-y divide-white/10">
        {TERMS_SECTIONS.map((sec) => (
          <section key={sec.num} className="py-5 first:pt-0 last:pb-0">
            <h2 className="font-rajdhani font-black text-lg sm:text-xl uppercase text-white flex items-center gap-2.5 mb-2.5">
              <span className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${sec.highlight ? 'bg-[#FECD08] text-slate-950' : 'bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08]'}`}>
                {sec.num}
              </span>
              <span className={sec.highlight ? 'text-[#FECD08]' : 'text-white'}>{sec.title}</span>
            </h2>
            <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed sm:pl-9">
              {sec.content}
            </div>
          </section>
        ))}
      </div>

      {/* Section 16: Contact Us */}
      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-[#FECD08]/30 p-5 sm:p-8 shadow-xl">
        <div className="flex items-center gap-2.5 mb-4">
          <ShieldCheck className="w-5 h-5 text-[#FECD08]" />
          <h2 className="font-rajdhani font-black text-xl uppercase text-white">16. Contact Us</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-rajdhani font-bold uppercase text-zinc-400 mb-1">
              <Mail className="w-3.5 h-3.5 text-[#FECD08]" /> Email
            </div>
            <a href="mailto:feedback@lbcmoto.com" className="text-[#FECD08] font-semibold hover:underline break-all">
              feedback@lbcmoto.com
            </a>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-rajdhani font-bold uppercase text-zinc-400 mb-1">
              <Globe className="w-3.5 h-3.5 text-[#FECD08]" /> Website
            </div>
            <a href="https://www.lbcmoto.com" target="_blank" rel="noopener noreferrer" className="text-white font-semibold hover:text-[#FECD08] break-all">
              https://www.lbcmoto.com
            </a>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-rajdhani font-bold uppercase text-zinc-400 mb-1">
              <MapPin className="w-3.5 h-3.5 text-[#FECD08]" /> Registered Office
            </div>
            <p className="text-zinc-200 leading-relaxed text-xs">
              Wanderfox Services LLP<br />
              Venkataswamy Reddy Building, 94/14, Annasandrapalya Main Rd, Annasandrapalya Extension, Vinayaka Nagar, HAL, Bengaluru, Karnataka 560017
            </p>
          </div>
        </div>
      </div>
    </PolicyLayout>
  )
}
