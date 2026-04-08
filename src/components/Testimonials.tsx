import { useState, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Amara Okonkwo',
    role: 'CEO, Amara Beauty Co.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'Samuel completely transformed our brand. The logo and identity he created for us perfectly captures our essence. Our clients constantly compliment our new look. Best investment we made!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Chidi Nwosu',
    role: 'Event Planner, Luxe Events',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'Working with Samuel was an incredible experience. He delivered stunning event flyers and banners that helped sell out our event within days. His creativity is unmatched.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Fatima Abdullahi',
    role: 'Fashion Designer',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'Samuel is gifted! He designed my wedding collection lookbook and social media content. Every piece was flawless and exactly what I envisioned. Highly recommended!',
    rating: 5,
  },
  {
    id: 4,
    name: 'Emeka Eze',
    role: 'Founder, TechStart Abuja',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'Our startup\'s brand identity by Samuel gave us the professional edge we needed. Investors actually commented on how polished and credible our brand looks. Pure talent.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Ngozi Adeleke',
    role: 'Restaurant Owner',
    image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'From our menu designs to social media graphics, Samuel handled everything perfectly. Our restaurant\'s Instagram engagement tripled after his redesign. Truly talented!',
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    const interval = setInterval(() => {
      goNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [current]);

  const goNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
      setIsAnimating(false);
    }, 300);
  };

  const goPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setIsAnimating(false);
    }, 300);
  };

  const active = testimonials[current];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
      style={{ backgroundColor: '#000' }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 60%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="section-reveal text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: '#D4AF37' }}>
            Client Love
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-4 text-white">
            What Clients Say
          </h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p
            className="text-lg font-semibold tracking-wide"
            style={{ color: '#D4AF37' }}
          >
            100+ Satisfied Clients — You can be the next.
          </p>
        </div>

        <div className="section-reveal max-w-4xl mx-auto">
          <div
            className="relative p-10 md:p-14 transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(212,175,55,0.2)',
              boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
              opacity: isAnimating ? 0 : 1,
              transform: isAnimating ? 'translateY(10px)' : 'translateY(0)',
            }}
          >
            <div className="absolute top-8 left-10 opacity-20">
              <Quote size={60} style={{ color: '#D4AF37' }} />
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
              <div className="flex-shrink-0">
                <div
                  className="w-20 h-20 rounded-full overflow-hidden"
                  style={{ border: '2px solid rgba(212,175,55,0.4)' }}
                >
                  <img
                    src={active.image}
                    alt={active.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex-1">
                <div className="flex gap-1 mb-4">
                  {[...Array(active.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#D4AF37" style={{ color: '#D4AF37' }} />
                  ))}
                </div>
                <p className="text-white/75 leading-relaxed text-base md:text-lg mb-6 italic">
                  "{active.text}"
                </p>
                <div>
                  <span className="font-semibold text-white block">{active.name}</span>
                  <span className="text-sm" style={{ color: '#D4AF37' }}>{active.role}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="h-1 transition-all duration-300"
                  style={{
                    width: i === current ? '32px' : '8px',
                    backgroundColor: i === current ? '#D4AF37' : 'rgba(255,255,255,0.2)',
                    borderRadius: '2px',
                  }}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={goPrev}
                className="w-11 h-11 flex items-center justify-center border transition-all duration-300 hover:scale-105"
                style={{ borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.6)' }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.borderColor = '#D4AF37';
                  (e.currentTarget).style.color = '#D4AF37';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.15)';
                  (e.currentTarget).style.color = 'rgba(255,255,255,0.6)';
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={goNext}
                className="w-11 h-11 flex items-center justify-center border transition-all duration-300 hover:scale-105"
                style={{ borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.6)' }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.borderColor = '#D4AF37';
                  (e.currentTarget).style.color = '#D4AF37';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.15)';
                  (e.currentTarget).style.color = 'rgba(255,255,255,0.6)';
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="section-reveal grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-16 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          {[
            { value: '100+', label: 'Happy Clients' },
            { value: '200+', label: 'Projects Done' },
            { value: '5+', label: 'Years of Experience' },
            { value: '8', label: 'Service Categories' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-4xl font-bold mb-2"
                style={{ color: '#D4AF37' }}
              >
                {stat.value}
              </div>
              <div className="text-white/50 text-xs tracking-wider uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
