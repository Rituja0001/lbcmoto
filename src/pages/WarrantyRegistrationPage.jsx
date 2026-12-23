import { useState, useEffect, useRef } from 'react'
import {
  Compass,
  ChevronRight,
  ShieldCheck,
  Wrench,
  CheckCircle2,
  Upload,
  FileText,
  X,
  AlertTriangle,
  Loader2,
  RotateCcw,
  ChevronDown,
  Calendar,
  Check
} from 'lucide-react'
import Footer from '../components/Footer'
import { API_BASE_URL } from '../utils/api'
import roadBg from '../assets/images/category-road-bg.webp'

const INITIAL_FORM = {
  email: '',
  product_purchased: '',
  other_product_name: '',
  store_name: '',
  store_location: '',
  purchase_date: '',
  accepted_disclaimer: false
}

const OTHER_OPTION = 'Other(Fill product name Below)'

const WARRANTY_PRODUCTS = [
  'E1 Lite & Elite',
  'E3 Elite',
  'M3 Elite Pro',
  'M3 Elite',
  'S3P Lite',
  'S3 Elite',
  'SE3 dashcam',
  'BMW BM6 & PRO',
  'BMW S5 PRO',
  'BM300',
  '77MIL BSD RADAR',
  'Carpuride W702BS/602BS',
  'Carpuride W712D',
  'Carpuride W603/W603D',
  'ASMAX F1 PRO',
  'AUX P100',
  'AUX P150S',
  'Keywig K7 180W',
  'Keywig B13 Charger',
  'LDNIO C108',
  'Rhinowalk Bags(MT1448, MT2050,MJX2004/2009)',
  'Aoocci C3 pro',
  'Carpuride W602S Pro 6-Inch',
  OTHER_OPTION
]

export default function WarrantyRegistrationPage({ onNavigateHome }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [invoiceFile, setInvoiceFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submittedRecord, setSubmittedRecord] = useState(null)
  const fileInputRef = useRef(null)
  const dropdownRef = useRef(null)
  const dateInputRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelectProduct = (val) => {
    setSubmitError('')
    setDropdownOpen(false)
    setForm((prev) => {
      const next = { ...prev, product_purchased: val }
      if (val && val !== OTHER_OPTION && !prev.other_product_name) {
        next.other_product_name = 'NA'
      } else if (val === OTHER_OPTION && prev.other_product_name === 'NA') {
        next.other_product_name = ''
      }
      return next
    })
  }

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target
    setSubmitError('')
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    setFileError('')
    setSubmitError('')
    if (!file) {
      setInvoiceFile(null)
      return
    }
    const allowed =
      file.type === 'application/pdf' ||
      file.type.startsWith('image/') ||
      /\.(pdf|jpe?g|png|webp)$/i.test(file.name)
    if (!allowed) {
      setFileError('Only PDF or image files (JPG, PNG, WEBP) are allowed.')
      setInvoiceFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }
    if (file.size > 1024 * 1024) {
      setFileError('File size exceeds 1 MB limit. Please upload a smaller PDF or image.')
      setInvoiceFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }
    setInvoiceFile(file)
  }

  const clearForm = () => {
    setForm(INITIAL_FORM)
    setInvoiceFile(null)
    setFileError('')
    setSubmitError('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')

    if (
      !form.email.trim() ||
      !form.product_purchased ||
      !form.other_product_name.trim() ||
      !form.store_name.trim() ||
      !form.store_location.trim() ||
      !form.purchase_date
    ) {
      setSubmitError('Please fill in all required (*) fields.')
      return
    }
    if (!form.accepted_disclaimer) {
      setSubmitError('Please tick the Warranty Disclaimer & Customer Acknowledgement checkbox.')
      return
    }
    if (!invoiceFile) {
      setSubmitError('Please upload your Invoice/Bill (PDF or image, max 1 MB).')
      return
    }

    setSubmitting(true)
    try {
      const fd = new FormData()
      fd.append('email', form.email.trim())
      fd.append('product_purchased', form.product_purchased)
      fd.append('other_product_name', form.other_product_name.trim())
      fd.append('store_name', form.store_name.trim())
      fd.append('store_location', form.store_location.trim())
      fd.append('purchase_date', form.purchase_date)
      fd.append('accepted_disclaimer', 'true')
      fd.append('invoice', invoiceFile)

      const res = await fetch(`${API_BASE_URL}/api/warranty-registrations`, {
        method: 'POST',
        body: fd
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit registration right now. Please try again.')
      }

      setSubmittedRecord(data.registration || { ...form, invoice_filename: invoiceFile.name })
      clearForm()
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    } catch (err) {
      setSubmitError(err.message || 'Submission failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="relative w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora selection:bg-[#FECD08] selection:text-[#212121] pt-16 sm:pt-20 overflow-x-hidden">
      {/* Subtle Road Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={roadBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090D]/80 via-[#07090D]/75 to-[#07090D]/95" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 w-full border-b border-white/10 py-8 sm:py-12">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] font-rajdhani font-bold tracking-wider uppercase text-zinc-300 mb-3"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#FECD08] transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-[#FECD08]" />
              <span>HOME</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />
            <span className="text-[#FECD08]">WARRANTY REGISTRATION</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="font-rajdhani font-black text-3xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-white">
              LBC MOTO <span className="text-[#FECD08]">WARRANTY REGISTRATION!</span>
            </h1>
            <p className="font-sora text-xs sm:text-sm text-zinc-300 leading-relaxed mt-3 max-w-2xl">
              Warranty provided only for manufacture defects. Physical damage or wear and tear is not covered under policy. Warranty provided is based on Companies discrete warranty policy. One way shipping has to be provided by customer. Please check warranty policy or talk with the customer care for more understanding.
            </p>
          </div>

          {/* Quick Info Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            <div className="p-3.5 rounded-xl bg-[#10141D]/85 border border-white/10 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#FECD08] shrink-0" />
              <div className="text-xs">
                <div className="font-rajdhani font-bold uppercase text-white">1 Year Warranty + 1 Year Paid Support</div>
                <div className="text-[11px] text-zinc-400">Official LBC Moto coverage</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#10141D]/85 border border-white/10 flex items-center gap-3">
              <Wrench className="w-5 h-5 text-[#FECD08] shrink-0" />
              <div className="text-xs">
                <div className="font-rajdhani font-bold uppercase text-white">Manufacturing Defects Only</div>
                <div className="text-[11px] text-zinc-400">Physical/water jet damage excluded</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#10141D]/85 border border-white/10 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#FECD08] shrink-0" />
              <div className="text-xs">
                <div className="font-rajdhani font-bold uppercase text-white">Invoice Required (Max 1 MB)</div>
                <div className="text-[11px] text-zinc-400">PDF or image supported</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Native Form Section */}
      <main className="relative z-10 flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 xl:px-12 2xl:px-16 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto">
          {submittedRecord ? (
            <div className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-[#FECD08]/40 p-6 sm:p-10 text-center shadow-2xl space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FECD08]/15 border border-[#FECD08]/40 text-[#FECD08] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-rajdhani font-black text-2xl sm:text-3xl uppercase text-white">
                Warranty Registered <span className="text-[#FECD08]">Successfully!</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed">
                Thank you for registering your LBC Moto product. Our team has recorded your submission under{' '}
                <strong className="text-white">{submittedRecord.email}</strong>.
              </p>
              <div className="text-left max-w-md mx-auto p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5 text-xs text-zinc-300">
                <div><span className="text-zinc-500 uppercase font-rajdhani font-bold">Product:</span> <span className="text-white">{submittedRecord.product_purchased === OTHER_OPTION ? submittedRecord.other_product_name : submittedRecord.product_purchased}</span></div>
                <div><span className="text-zinc-500 uppercase font-rajdhani font-bold">Store:</span> <span className="text-white">{submittedRecord.store_name} ({submittedRecord.store_location})</span></div>
                <div><span className="text-zinc-500 uppercase font-rajdhani font-bold">Purchase Date:</span> <span className="text-white">{String(submittedRecord.purchase_date).slice(0, 10)}</span></div>
                <div><span className="text-zinc-500 uppercase font-rajdhani font-bold">Invoice:</span> <span className="text-[#FECD08]">{submittedRecord.invoice_filename}</span></div>
              </div>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-xs sm:text-sm uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Register Another Product
                </button>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-rajdhani font-bold text-xs sm:text-sm uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Back to Home
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-[#10141D]/90 backdrop-blur-sm border border-white/10 p-5 sm:p-8 lg:p-10 shadow-2xl space-y-6"
              noValidate
            >
              <div className="border-b border-white/10 pb-4 flex items-center justify-between gap-3">
                <h2 className="font-rajdhani font-black text-xl sm:text-2xl uppercase text-white tracking-wide">
                  Product Registration Form
                </h2>
                <span className="text-[11px] font-sora text-rose-400 shrink-0">* Required</span>
              </div>

              {submitError && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* 1. Email */}
              <div>
                <label htmlFor="wr-email" className="block text-xs sm:text-sm font-rajdhani font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                  Email <span className="text-rose-400">*</span>
                </label>
                <input
                  id="wr-email"
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleFieldChange}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#FECD08] text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-colors"
                />
              </div>

              {/* 2. Product Purchased Custom Dropdown (Exact List, No Overflow) */}
              <div ref={dropdownRef} className="relative">
                <label className="block text-xs sm:text-sm font-rajdhani font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                  Please select the product purchased <span className="text-rose-400">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  className={`w-full px-4 py-3 rounded-xl bg-black/50 border text-xs sm:text-sm text-left flex items-center justify-between gap-3 outline-none transition-colors cursor-pointer ${
                    dropdownOpen ? 'border-[#FECD08]' : 'border-white/15 hover:border-white/30'
                  }`}
                >
                  <span className={`truncate ${form.product_purchased ? 'text-white font-medium' : 'text-zinc-500'}`}>
                    {form.product_purchased || 'Choose product...'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#FECD08] shrink-0 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {dropdownOpen && (
                  <div
                    role="listbox"
                    style={{
                      backgroundColor: '#0E121A',
                      zIndex: 9999,
                      maxHeight: '240px',
                      overflowY: 'auto',
                    }}
                    className="absolute left-0 right-0 mt-1.5 rounded-xl border border-[#FECD08]/40 shadow-[0_20px_50px_rgba(0,0,0,0.95)] py-1.5"
                  >
                    {WARRANTY_PRODUCTS.map((item) => {
                      const selected = form.product_purchased === item
                      const isOther = item === OTHER_OPTION
                      return (
                        <button
                          key={item}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          style={{ backgroundColor: selected ? 'rgba(254,205,8,0.16)' : '#0E121A' }}
                          onClick={() => handleSelectProduct(item)}
                          className={`w-full px-4 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer hover:!bg-white/10 ${
                            selected
                              ? 'text-[#FECD08] font-semibold'
                              : isOther
                              ? 'text-[#FECD08] border-t border-white/15 mt-1 pt-2.5'
                              : 'text-zinc-100'
                          }`}
                        >
                          <span className="break-words">{item}</span>
                          {selected && <Check className="w-4 h-4 text-[#FECD08] shrink-0" />}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* 3. Product Name if Other else NA */}
              <div>
                <label htmlFor="wr-other" className="block text-xs sm:text-sm font-rajdhani font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                  Product Name if selected &quot;Other&quot; above or else mention &quot;NA&quot; <span className="text-rose-400">*</span>
                </label>
                <input
                  id="wr-other"
                  type="text"
                  name="other_product_name"
                  required
                  value={form.other_product_name}
                  onChange={handleFieldChange}
                  placeholder='Enter product name or "NA"'
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#FECD08] text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-colors"
                />
              </div>

              {/* 4 & 5. Store Name & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="wr-store-name" className="block text-xs sm:text-sm font-rajdhani font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                    Product Purchased Store Name! <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="wr-store-name"
                    type="text"
                    name="store_name"
                    required
                    value={form.store_name}
                    onChange={handleFieldChange}
                    placeholder="e.g. LBC Moto Official Store"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#FECD08] text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="wr-store-location" className="block text-xs sm:text-sm font-rajdhani font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                    Purchased Store Location <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="wr-store-location"
                    type="text"
                    name="store_location"
                    required
                    value={form.store_location}
                    onChange={handleFieldChange}
                    placeholder="City / State"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#FECD08] text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* 6. Date of Purchase with Calendar Trigger */}
              <div>
                <label htmlFor="wr-date" className="block text-xs sm:text-sm font-rajdhani font-bold uppercase tracking-wider text-zinc-200 mb-1.5">
                  Date of Purchase (Should be same as Invoice) <span className="text-rose-400">*</span>
                </label>
                <div
                  className="relative w-full sm:max-w-xs cursor-pointer"
                  onClick={() => dateInputRef.current?.showPicker?.()}
                >
                  <input
                    ref={dateInputRef}
                    id="wr-date"
                    type="date"
                    name="purchase_date"
                    required
                    max={new Date().toISOString().split('T')[0]}
                    value={form.purchase_date}
                    onChange={handleFieldChange}
                    className="w-full pl-4 pr-11 py-3 rounded-xl bg-black/50 border border-white/15 focus:border-[#FECD08] text-xs sm:text-sm text-white outline-none transition-colors cursor-pointer [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:hidden"
                  />
                  <Calendar className="w-4 h-4 text-[#FECD08] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* 7. Warranty Disclaimer & Acknowledgement */}
              <div className="p-4 sm:p-5 rounded-xl bg-black/50 border border-[#FECD08]/30 space-y-3 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                <h3 className="font-rajdhani font-black text-sm sm:text-base uppercase text-[#FECD08] tracking-wide">
                  Warranty Disclaimer &amp; Customer Acknowledgement! <span className="text-rose-400">*</span>
                </h3>

                <div>
                  <p className="font-semibold text-white">Navigation Product Water &amp; Dust Resistance Rating:</p>
                  <p className="mt-0.5">Our product are rated IP67 under IEC standard 60529. It is not waterproof under high pressure.</p>
                </div>

                <div className="space-y-1.5">
                  <p className="font-semibold text-white">Warranty Coverage Terms:</p>
                  <p><strong className="text-white">What is Covered:</strong> The warranty applies strictly to manufacturing defects in materials and workmanship.</p>
                  <p className="font-semibold text-white mt-2">What is NOT Covered:</p>
                  <p><strong className="text-white">Power Wash Damage:</strong> Damage caused by high-pressure water jets, power washers, or direct high-pressure spraying is strictly excluded from warranty coverage. High pressure can force water past the IP67 seals.</p>
                  <p><strong className="text-white">Physical Damage:</strong> Any damage resulting from drops, crashes, accidents, impacts, misuse, alterations, or improper installation will void the warranty.</p>
                </div>

                <label className="pt-3 border-t border-white/10 flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    name="accepted_disclaimer"
                    checked={form.accepted_disclaimer}
                    onChange={handleFieldChange}
                    className="mt-0.5 w-4 h-4 accent-[#FECD08] rounded cursor-pointer shrink-0"
                  />
                  <span className="font-rajdhani font-bold text-xs sm:text-sm uppercase tracking-wider text-white">
                    I ACCEPT AND UNDERSTAND THE ABOVE
                  </span>
                </label>
              </div>

              {/* 8. Upload Invoice / Bill */}
              <div>
                <label className="block text-xs sm:text-sm font-rajdhani font-bold uppercase tracking-wider text-zinc-200 mb-1">
                  Upload your Invoice/Bill <span className="text-rose-400">*</span>
                </label>
                <p className="text-[11px] text-zinc-400 mb-2.5">
                  Upload 1 supported file: PDF or image (JPG, PNG, WEBP). Max 1 MB.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="wr-invoice"
                />

                {!invoiceFile ? (
                  <label
                    htmlFor="wr-invoice"
                    className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border-2 border-dashed border-white/15 hover:border-[#FECD08]/60 bg-black/40 hover:bg-[#FECD08]/5 transition-all cursor-pointer text-center"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#FECD08]/10 text-[#FECD08] flex items-center justify-center">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white">
                      Click to upload Invoice / Bill
                    </div>
                    <div className="text-[11px] text-zinc-400">PDF, JPG, PNG or WEBP • Max 1 MB</div>
                  </label>
                ) : (
                  <div className="p-3.5 rounded-xl bg-black/50 border border-[#FECD08]/40 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-[#FECD08]/15 text-[#FECD08] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-white font-medium truncate">{invoiceFile.name}</p>
                        <p className="text-[11px] text-zinc-400">{(invoiceFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setInvoiceFile(null)
                        if (fileInputRef.current) fileInputRef.current.value = ''
                      }}
                      aria-label="Remove file"
                      className="w-8 h-8 rounded-lg bg-white/10 hover:bg-rose-500/20 text-zinc-300 hover:text-rose-400 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {fileError && <p className="text-xs text-rose-400 mt-2">{fileError}</p>}
              </div>

              {/* Actions */}
              <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  style={{ fontFamily: 'var(--font-rajdhani)' }}
                  className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl bg-[#FECD08] hover:bg-white disabled:opacity-60 text-slate-950 font-black text-sm sm:text-base uppercase tracking-wider inline-flex items-center justify-center gap-2.5 whitespace-nowrap leading-none transition-all shadow-lg shadow-[#FECD08]/20 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5 shrink-0" />
                      <span>Submit Warranty Registration</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={clearForm}
                  style={{ fontFamily: 'var(--font-rajdhani)' }}
                  className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-400 hover:text-white inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>Clear Form</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
