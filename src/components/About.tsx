import { useScrollReveal } from '../hooks/useScrollReveal';
import { CheckCircle, MapPin, Briefcase, Heart } from 'lucide-react';

const highlights = [
  'Brand Identity Design',
  'Logo & Visual Design',
  'Digital & Print Media',
  'Social Media Graphics',
  'Billboard & Outdoor Ads',
  'Wedding & Event Design',
];

export default function About() {
  const sectionRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 50%, rgba(212,175,55,0.3) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="section-reveal text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: '#D4AF37' }}>
            Who I Am
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4 text-white">
            About Me
          </h2>
          <div className="gold-line w-24 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="section-reveal-left relative">
            <div className="relative">
              <div
                className="absolute -inset-3 opacity-20 rounded-sm"
                style={{
                  background: 'linear-gradient(135deg, #D4AF37, transparent)',
                  transform: 'rotate(2deg)',
                }}
              />
              <div
                className="relative overflow-hidden"
                style={{
                  border: '1px solid rgba(212,175,55,0.2)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                }}
              >
                <img
                  src="https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775683327/Gemini_Generated_Image_r4ymy7r4ymy7r4ym_rj1j8v.png"
                  alt="Samuel Egah working on design"
                  className="w-full h-96 object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)',
                  }}
                />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 text-white/80">
                    <MapPin size={14} style={{ color: '#D4AF37' }} />
                    <span className="text-sm font-medium">Abuja, Nigeria</span>
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-6 -right-6 p-5 hidden md:block"
                style={{
                  backgroundColor: '#111',
                  border: '1px solid rgba(212,175,55,0.3)',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                }}
              >
                <div className="text-center">
                  <span className="block text-3xl font-bold" style={{ color: '#D4AF37' }}>100+</span>
                  <span className="text-xs text-white/60 tracking-wider uppercase">Satisfied Clients</span>
                </div>
              </div>
            </div>
          </div>

          <div className="section-reveal-right">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase size={18} style={{ color: '#D4AF37' }} />
              <span className="text-sm tracking-[0.2em] uppercase text-white/50">My Story</span>
            </div>

            <h3 className="font-serif text-3xl font-bold text-white mb-6 leading-snug">
              Turning Ideas Into{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #D4AF37, #E8C84A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Bold Visual Stories
              </span>
            </h3>

            <div className="space-y-5 text-white/65 leading-relaxed text-sm mb-8">
              <p>
                I'm Samuel Egah, a passionate creative designer based in Abuja, Nigeria. I specialize in turning ideas
                into bold, visual stories through branding, graphics, and digital design. My goal is to help individuals
                and businesses build strong, lasting identities that truly stand out.
              </p>
              <p>
                Over the years, I've grown from experimenting with design tools to mastering how to communicate visually
                and emotionally through design. I love learning, teaching, and constantly exploring new creative approaches
                that make every project stand out.
              </p>
              <p>
                When I'm not designing, I'm usually sharing design tips, studying trends, or inspiring young designers
                to find their voice and creativity in the digital space.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle size={14} style={{ color: '#D4AF37' }} />
                  <span className="text-white/70 text-xs font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                className="px-8 py-3 text-sm font-semibold tracking-widest uppercase text-black transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#D4AF37' }}
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.backgroundColor = '#E8C84A';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.backgroundColor = '#D4AF37';
                }}
              >
                My Services
              </button>
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <Heart size={14} style={{ color: '#D4AF37' }} />
                <span>Crafted with passion</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
