import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { Phone, Mail, Instagram, Send, ArrowUpRight, CheckCircle2, Copy, Check } from 'lucide-react';

interface ContactProps {
  initialScope?: string;
}

export default function Contact({ initialScope }: ContactProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    projectType: 'Reel Editing',
    budget: initialScope || 'Single Video / Reel',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('kt370958@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const generateMailto = () => {
    const subject = encodeURIComponent(`Project Inquiry: ${formData.projectType} — ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Saksham,\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProject Type: ${formData.projectType}\nScope: ${formData.budget}\n\nMessage:\n${formData.message}`
    );
    return `mailto:kt370958@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 sm:py-32 bg-[#F2F2F2] text-[#1A1A1A] overflow-hidden border-t-2 border-[#1A1A1A] gsap-section-reveal"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-10 pb-4 border-b border-[#1A1A1A]">
          <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 font-bold">
            07 // DIRECT INQUIRIES &amp; BOOKING
          </span>
          <span className="font-mono text-xs opacity-40">[COMMISSION REQUEST]</span>
        </div>

        {/* Header Block */}
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#1A1A1A] leading-[0.9]">
            <span className="block uppercase">
              HAVE A
            </span>
            <span className="font-serif-display italic block font-light text-[#1A1A1A]/80">
              STORY TO TELL?
            </span>
          </h2>
          <p className="font-serif-display italic text-lg sm:text-2xl text-[#1A1A1A]/80 mt-4 max-w-2xl font-normal">
            &ldquo;Let&apos;s turn your idea into something people remember.&rdquo;
          </p>
        </div>

        {/* Contact Layout: Direct Details + Clean Form (Geometric Balance) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Confirmed Contact Details & Direct CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              
              {/* Phone Card */}
              <div className="p-6 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[6px_6px_0px_#1A1A1A]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] tracking-widest uppercase opacity-60 font-bold">
                    DIRECT CALL / WHATSAPP
                  </span>
                  <Phone className="w-4 h-4 text-[#1A1A1A]" />
                </div>
                <a
                  href="tel:6262680497"
                  className="font-mono text-2xl font-bold text-[#1A1A1A] hover:opacity-60 transition-opacity block"
                >
                  6262680497
                </a>
                <p className="text-xs text-[#1A1A1A]/70 mt-1 font-sans">
                  Fastest response for urgent projects, reel shoots, and edits.
                </p>
              </div>

              {/* Email Card */}
              <div className="p-6 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[6px_6px_0px_#1A1A1A]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] tracking-widest uppercase opacity-60 font-bold">
                    OFFICIAL EMAIL
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={handleCopyEmail}
                      title="Copy email to clipboard"
                      className="p-1 rounded text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <Mail className="w-4 h-4 text-[#1A1A1A]" />
                  </div>
                </div>
                <a
                  href="mailto:kt370958@gmail.com"
                  className="font-mono text-lg sm:text-xl font-bold text-[#1A1A1A] hover:opacity-60 transition-opacity break-all"
                >
                  kt370958@gmail.com
                </a>
                <p className="text-xs text-[#1A1A1A]/70 mt-1 font-sans">
                  For footage drive links, project briefs, and detailed proposals.
                </p>
              </div>

              {/* Instagram Card */}
              <div className="p-6 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[6px_6px_0px_#1A1A1A]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] tracking-widest uppercase opacity-60 font-bold">
                    INSTAGRAM MESSAGING
                  </span>
                  <Instagram className="w-4 h-4 text-[#1A1A1A]" />
                </div>
                <div className="space-y-1.5 font-mono text-sm font-bold">
                  <a
                    href="https://instagram.com/cinemawithsakshamm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[#1A1A1A] hover:opacity-60 transition-opacity"
                  >
                    <span>@cinemawithsakshamm</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://instagram.com/skywithsakshamm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[#1A1A1A] hover:opacity-60 transition-opacity"
                  >
                    <span>@skywithsakshamm</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Direct Instant Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:6262680497"
                id="call-now-button"
                className="flex-1 min-w-[140px] py-3.5 text-center bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] font-mono text-xs tracking-wider uppercase font-bold hover:bg-transparent hover:text-[#1A1A1A] transition-all"
              >
                CALL NOW
              </a>
              <a
                href="mailto:kt370958@gmail.com"
                id="send-email-button"
                className="flex-1 min-w-[140px] py-3.5 text-center bg-transparent border-2 border-[#1A1A1A] text-[#1A1A1A] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-all"
              >
                SEND AN EMAIL
              </a>
            </div>
          </div>

          {/* Right Column: Clean Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A]">
              
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-[#1A1A1A]">
                    INQUIRY READY
                  </h3>
                  <p className="font-sans text-sm text-[#1A1A1A]/80 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="font-bold">{formData.name}</strong>. Click below to open this drafted inquiry directly in your email client to dispatch to Saksham:
                  </p>
                  
                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <a
                      href={generateMailto()}
                      className="px-6 py-3.5 bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] font-mono text-xs tracking-wider uppercase font-bold hover:bg-transparent hover:text-[#1A1A1A] transition-colors"
                    >
                      OPEN IN EMAIL CLIENT
                    </a>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-3.5 border-2 border-[#1A1A1A] text-[#1A1A1A] text-xs font-mono uppercase font-bold hover:bg-[#E5E5E5]"
                    >
                      EDIT DETAILS
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b-2 border-[#1A1A1A] pb-4 mb-2">
                    <h3 className="text-2xl font-black uppercase tracking-tight text-[#1A1A1A]">
                      PROJECT INQUIRY FORM
                    </h3>
                    <p className="font-sans text-xs text-[#1A1A1A]/60 mt-1">
                      Fill in your specifications. Saksham typically responds within 24 hours.
                    </p>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono font-bold tracking-wider uppercase mb-2 text-[#1A1A1A]">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold tracking-wider uppercase mb-2 text-[#1A1A1A]">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@brand.com"
                        className="w-full px-4 py-3 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                      />
                    </div>
                  </div>

                  {/* Phone & Project Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono font-bold tracking-wider uppercase mb-2 text-[#1A1A1A]">
                        PHONE / WHATSAPP
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold tracking-wider uppercase mb-2 text-[#1A1A1A]">
                        PROJECT TYPE
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] cursor-pointer"
                      >
                        <option value="Reel Editing">Reel Editing</option>
                        <option value="Video Editing">Video Editing</option>
                        <option value="Filmmaking">Filmmaking</option>
                        <option value="Social Media Content">Social Media Content</option>
                        <option value="Cinematic Video">Cinematic Video</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Scope / Requirement */}
                  <div>
                    <label className="block text-xs font-mono font-bold tracking-wider uppercase mb-2 text-[#1A1A1A]">
                      PROJECT SCOPE / REQUIREMENT
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {['Single Video / Reel', 'Multiple Reels Pack', 'Full Video Production', 'Custom Inquiry'].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`py-2.5 px-3 text-xs font-mono font-bold tracking-wider border-2 border-[#1A1A1A] transition-all text-center ${
                            formData.budget === b
                              ? 'bg-[#1A1A1A] text-[#F2F2F2]'
                              : 'bg-[#F2F2F2] text-[#1A1A1A] hover:bg-[#E0E0E0]'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono font-bold tracking-wider uppercase mb-2 text-[#1A1A1A]">
                      PROJECT DETAILS &amp; VISION
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell Saksham about your footage, intended vibe, reference accounts, or timeline requirements..."
                      className="w-full px-4 py-3 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A] text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="contact-form-submit-btn"
                    className="w-full py-4 bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] font-mono text-xs tracking-widest uppercase font-bold flex items-center justify-center gap-2 hover:bg-transparent hover:text-[#1A1A1A] transition-all duration-200"
                  >
                    <span>LET&apos;S TALK</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[11px] text-[#1A1A1A]/50 text-center font-mono">
                    *Client-side formatted for direct email / WhatsApp dispatch.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
