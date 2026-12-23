import { ShieldCheck, AlertTriangle, Mail, Globe, MapPin } from 'lucide-react'
import PolicyLayout from '../components/PolicyLayout'

const SECTIONS = [
  {
    num: '1',
    title: 'Agreement to Terms',
    content: (
      <p>
        These Terms &amp; Conditions (&quot;Terms&quot;) govern your access to and use of{' '}
        <strong className="text-white">www.lbcmoto.com</strong> (the &quot;Site&quot;), operated by{' '}
        <strong className="text-white">LBC Moto</strong> (Wanderfox Services LLP), Bengaluru, India. By browsing the Site or placing an order for motorcycle navigation systems, dashcams, radar units, intercoms, auxiliary lighting, spares, or touring gear, you agree to be bound by these Terms.
      </p>
    )
  },
  {
    num: '2',
    title: 'Products, Compatibility & Pricing',
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li>All prices are listed in Indian Rupees (<strong className="text-white">INR / ₹</strong>) and include applicable taxes unless stated otherwise at checkout.</li>
        <li>Product images, specifications, and dimensions are provided for reference. You are responsible for confirming motorcycle model and bracket compatibility before purchase (our team is available on WhatsApp at +91-9113267548 for fitment assistance).</li>
        <li>We reserve the right to update prices, specifications, stock availability, or discontinue products at any time without prior notice.</li>
      </ul>
    )
  },
  {
    num: '3',
    title: 'Orders, Payments & Confirmation',
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li>Orders placed on the Site are subject to stock availability and payment verification.</li>
        <li>Prepaid orders are processed securely via <strong className="text-white">Razorpay</strong> (UPI, credit/debit cards, net banking, wallets). Cash on Delivery (COD) may be available for eligible PIN codes and order values.</li>
        <li>We reserve the right to cancel or hold orders flagged for pricing errors, incomplete address details, or suspected fraud.</li>
      </ul>
    )
  },
  {
    num: '4',
    title: 'Shipping & Delivery',
    content: (
      <p>
        We ship across India via insured courier partners. Standard dispatch takes <strong className="text-white">24–48 business hours</strong> after order confirmation, with typical delivery timelines of <strong className="text-white">2–10 business days</strong> depending on destination and product availability. Please inspect packages promptly upon delivery and record an unboxing video to support any arrival defect claims.
      </p>
    )
  },
  {
    num: '5',
    title: 'No-Return & Replacement-Only Policy',
    highlight: true,
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li><strong className="text-white">No Returns / Refunds:</strong> LBC Moto operates under a strict <strong className="text-[#FECD08]">replacement-only policy</strong>. We do not accept returns for change of mind or personal preference.</li>
        <li><strong className="text-white">Manufacturing Defect on Arrival:</strong> Products will be replaced if any verified manufacturing defect is found upon arrival and unboxing inspection.</li>
        <li><strong className="text-white">1 Year Warranty + 1 Year Paid Support:</strong> Covered electronics carry a 1-year warranty repairing manufacturing defects (physical, accidental, or high-pressure water-jet damage excluded). An additional 1-year paid repair service is available thereafter.</li>
      </ul>
    )
  },
  {
    num: '6',
    title: 'Safety & Proper Installation',
    content: (
      <p>
        Motorcycle navigation displays, auxiliary lights, mounts, and electrical accessories must be installed securely and safely (professional installation recommended for wired kits). Do not operate screens or apps while riding. LBC Moto is not responsible for improper installation, road accidents, traffic violations, or damage resulting from misuse or power-washing electronics beyond their IP rating.
      </p>
    )
  },
  {
    num: '7',
    title: 'Intellectual Property',
    content: (
      <p>
        All content on this Site—including the LBC Moto name, logos, product photography, graphics, manuals, software, and written descriptions—is the property of LBC Moto or its respective brand partners (such as Carpuride, Aoocci, ASMAX, Kewig, Rhinowalk, NovaX, and AnchiLex) and may not be copied, reproduced, or resold commercially without written permission.
      </p>
    )
  },
  {
    num: '8',
    title: 'Limitation of Liability',
    content: (
      <p>
        To the fullest extent permitted by Indian law, LBC Moto shall not be liable for any indirect, incidental, or consequential damages arising from the use of our Site or products. Our maximum aggregate liability for any order-related claim is limited to the invoice value paid for the specific product in question.
      </p>
    )
  },
  {
    num: '9',
    title: 'Governing Law & Jurisdiction',
    content: (
      <p>
        These Terms are governed by the laws of India. Any dispute arising out of or relating to the use of this Site or purchases made here shall be subject to the exclusive jurisdiction of the courts in <strong className="text-white">Bengaluru, Karnataka</strong>.
      </p>
    )
  },
  {
    num: '10',
    title: 'Changes to These Terms',
    content: (
      <p>
        We may revise these Terms from time to time by posting an updated version on this page. Continued use of the Site after updates constitutes acceptance of the revised Terms.
      </p>
    )
  }
]

export default function TermsConditionsPage({ onNavigateHome }) {
  return (
    <PolicyLayout
      activeTab="terms"
      title="TERMS &"
      highlight="CONDITIONS"
      subtitle="Official store terms covering motorcycle electronics, navigation gear, orders, payments, shipping, and replacement-only warranty coverage at www.lbcmoto.com."
      effectiveDate="18 December 2026"
      breadcrumbLabel="TERMS & CONDITIONS"
      onNavigateHome={onNavigateHome}
    >
      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-[#FECD08]/30 p-4 sm:p-6 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#FECD08] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
          <strong className="text-[#FECD08]">Summary:</strong> LBC Moto follows a{' '}
          <strong className="text-white">replacement-only policy</strong> (no returns) for verified manufacturing defects on arrival, backed by{' '}
          <strong className="text-white">1 Year Warranty + 1 Year Paid Support</strong>.
        </p>
      </div>

      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-white/10 p-5 sm:p-8 shadow-xl divide-y divide-white/10">
        {SECTIONS.map((sec) => (
          <section key={sec.num} className="py-5 first:pt-0 last:pb-0">
            <h2 className="font-rajdhani font-black text-lg sm:text-xl uppercase text-white flex items-center gap-2.5 mb-2.5">
              <span
                className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${
                  sec.highlight
                    ? 'bg-[#FECD08] text-slate-950'
                    : 'bg-[#FECD08]/15 border border-[#FECD08]/30 text-[#FECD08]'
                }`}
              >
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

      <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-[#FECD08]/30 p-5 sm:p-8 shadow-xl">
        <div className="flex items-center gap-2.5 mb-4">
          <ShieldCheck className="w-5 h-5 text-[#FECD08]" />
          <h2 className="font-rajdhani font-black text-xl uppercase text-white">11. Contact &amp; Legal Entity</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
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
              Venkataswamy Reddy Building, 94/14, Annasandrapalya Main Rd, Annasandrapalya Extension, Vinayaka Nagar, HAL, Bengaluru, Karnataka 560017, India
            </p>
          </div>
        </div>
      </div>
    </PolicyLayout>
  )
}
