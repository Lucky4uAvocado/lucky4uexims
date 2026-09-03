import { useState } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle2, ShieldCheck } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-[#FAF8F5] text-[#161E1A]">
      {/* Header */}
      <section className="bg-[#071912] text-white py-16 lg:py-24 border-b border-[#162A20]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2219] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-mono tracking-widest uppercase">
              B2B INQUIRIES & PARTNERSHIPS
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
              Start a conversation with our <span className="italic text-[#C5A059]">technical team.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#A3B8A5] font-light leading-relaxed font-sans">
              Connect with Lucky 4U Exims for raw extract supplies, custom formulation R&D, specifications request, or contract manufacturing projects.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Contact Info Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Info Panel */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="text-xs font-mono tracking-[0.2em] text-[#C5A059] uppercase">
                  HEADQUARTERS & FACILITY
                </div>
                <h2 className="font-serif text-3xl text-[#071912] font-normal">
                  Lucky 4U Exims Pvt. Ltd.
                </h2>
                <p className="text-sm text-[#56655C] leading-relaxed font-sans font-light">
                  Our central manufacturing hub and research laboratory is strategically located in Tirupati, India.
                </p>
              </div>

              {/* Verified Contact Details Box */}
              <div className="bg-white border border-[#E6ECE7] p-8 rounded space-y-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#071912] text-[#C5A059] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#7E9382] uppercase tracking-wider">Facility Address</div>
                    <div className="text-xs text-[#071912] font-medium leading-relaxed">
                      11-23, III Main Road Extension,<br />
                      Industrial Estate, Renigunta - Tirupathi Rd,<br />
                      Tirupati, Andhra Pradesh 517506
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-[#E6ECE7]">
                  <div className="w-10 h-10 rounded bg-[#071912] text-[#C5A059] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#7E9382] uppercase tracking-wider">Direct Phone</div>
                    <a href="tel:+918577262040" className="text-sm font-semibold text-[#071912] hover:text-[#C5A059] transition-colors">
                      +91 8577262040
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-[#E6ECE7]">
                  <div className="w-10 h-10 rounded bg-[#071912] text-[#C5A059] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#7E9382] uppercase tracking-wider">Email Inquiry</div>
                    <a href="mailto:info@lucky4uexims.com" className="text-sm font-semibold text-[#071912] hover:text-[#C5A059] transition-colors">
                      info@lucky4uexims.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Group Assurance */}
              <div className="p-6 rounded bg-[#F4F0EA] border border-[#E6ECE7] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#071912] uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                  <span>A Lucky 4U Group Company</span>
                </div>
                <p className="text-xs text-[#56655C] leading-relaxed">
                  Backing global buyers with corporate financial security, dedicated technical account management, and reliable contract fulfilment.
                </p>
              </div>

            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E6ECE7] p-8 lg:p-10 rounded shadow-md space-y-6">
                
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-[#071912] font-normal">
                    Submit Technical or Commercial Inquiry
                  </h3>
                  <p className="text-xs text-[#56655C] font-sans">
                    Please provide your product specifications or inquiry details. Our R&D desk responds within 24 hours.
                  </p>
                </div>

                {submitted ? (
                  <div className="bg-[#0B2219] text-white p-8 rounded text-center space-y-4 animate-in fade-in">
                    <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto" />
                    <h4 className="font-serif text-2xl">Inquiry Received</h4>
                    <p className="text-xs text-[#A3B8A5] max-w-md mx-auto">
                      Thank you for contacting Lucky 4U Exims Pvt. Ltd. Your inquiry has been logged and assigned to our technical procurement desk.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#C5A059] underline hover:text-white pt-2"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-xs font-mono text-[#071912] uppercase tracking-wider">Full Name *</label>
                        <input
                          id="name"
                          required
                          type="text"
                          placeholder="Dr. Alexander Wright"
                          className="w-full px-4 py-3 rounded border border-[#E6ECE7] bg-[#FAF8F5] text-xs text-[#071912] focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="company" className="text-xs font-mono text-[#071912] uppercase tracking-wider">Company / Organization *</label>
                        <input
                          id="company"
                          required
                          type="text"
                          placeholder="Global Wellness Pharma Ltd."
                          className="w-full px-4 py-3 rounded border border-[#E6ECE7] bg-[#FAF8F5] text-xs text-[#071912] focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-mono text-[#071912] uppercase tracking-wider">Work Email *</label>
                        <input
                          id="email"
                          required
                          type="email"
                          placeholder="a.wright@wellnesspharma.com"
                          className="w-full px-4 py-3 rounded border border-[#E6ECE7] bg-[#FAF8F5] text-xs text-[#071912] focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="text-xs font-mono text-[#071912] uppercase tracking-wider">Phone / Mobile</label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 019-2834"
                          className="w-full px-4 py-3 rounded border border-[#E6ECE7] bg-[#FAF8F5] text-xs text-[#071912] focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="category" className="text-xs font-mono text-[#071912] uppercase tracking-wider">Inquiry Category *</label>
                      <select
                        id="category"
                        required
                        className="w-full px-4 py-3 rounded border border-[#E6ECE7] bg-[#FAF8F5] text-xs text-[#071912] focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                      >
                        <option value="botanical-extracts">Standardized Botanical Extracts</option>
                        <option value="custom-formulation">Custom R&D & Formulation Development</option>
                        <option value="spray-drying">Spray Drying & Particle Science</option>
                        <option value="contract-manufacturing">Contract Manufacturing / Bulk Output</option>
                        <option value="export-logistics">Export Trade & Regulatory Support</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-xs font-mono text-[#071912] uppercase tracking-wider">Inquiry Details / Specification Requirements *</label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        placeholder="Please describe your required target extract specs, quantity estimates, delivery destination, or active percentage requirements..."
                        className="w-full px-4 py-3 rounded border border-[#E6ECE7] bg-[#FAF8F5] text-xs text-[#071912] focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#071912] hover:bg-[#0B2219] text-[#C5A059] font-semibold text-xs tracking-wider uppercase py-4 rounded-sm transition-colors shadow-md"
                    >
                      <span>Submit Official Inquiry</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
