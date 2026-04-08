import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  Layers,
  FileImage,
  Monitor,
  Heart,
  Cake,
  Calendar,
  PenTool,
  Share2,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Layers,
    title: 'Brand Identity',
    description:
      'Complete brand identity systems including logos, color palettes, typography, and brand guidelines that define your business personality.',
  },
  {
    icon: FileImage,
    title: 'Flyer Designs',
    description:
      'Eye-catching promotional flyers for events, businesses, and campaigns that grab attention and communicate your message effectively.',
  },
  {
    icon: Monitor,
    title: 'Billboard Designs',
    description:
      'Large-format outdoor advertising designs that make a powerful statement and ensure maximum visibility for your brand.',
  },
  {
    icon: Heart,
    title: 'Wedding Card/Banners',
    description:
      'Elegant and romantic wedding stationery, invitation cards, and event banners that capture your special day\'s essence.',
  },
  {
    icon: Cake,
    title: 'Birthday Designs',
    description:
      'Vibrant and personalized birthday party materials, cards, banners, and event graphics that celebrate in style.',
  },
  {
    icon: Calendar,
    title: 'New Month/Year Designs',
    description:
      'Festive seasonal graphics, new year posts, monthly themed content, and celebratory designs for every occasion.',
  },
  {
    icon: PenTool,
    title: 'Logo Design',
    description:
      'Distinctive, memorable logo designs that embody your brand values and leave a lasting impression on your audience.',
  },
  {
    icon: Share2,
    title: 'Social Media Design',
    description:
      'Cohesive, on-brand social media graphics, templates, and content designs that boost engagement and grow your online presence.',
  },
];

export default function Services() {
  const sectionRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ backgroundColor: '#000' }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="section-reveal text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: '#D4AF37' }}>
            What I Offer
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4 text-white">
            Premium Services
          </h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p className="text-white/50 max-w-xl mx-auto text-sm leading-relaxed">
            From concept to creation, I deliver design solutions that elevate your brand and captivate your audience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="section-reveal group relative p-7 cursor-default transition-all duration-400"
                style={{
                  transitionDelay: `${index * 60}ms`,
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.background = 'rgba(212,175,55,0.05)';
                  el.style.borderColor = 'rgba(212,175,55,0.3)';
                  el.style.transform = 'translateY(-4px)';
                  el.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.background = 'rgba(255,255,255,0.02)';
                  el.style.borderColor = 'rgba(255,255,255,0.06)';
                  el.style.transform = 'translateY(0)';
                  el.style.boxShadow = 'none';
                }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center mb-5 transition-all duration-300"
                  style={{
                    background: 'rgba(212,175,55,0.1)',
                    border: '1px solid rgba(212,175,55,0.2)',
                  }}
                >
                  <Icon size={20} style={{ color: '#D4AF37' }} />
                </div>

                <h3 className="text-white font-semibold text-base mb-3 tracking-wide">
                  {service.title}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed">
                  {service.description}
                </p>

                <div
                  className="mt-5 flex items-center gap-2 text-xs font-medium tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: '#D4AF37' }}
                >
                  Learn More <ArrowRight size={12} />
                </div>

                <div
                  className="absolute bottom-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{ backgroundColor: '#D4AF37' }}
                />
              </div>
            );
          })}
        </div>

        <div className="section-reveal text-center mt-16">
          <p className="text-white/50 text-sm mb-6">
            Ready to bring your vision to life?
          </p>
          <button
            className="group inline-flex items-center gap-3 px-10 py-4 font-semibold text-sm tracking-widest uppercase text-black transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: '#D4AF37',
              boxShadow: '0 4px 24px rgba(212,175,55,0.25)',
            }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            onMouseEnter={(e) => {
              (e.currentTarget).style.backgroundColor = '#E8C84A';
              (e.currentTarget).style.boxShadow = '0 8px 40px rgba(212,175,55,0.4)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.backgroundColor = '#D4AF37';
              (e.currentTarget).style.boxShadow = '0 4px 24px rgba(212,175,55,0.25)';
            }}
          >
            Let's Work Together
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
