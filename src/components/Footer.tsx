import { Facebook, Instagram, Phone, ArrowUp } from 'lucide-react';

const XIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.631 5.903-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TikTokIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.22 8.22 0 004.79 1.52V6.76a4.85 4.85 0 01-1.02-.07z"/>
  </svg>
);

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: TikTokIcon, href: '#', label: 'TikTok' },
  { icon: XIcon, href: '#', label: 'X (Twitter)' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: '#000', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="mb-4">
              <span className="text-xs font-light tracking-[0.3em] uppercase text-white/40 block mb-0.5">
                Elite Digital
              </span>
              <span
                className="text-2xl font-bold tracking-widest uppercase"
                style={{ color: '#D4AF37' }}
              >
                Creative
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Turning ideas into bold visual stories. Premium design services for brands that demand excellence.
            </p>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Phone size={13} style={{ color: '#D4AF37' }} />
              <span>+234 (0) 9069146810</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-white/50 text-sm hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span
                      className="w-4 h-px transition-all duration-300 group-hover:w-6"
                      style={{ backgroundColor: '#D4AF37' }}
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Follow Me
            </h4>
            <div className="flex flex-col gap-3 mb-8">
              {socialLinks.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className="flex items-center gap-3 text-white/50 hover:text-white transition-colors duration-200 group text-sm"
                >
                  <span
                    className="w-8 h-8 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: 'rgba(212,175,55,0.08)',
                      border: '1px solid rgba(212,175,55,0.15)',
                    }}
                  >
                    <span style={{ color: '#D4AF37' }}>
                      <Icon />
                    </span>
                  </span>
                  {label}
                </button>
              ))}
            </div>

            <div
              className="p-5"
              style={{
                background: 'rgba(212,175,55,0.05)',
                border: '1px solid rgba(212,175,55,0.15)',
              }}
            >
              <p className="text-white/60 text-xs leading-relaxed">
                Ready to elevate your brand?{' '}
                <button
                  onClick={() => handleNav('#contact')}
                  className="font-semibold transition-colors hover:underline"
                  style={{ color: '#D4AF37' }}
                >
                  Let's talk.
                </button>
              </p>
            </div>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Elite Digital Creative — Samuel Egah. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Designed & Built with passion in Abuja, Nigeria
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 flex items-center justify-center border transition-all duration-300 hover:scale-110 group"
            style={{ borderColor: 'rgba(212,175,55,0.3)', color: '#D4AF37' }}
            onMouseEnter={(e) => {
              (e.currentTarget).style.backgroundColor = '#D4AF37';
              (e.currentTarget).style.color = '#000';
              (e.currentTarget as HTMLButtonElement).querySelector('svg')!.style.color = '#000';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.backgroundColor = 'transparent';
              (e.currentTarget).style.color = '#D4AF37';
            }}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
