import { useEffect, useRef } from 'react';
import { ArrowDown, Star, Award, Users } from 'lucide-react';

const stats = [
  { icon: Users, value: '100+', label: 'Happy Clients' },
  { icon: Award, value: '5+', label: 'Years Experience' },
  { icon: Star, value: '200+', label: 'Projects Done' },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    setTimeout(() => {
      el.querySelectorAll('.hero-reveal').forEach((child, i) => {
        setTimeout(() => {
          (child as HTMLElement).style.opacity = '1';
          (child as HTMLElement).style.transform = 'none';
        }, i * 150);
      });
    }, 100);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #111111 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(212,175,55,0.15) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, rgba(212,175,55,0.08) 0%, transparent 40%)`,
        }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-5"
            style={{
              width: `${100 + i * 80}px`,
              height: `${100 + i * 80}px`,
              border: '1px solid #D4AF37',
              top: `${10 + i * 15}%`,
              right: `${5 + i * 3}%`,
              animation: `float ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div
              className="hero-reveal mb-6"
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              <span
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase px-4 py-2 border"
                style={{ borderColor: 'rgba(212,175,55,0.4)', color: '#D4AF37' }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: '#D4AF37' }}
                />
                Available for Projects
              </span>
            </div>

            <div
              className="hero-reveal"
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              <p className="text-white/50 text-sm font-medium tracking-[0.2em] uppercase mb-3">
                Hello, I'm
              </p>
              <h1 className="font-serif font-bold leading-tight mb-2" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
                Samuel{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #D4AF37, #E8C84A, #B8960E)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Egah
                </span>
              </h1>
              <h2 className="text-white/80 font-light tracking-wide mb-6" style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}>
                Graphic Designer &amp; Brand Strategist
              </h2>
            </div>

            <div
              className="hero-reveal"
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              <p className="text-white/55 leading-relaxed mb-10 max-w-lg" style={{ fontSize: '1rem' }}>
                I transform ideas into bold, visual stories that make brands unforgettable.
                From logos to full brand identities — I craft designs that speak, sell, and inspire.
              </p>
            </div>

            <div
              className="hero-reveal flex flex-wrap gap-4 mb-12"
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              <button
                onClick={() => scrollToSection('portfolio')}
                className="group px-8 py-4 font-semibold text-sm tracking-widest uppercase text-black transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{
                  backgroundColor: '#D4AF37',
                  boxShadow: '0 4px 24px rgba(212,175,55,0.3)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.backgroundColor = '#E8C84A';
                  (e.currentTarget).style.boxShadow = '0 8px 32px rgba(212,175,55,0.5)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.backgroundColor = '#D4AF37';
                  (e.currentTarget).style.boxShadow = '0 4px 24px rgba(212,175,55,0.3)';
                }}
              >
                View Portfolio
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 font-semibold text-sm tracking-widest uppercase border text-white transition-all duration-300 hover:scale-105"
                style={{ borderColor: 'rgba(255,255,255,0.2)' }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.borderColor = '#D4AF37';
                  (e.currentTarget).style.color = '#D4AF37';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.2)';
                  (e.currentTarget).style.color = '#fff';
                }}
              >
                Contact Me
              </button>
            </div>

            <div
              className="hero-reveal grid grid-cols-3 gap-6"
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex flex-col items-start">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon size={14} style={{ color: '#D4AF37' }} />
                    <span
                      className="text-2xl font-bold"
                      style={{ color: '#D4AF37' }}
                    >
                      {value}
                    </span>
                  </div>
                  <span className="text-white/50 text-xs tracking-wide uppercase">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="hero-reveal order-1 lg:order-2 flex justify-center lg:justify-end"
            style={{
              opacity: 0,
              transform: 'translateX(40px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
            }}
          >
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-full opacity-30 blur-2xl"
                style={{ backgroundColor: 'rgba(212,175,55,0.2)' }}
              />
              <div
                className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden"
                style={{
                  border: '2px solid rgba(212,175,55,0.4)',
                  boxShadow: '0 0 60px rgba(212,175,55,0.15)',
                }}
              >
                <img
                  src="https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775665467/ChatGPT_Image_Apr_8_2026_05_17_37_PM_wiwphm.png"
                  alt="Samuel Egah — Creative Designer"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)',
                  }}
                />
              </div>

              <div
                className="absolute -bottom-4 -right-4 px-5 py-3 text-black font-bold text-sm"
                style={{ backgroundColor: '#D4AF37' }}
              >
                <span className="block text-2xl font-bold leading-none">5+</span>
                <span className="text-xs font-medium tracking-wider uppercase opacity-80">Years Exp.</span>
              </div>

              <div
                className="absolute -top-4 -left-4 w-16 h-16 rounded-full flex items-center justify-center border-2"
                style={{
                  backgroundColor: '#111',
                  borderColor: 'rgba(212,175,55,0.4)',
                }}
              >
                <Star size={20} fill="#D4AF37" style={{ color: '#D4AF37' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors group"
        style={{ animation: 'float 3s ease-in-out infinite' }}
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll Down</span>
        <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
      </button>
    </section>
  );
}
