import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ExternalLink } from 'lucide-react';

const categories = [
  'All',
  'Brand Identity',
  'Flyer Designs',
  'Billboard Designs',
  'Wedding & Events',
  'Birthday Designs',
  'New Month/Year',
  'Logo Design',
  'Social Media',
];

const portfolioItems = [
  {
    id: 1,
    category: 'Brand Identity',
    title: 'Luxury Brand Identity',
    subtitle: 'Complete Branding System',
    image: 'https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775682247/brand-identity_v1ojat.jpg',
  },
  {
    id: 2,
    category: 'Flyer Designs',
    title: 'Event Promotion Flyer',
    subtitle: 'Digital & Print Ready',
    image: 'https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775682253/flyer-design-3_vf5gqa.jpg',
  },
  {
    id: 3,
    category: 'Billboard Designs',
    title: 'Outdoor Billboard',
    subtitle: 'Large Format Design',
    image: 'https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775682244/bill-boards_axnhad.jpg',
  },
  {
    id: 4,
    category: 'Wedding & Events',
    title: 'Elegant Wedding Invite',
    subtitle: 'Premium Stationery',
    image: 'https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775682255/wedding-card_fwuuef.jpg',
  },
  {
    id: 5,
    category: 'Birthday Designs',
    title: 'Birthday Celebration',
    subtitle: 'Party Graphics',
    image: 'https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775682246/birthday-designs_ajmqp5.jpg',
  },
  {
    id: 6,
    category: 'New Month/Year',
    title: 'New Year Graphics',
    subtitle: 'Festive Designs',
    image: 'https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775682254/new-month_or902i.jpg',
  },
  {
    id: 7,
    category: 'Logo Design',
    title: 'Modern Logo Suite',
    subtitle: 'Brand Mark Design',
    image: 'https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775682253/logo-design_fpodv7.jpg',
  },
  {
    id: 8,
    category: 'Social Media',
    title: 'Social Media Pack',
    subtitle: 'Content Templates',
    image: 'https://res.cloudinary.com/dx2bbdxnw/image/upload/v1775665359/social-media_efrowr.jpg',
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useScrollReveal<HTMLDivElement>();

  const filtered =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a0a0a 0%, #0d0d0d 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(212,175,55,0.3) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="section-reveal text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: '#D4AF37' }}>
            My Work
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4 text-white">
            My Portfolio
          </h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p className="text-white/50 max-w-xl mx-auto text-sm leading-relaxed">
            A curated selection of projects that showcase my design expertise and creative vision.
          </p>
        </div>

        <div className="section-reveal flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300"
              style={
                activeCategory === cat
                  ? {
                      backgroundColor: '#D4AF37',
                      color: '#000',
                    }
                  : {
                      backgroundColor: 'transparent',
                      color: 'rgba(255,255,255,0.5)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }
              }
              onMouseEnter={(e) => {
                if (activeCategory !== cat) {
                  (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.4)';
                  (e.currentTarget).style.color = '#D4AF37';
                }
              }}
              onMouseLeave={(e) => {
                if (activeCategory !== cat) {
                  (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.1)';
                  (e.currentTarget).style.color = 'rgba(255,255,255,0.5)';
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden cursor-pointer"
              style={{
                border: '1px solid rgba(255,255,255,0.06)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.borderColor = 'rgba(212,175,55,0.3)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.06)';
              }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div
                className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-all duration-400"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 50%, transparent 100%)',
                }}
              >
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                  <span
                    className="text-xs font-semibold tracking-[0.2em] uppercase mb-2 block"
                    style={{ color: '#D4AF37' }}
                  >
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-base mb-1">{item.title}</h3>
                  <p className="text-white/60 text-xs mb-4">{item.subtitle}</p>
                  <div
                    className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase py-2 px-4 border transition-colors"
                    style={{ borderColor: 'rgba(212,175,55,0.5)', color: '#D4AF37' }}
                  >
                    View Project <ExternalLink size={12} />
                  </div>
                </div>
              </div>

              <div
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8 flex items-center justify-center"
                style={{ backgroundColor: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.4)' }}
              >
                <ExternalLink size={12} style={{ color: '#D4AF37' }} />
              </div>
            </div>
          ))}
        </div>

        <div className="section-reveal text-center mt-14">
          <p className="text-white/40 text-sm mb-4">Want to see more of my work?</p>
          <button
            className="px-8 py-3 text-sm font-semibold tracking-widest uppercase border transition-all duration-300 hover:scale-105"
            style={{ borderColor: 'rgba(212,175,55,0.4)', color: '#D4AF37' }}
            onMouseEnter={(e) => {
              (e.currentTarget).style.backgroundColor = '#D4AF37';
              (e.currentTarget).style.color = '#000';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.backgroundColor = 'transparent';
              (e.currentTarget).style.color = '#D4AF37';
            }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
}
