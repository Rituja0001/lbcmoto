import { useState } from 'react'
import {
  Compass,
  ChevronRight,
  ShieldCheck,
  Lock,
  Smartphone,
  MapPin,
  MessageSquare,
  Activity,
  Bell,
  Trash2,
  Mail,
  FileText,
  RotateCcw,
  AlertCircle,
  CheckCircle2
} from 'lucide-react'
import PolicyLayout from '../components/PolicyLayout'

export default function PrivacyPolicyPage({
  onNavigateHome
}) {
  return (
    <PolicyLayout
      activeTab="privacy"
      title="PRIVACY"
      highlight="POLICY"
      subtitle="Official data privacy statement for LBC MOTO (www.lbcmoto.com), SOS Button App, and MOTO Maps App."
      effectiveDate="17 December 2026"
      breadcrumbLabel="PRIVACY POLICY"
      onNavigateHome={onNavigateHome}
    >

          {/* Section 1: Website Privacy Policy */}
          <div className="rounded-2xl bg-[#10141D] border border-white/10 p-6 sm:p-8 lg:p-10 shadow-xl space-y-6">
            
            <div className="border-b border-white/10 pb-5">
              <span className="text-xs font-rajdhani font-black text-[#FECD08] tracking-widest uppercase">
                PART 1: WEBSITE DATA HANDLING
              </span>
              <h2 className="font-rajdhani font-black text-2xl sm:text-3xl text-white uppercase mt-1">
                LBC MOTO (www.lbcmoto.com) Privacy Policy
              </h2>
            </div>

            {/* Information We Collect */}
            <div>
              <h3 className="font-rajdhani font-bold text-lg text-[#FECD08] uppercase tracking-wide mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FECD08]" />
                <span>Information We Collect</span>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sora">
                We may collect information directly from you, automatically through your use of our Site, and from third parties. We may combine all of information we collect about you from these various sources.
              </p>
            </div>

            {/* Information We Collect Directly From You */}
            <div className="border-t border-white/5 pt-5">
              <h3 className="font-rajdhani font-bold text-lg text-white uppercase tracking-wide mb-2">
                Information We Collect Directly From You
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sora">
                Depending on how you use our Site, you may provide us with certain information that can identify you as an individual, such as your name, email address, phone number, credit or debit card information and shipping or billing address (collectively, <strong className="text-white">"Personal information"</strong>). We will also collect any other information that you choose to provide to us through our Site (e.g. contents of messages you send to us through our site).
              </p>
            </div>

            {/* Content That You Provide */}
            <div className="border-t border-white/5 pt-5">
              <h3 className="font-rajdhani font-bold text-lg text-white uppercase tracking-wide mb-2">
                Content That You Provide
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sora">
                You may upload comments, reviews, graphics, photos or other materials to the Site (<strong className="text-white">"Content"</strong>). If you post Content on our Site, the Content (e.g., t-shirt designs or photos submitted as part of a contest), as well as other information (e.g. user name or profile picture), may be available to all visitors to our Site, and we cannot prevent such Content or information from being used in a manner that may violate this Policy, our User Agreement, the law, or your personal privacy.
              </p>
            </div>

            {/* Information Automatically Collected */}
            <div className="border-t border-white/5 pt-5">
              <h3 className="font-rajdhani font-bold text-lg text-white uppercase tracking-wide mb-2">
                Information We Collect Automatically Through Your Use of Our Site
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sora">
                We may automatically collect information about your use of our Site and your orders, including but not limited to your Internet protocol (<strong className="text-white">"IP"</strong>) address; the type of web browser you are using; the website that led you to our Site; the website you go after leaving our Site; the pages you view on our Site; the dates and times you access our Site; and information about any orders you place, such as your order identification number, items ordered and the cost of your order.
              </p>
            </div>

          </div>

          {/* Section 2: SOS Button & Rider Safety Application */}
          <div className="rounded-2xl bg-[#10141D] border border-[#FECD08]/30 p-6 sm:p-8 lg:p-10 shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#FECD08]/5 rounded-bl-full pointer-events-none" />

            <div className="border-b border-white/10 pb-5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#FECD08]/10 text-[#FECD08] text-[10px] font-rajdhani font-black uppercase tracking-wider mb-2">
                <Smartphone className="w-3.5 h-3.5" />
                <span>LAST UPDATED: AUG 2026</span>
              </div>
              <h2 className="font-rajdhani font-black text-2xl sm:text-3xl text-white uppercase mt-1">
                Privacy Policy for SOS Button App
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-sora">
                LBC MOTO ("we," "us," or "our") built the SOS Button app as a Commercial app. This SERVICE is provided by LBC MOTO and is intended for use as is. This page informs visitors regarding our policies with the collection, use, and disclosure of Personal Information if anyone decides to use our Service.
              </p>
            </div>

            {/* 1. Information Collection and Use */}
            <div>
              <h3 className="font-rajdhani font-bold text-lg text-[#FECD08] uppercase tracking-wide mb-2">
                1. Information Collection and Use
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sora mb-4">
                We do not collect, log, store, or share any personal information. All processes and data generated by your use of this app remain strictly on your local device. To provide emergency features, the app requires specific permissions:
              </p>

              {/* Permissions Breakdown Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* GPS */}
                <div className="p-4 rounded-xl bg-black/50 border border-white/10">
                  <div className="flex items-center gap-2 text-white font-rajdhani font-bold text-sm uppercase mb-2">
                    <MapPin className="w-4 h-4 text-[#FECD08]" />
                    <span>Location Data (GPS)</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#FECD08] mb-2 break-all">
                    ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, ACCESS_BACKGROUND_LOCATION
                  </div>
                  <p className="text-xs text-zinc-300 font-sora leading-relaxed mb-2">
                    <strong className="text-white">Purpose:</strong> To determine your coordinates when an SOS is triggered so they can be included in the emergency SMS sent to your chosen contacts.
                  </p>
                  <p className="text-xs text-zinc-400 font-sora leading-relaxed">
                    <strong className="text-zinc-200">Data Handling:</strong> Your location is never uploaded to our servers. It is only sent via SMS to contacts you have selected.
                  </p>
                </div>

                {/* SMS & Contacts */}
                <div className="p-4 rounded-xl bg-black/50 border border-white/10">
                  <div className="flex items-center gap-2 text-white font-rajdhani font-bold text-sm uppercase mb-2">
                    <MessageSquare className="w-4 h-4 text-[#FECD08]" />
                    <span>SMS & Contacts</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#FECD08] mb-2 break-all">
                    SEND_SMS, RECEIVE_SMS, READ_SMS, READ_CONTACTS
                  </div>
                  <p className="text-xs text-zinc-300 font-sora leading-relaxed mb-2">
                    <strong className="text-white">Purpose:</strong> To send emergency alerts to contacts and allow quick phonebook selection. Incoming SMS alert detects SOS triggers for high-priority popups.
                  </p>
                  <p className="text-xs text-zinc-400 font-sora leading-relaxed">
                    <strong className="text-zinc-200">Data Handling:</strong> We do not read private messages or contact lists for any other purpose.
                  </p>
                </div>

                {/* Accelerometer */}
                <div className="p-4 rounded-xl bg-black/50 border border-white/10">
                  <div className="flex items-center gap-2 text-white font-rajdhani font-bold text-sm uppercase mb-2">
                    <Activity className="w-4 h-4 text-[#FECD08]" />
                    <span>Sensors (Accelerometer)</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#FECD08] mb-2">
                    HIGH_SAMPLING_RATE_SENSORS
                  </div>
                  <p className="text-xs text-zinc-300 font-sora leading-relaxed">
                    <strong className="text-white">Purpose:</strong> Used for the "AI Crash Detection" feature to detect sudden G-force changes indicating a potential accident. Sensor data is processed in real-time on-device and is never stored or transmitted.
                  </p>
                </div>

                {/* System & Alerts */}
                <div className="p-4 rounded-xl bg-black/50 border border-white/10">
                  <div className="flex items-center gap-2 text-white font-rajdhani font-bold text-sm uppercase mb-2">
                    <Bell className="w-4 h-4 text-[#FECD08]" />
                    <span>System & Alerts</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#FECD08] mb-2">
                    SYSTEM_ALERT_WINDOW, USE_FULL_SCREEN_INTENT
                  </div>
                  <p className="text-xs text-zinc-300 font-sora leading-relaxed">
                    <strong className="text-white">Purpose:</strong> To ensure the SOS alert and countdown screens can appear immediately, even over the lock screen, during a riding emergency.
                  </p>
                </div>

              </div>
            </div>

            {/* Third-Party Services */}
            <div className="border-t border-white/5 pt-5">
              <h3 className="font-rajdhani font-bold text-base text-white uppercase tracking-wide mb-1.5">
                Third-Party Services
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 font-sora leading-relaxed">
                The app uses third-party services that may collect information used to identify you:
              </p>
              <ul className="mt-2 space-y-1 text-xs text-zinc-400 font-sora list-disc list-inside">
                <li>Google Play Services</li>
                <li>Google Play Billing (for Pro features)</li>
              </ul>
            </div>

            {/* Data Security */}
            <div className="border-t border-white/5 pt-5">
              <h3 className="font-rajdhani font-bold text-base text-white uppercase tracking-wide mb-1.5">
                Data Security
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 font-sora leading-relaxed">
                We value your trust in providing us your information. Since we do not collect any personal data on our servers, there is no personal data at risk of a breach from our side. Your emergency contacts and settings are stored locally on your device's private storage.
              </p>
            </div>

            {/* Changes To This Privacy Policy */}
            <div className="border-t border-white/5 pt-5">
              <h3 className="font-rajdhani font-bold text-base text-white uppercase tracking-wide mb-1.5">
                Changes to This Privacy Policy
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 font-sora leading-relaxed">
                We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page.
              </p>
            </div>

            {/* Data Delete & Contact */}
            <div className="border-t border-white/5 pt-5 flex flex-col sm:flex-row gap-4 items-start justify-between bg-black/40 p-4 rounded-xl border border-white/10">
              <div>
                <div className="flex items-center gap-2 text-[#FECD08] font-rajdhani font-bold text-sm uppercase">
                  <Trash2 className="w-4 h-4" />
                  <span>DATA DELETE REQUESTS</span>
                </div>
                <p className="text-xs text-zinc-300 font-sora mt-1">
                  <strong className="text-white">Do you provide a way for users to request data deletion?</strong><br />
                  <span className="text-zinc-400">Yes. Since all data is local, deleting the app or clearing app storage instantly deletes all data.</span>
                </p>
              </div>

              <div className="shrink-0">
                <span className="text-[11px] font-rajdhani font-bold text-zinc-400 uppercase block">App Inquiries</span>
                <a
                  href="mailto:sosbutton@lbcmoto.com"
                  className="text-xs font-sora font-semibold text-[#FECD08] hover:underline"
                >
                  sosbutton@lbcmoto.com
                </a>
              </div>
            </div>

          </div>

          {/* =====================================================================
              PART 3: MOTO MAPS APP PRIVACY POLICY
             ===================================================================== */}
          <div id="moto-maps-privacy" className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-white/10 p-5 sm:p-8 lg:p-10 shadow-xl space-y-6">
            <div className="border-b border-white/10 pb-5">
              <span className="text-xs font-rajdhani font-black text-[#FECD08] tracking-widest uppercase">
                PART 3: MOTO MAPS MOBILE &amp; ANDROID AUTO APP
              </span>
              <h2 className="font-rajdhani font-black text-2xl sm:text-3xl text-white uppercase mt-1">
                MOTO Maps Privacy Policy
              </h2>
              <p className="text-xs text-zinc-400 mt-1">Effective date: 17 December 2026</p>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              This Privacy Policy explains how LBC Moto (&quot;LBC Moto&quot;, &quot;we&quot;, &quot;us&quot;) collects, uses, shares and protects information when you use the <strong className="text-white">MOTO Maps</strong> app on Android phones and Android Auto (the &quot;App&quot;). By using the App, you agree to this Policy.
            </p>

            {/* 1. Information we collect */}
            <div className="space-y-3 border-t border-white/10 pt-5">
              <h3 className="font-rajdhani font-bold text-lg text-[#FECD08] uppercase tracking-wide">
                1. Information we collect
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-300">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">a) Account information</h4>
                  <p className="leading-relaxed">If you sign in with Google, we receive your name, email address and profile photo from your Google account. You can use the App as a guest without signing in, but group rides, saved-place sync and passes need an account.</p>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">b) Location</h4>
                  <p className="leading-relaxed">The App uses your device&apos;s precise and approximate location to show your position on the map, plan routes, give turn-by-turn navigation, record rides and show nearby places. Location is used while the App is open, and while navigation, ride recording or group ride sharing is active, which runs as a visible foreground service with an ongoing notification. The App does not request &quot;all the time&quot; background location.</p>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">c) Group ride location sharing</h4>
                  <p className="leading-relaxed">When you create or join a group ride, your live location, display name, profile photo and ride status (for example &quot;Refueling&quot;, &quot;Food break&quot; or &quot;Need help / SOS&quot;) are shared with the other members of that group through our servers. Sharing stops when you stop sharing or leave the group.</p>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">d) Rides, routes and saved places</h4>
                  <p className="leading-relaxed">Recorded rides and club rides are stored on your device. Saved places, group details and ride itineraries linked to your account are stored in our cloud database so they sync across your devices.</p>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">e) Voice search</h4>
                  <p className="leading-relaxed">If you use voice search, the App uses your device&apos;s built-in Google speech recognition service and the microphone. The audio is processed by Google under Google&apos;s privacy policy; MOTO Maps does not record or store your audio.</p>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">f) QR codes</h4>
                  <p className="leading-relaxed">Group invite QR codes are scanned with Google Play services&apos; code scanner. The App does not get access to your camera or photos.</p>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">g) Purchases and passes</h4>
                  <p className="leading-relaxed">If you buy a subscription, Google Play processes the payment. We receive the purchase status needed to activate your pass, not your card details. If you redeem a voucher code, we store the code, the plan and the redemption date against your account.</p>
                </div>
                <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                  <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">h) Trial protection</h4>
                  <p className="leading-relaxed">To prevent misuse of free trials, we store a one-way hashed (non-reversible) version of your email address and your device&apos;s Android ID.</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-xs sm:text-sm text-zinc-300">
                <h4 className="font-rajdhani font-bold text-sm text-white uppercase mb-1">i) Issue reports</h4>
                <p className="leading-relaxed">If you tap &quot;Report an issue&quot;, the App prepares an email containing app logs and device information (app version, device make and model, Android version, and your account ID if signed in). Nothing is sent unless you choose to send that email.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FECD08]/10 border border-[#FECD08]/30 text-xs sm:text-sm text-zinc-200 font-medium">
                We do not use advertising SDKs, we do not show ads, and we do not sell your personal information.
              </div>
            </div>

            {/* 2–11 Sections */}
            <div className="divide-y divide-white/10 text-xs sm:text-sm text-zinc-300">
              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-2">2. How we use information</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>provide maps, routing, live traffic, navigation and voice guidance on your phone and Android Auto;</li>
                  <li>run group rides and share live locations and statuses with your group;</li>
                  <li>sync your saved places, itineraries and pass status;</li>
                  <li>activate and check subscriptions, trials and voucher passes;</li>
                  <li>respond to support requests and fix bugs;</li>
                  <li>keep the App secure and prevent fraud and abuse.</li>
                </ul>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-2">3. Third-party services</h3>
                <ul className="list-disc pl-5 space-y-1 mb-2">
                  <li><strong className="text-white">Google Firebase</strong> (Authentication and Realtime Database): sign-in and cloud data storage</li>
                  <li><strong className="text-white">Google Maps Platform</strong> (Maps SDK, Routes API, Places API, Static Maps): maps, routes, traffic and place search. Your location or search terms are sent to Google to provide these.</li>
                  <li><strong className="text-white">Google Play Billing</strong>: subscription payments</li>
                  <li><strong className="text-white">Google Play services</strong>: location, Google sign-in and the QR code scanner</li>
                  <li><strong className="text-white">Google speech recognition</strong>: voice search</li>
                </ul>
                <p>Google&apos;s privacy policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#FECD08] hover:underline break-all">https://policies.google.com/privacy</a></p>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-2">4. Sharing</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>with other members of a group ride you join, as described above;</li>
                  <li>with the service providers listed above, to run the App;</li>
                  <li>if required by law, or to protect the rights, safety and security of our users or LBC Moto.</li>
                </ul>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-1.5">5. Data retention</h3>
                <p className="leading-relaxed">We keep account data while your account is active. Group ride live locations are kept only while sharing is active. Voucher and purchase records may be kept as long as needed for accounting and legal purposes. Rides stored on your device stay there until you delete them or uninstall the App.</p>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-1.5">6. Deleting your account and data</h3>
                <p className="leading-relaxed">You can delete your account inside the App under <strong className="text-white">Settings &gt; Account &gt; Delete account</strong>. This permanently removes your account, saved places, group membership and pass details from our servers. You can also request deletion by emailing <a href="mailto:feedback@lbcmoto.com" className="text-[#FECD08] hover:underline font-semibold">feedback@lbcmoto.com</a> from your registered email address; we will process it within 30 days.</p>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-1.5">7. Security</h3>
                <p className="leading-relaxed">Data is encrypted in transit (HTTPS), and cloud data is protected by access rules so that only you can read your account data. No method of storage or transmission is 100% secure, but we take reasonable steps to protect your information.</p>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-1.5">8. Your rights</h3>
                <p className="leading-relaxed">Depending on where you live, including under India&apos;s Digital Personal Data Protection Act, 2023, you may have the right to access, correct or delete your personal data, or to withdraw consent. You can turn off location access in your device settings at any time, though navigation will not work without it. To exercise your rights, contact us at <a href="mailto:feedback@lbcmoto.com" className="text-[#FECD08] hover:underline font-semibold">feedback@lbcmoto.com</a>.</p>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-1.5">9. Children</h3>
                <p className="leading-relaxed">MOTO Maps is meant for motorcycle riders and is not directed at children under 18. We do not knowingly collect data from children. If you believe a child has given us data, contact us and we will delete it.</p>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-1.5">10. Safety</h3>
                <p className="leading-relaxed">Always follow traffic laws and keep your attention on the road. Do not interact with the App while riding.</p>
              </div>

              <div className="py-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-1.5">11. Changes to this Policy</h3>
                <p className="leading-relaxed">We may update this Policy from time to time. We will post the new version on this page with a new effective date and, for significant changes, notify you in the App.</p>
              </div>

              <div className="pt-4">
                <h3 className="font-rajdhani font-bold text-base sm:text-lg text-white uppercase mb-2">12. Contact us</h3>
                <p className="leading-relaxed">
                  <strong className="text-white">LBC Moto</strong> — Wanderfox Services LLP<br />
                  Email: <a href="mailto:feedback@lbcmoto.com" className="text-[#FECD08] hover:underline font-semibold">feedback@lbcmoto.com</a><br />
                  Website: <a href="https://www.lbcmoto.com" target="_blank" rel="noopener noreferrer" className="text-[#FECD08] hover:underline">https://www.lbcmoto.com</a><br />
                  Venkataswamy Reddy Building, 94/14, Annasandrapalya Main Rd, Annasandrapalya Extension, Vinayaka Nagar, HAL, Bengaluru, Karnataka, 560017, India
                </p>
              </div>
            </div>
          </div>

    </PolicyLayout>
  )
}
