import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Phone, MessageCircle, Send, CheckCircle, Facebook, Instagram } from 'lucide-react';

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.631 5.903-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.22 8.22 0 004.79 1.52V6.76a4.85 4.85 0 01-1.02-.07z"/>
  </svg>
);

const socialLinks = [
  { icon: Facebook, label: 'Facebook', handle: 'Egah Samuel', href: '#' },
  { icon: Instagram, label: 'Instagram', handle: '@Egah Samuel', href: '#' },
  { icon: TikTokIcon, label: 'TikTok', handle: '@Egah Samuel', href: '#' },
  { icon: XIcon, label: 'X (Twitter)', handle: '@Egah Samuel', href: '#' },
];

export default function Contact() {
  const sectionRef = useScrollReveal<HTMLDivElement>();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #111111 100%)' }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, rgba(212,175,55,0.08) 0%, transparent 40%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="section-reveal text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: '#D4AF37' }}>
            Let's Connect
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4 text-white">
            Contact Me Today
          </h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p className="text-white/50 max-w-xl mx-auto text-sm leading-relaxed">
            Have a project in mind? Let's create something extraordinary together.
            Reach out and let's start a conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 section-reveal-left flex flex-col gap-8">
            <div>
              <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-3">
                <span
                  className="w-8 h-px"
                  style={{ backgroundColor: '#D4AF37' }}
                />
                Get In Touch
              </h3>

              <div className="space-y-5">
                <a
                  href="tel:+2349069146810"
                  className="flex items-center gap-4 p-5 group transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.3)';
                    (e.currentTarget).style.background = 'rgba(212,175,55,0.04)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.06)';
                    (e.currentTarget).style.background = 'rgba(255,255,255,0.02)';
                  }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}
                  >
                    <Phone size={18} style={{ color: '#D4AF37' }} />
                  </div>
                  <div>
                    <span className="text-white/40 text-xs tracking-wider uppercase block mb-1">Phone</span>
                    <span className="text-white font-medium text-sm">+234 (0) 9069146810</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/2349069146810"
                  className="flex items-center gap-4 p-5 group transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.3)';
                    (e.currentTarget).style.background = 'rgba(212,175,55,0.04)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.06)';
                    (e.currentTarget).style.background = 'rgba(255,255,255,0.02)';
                  }}
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}
                  >
                    <MessageCircle size={18} style={{ color: '#D4AF37' }} />
                  </div>
                  <div>
                    <span className="text-white/40 text-xs tracking-wider uppercase block mb-1">WhatsApp</span>
                    <span className="text-white font-medium text-sm">+234 (0) 9069146810</span>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5 flex items-center gap-3">
                <span className="w-8 h-px" style={{ backgroundColor: '#D4AF37' }} />
                Follow Me
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map(({ icon: Icon, label, handle }) => (
                  <button
                    key={label}
                    className="flex items-center gap-3 p-3 text-left transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.4)';
                      (e.currentTarget).style.background = 'rgba(212,175,55,0.05)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.06)';
                      (e.currentTarget).style.background = 'rgba(255,255,255,0.02)';
                    }}
                  >
                    <span style={{ color: '#D4AF37' }}>
                      <Icon size={16} />
                    </span>
                    <div>
                      <span className="text-white/40 text-xs block leading-none mb-0.5">{label}</span>
                      <span className="text-white/70 text-xs font-medium">{handle}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 section-reveal-right">
            <div
              className="p-8 md:p-10"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: 'rgba(212,175,55,0.15)', border: '2px solid #D4AF37' }}
                  >
                    <CheckCircle size={28} style={{ color: '#D4AF37' }} />
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-2">Message Sent!</h3>
                  <p className="text-white/50 text-sm">
                    Thank you for reaching out. I'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-white/50 text-xs tracking-wider uppercase block mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-300"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)',
                        }}
                        onFocus={(e) => {
                          (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.5)';
                          (e.currentTarget).style.background = 'rgba(212,175,55,0.03)';
                        }}
                        onBlur={(e) => {
                          (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.1)';
                          (e.currentTarget).style.background = 'rgba(255,255,255,0.04)';
                        }}
                      />
                    </div>
                    <div>
                      <label className="text-white/50 text-xs tracking-wider uppercase block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-300"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)',
                        }}
                        onFocus={(e) => {
                          (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.5)';
                          (e.currentTarget).style.background = 'rgba(212,175,55,0.03)';
                        }}
                        onBlur={(e) => {
                          (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.1)';
                          (e.currentTarget).style.background = 'rgba(255,255,255,0.04)';
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-white/50 text-xs tracking-wider uppercase block mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Logo Design Project"
                      className="w-full px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-300"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                      onFocus={(e) => {
                        (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.5)';
                        (e.currentTarget).style.background = 'rgba(212,175,55,0.03)';
                      }}
                      onBlur={(e) => {
                        (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.1)';
                        (e.currentTarget).style.background = 'rgba(255,255,255,0.04)';
                      }}
                    />
                  </div>

                  <div>
                    <label className="text-white/50 text-xs tracking-wider uppercase block mb-2">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-300 resize-none"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                      onFocus={(e) => {
                        (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.5)';
                        (e.currentTarget).style.background = 'rgba(212,175,55,0.03)';
                      }}
                      onBlur={(e) => {
                        (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.1)';
                        (e.currentTarget).style.background = 'rgba(255,255,255,0.04)';
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 font-semibold text-sm tracking-widest uppercase text-black flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: '#D4AF37',
                      boxShadow: '0 4px 24px rgba(212,175,55,0.25)',
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) (e.currentTarget).style.backgroundColor = '#E8C84A';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget).style.backgroundColor = '#D4AF37';
                    }}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
