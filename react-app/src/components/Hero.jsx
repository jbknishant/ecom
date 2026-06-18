import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const SLIDES = [
  {
    cls: 'hs1', vcls: 'hv1', emoji: '🎧',
    badge: 'New Collection 2026',
    title: <>Sound That<br /><span>Moves You</span></>,
    desc:  'Professional-grade studio headphones engineered for the most demanding listening sessions. Experience audio the way it was meant to be heard.',
    cta1: { to: '/products?cat=headphones', label: 'Shop Headphones' },
    cta2: { href: '#top-selling',           label: 'Best Sellers'    },
  },
  {
    cls: 'hs2', vcls: 'hv2', emoji: '🎚️',
    badge: 'Studio Series',
    title: <>Build Your<br /><span>Dream Studio</span></>,
    desc:  'From reference monitors to acoustic treatment — everything you need to create a world-class recording environment at home or in a professional studio.',
    cta1: { to: '/products',  label: 'Explore Gear' },
    cta2: { href: '#vendors', label: 'Our Vendors'  },
  },
  {
    cls: 'hs3', vcls: 'hv3', emoji: '🎹',
    badge: 'Limited Edition',
    title: <>Play Without<br /><span>Limits</span></>,
    desc:  'MIDI controllers and synthesizers that let your creativity flow. From beginner-friendly to studio-professional, find your perfect instrument today.',
    cta1: { to: '/products?cat=midi', label: 'Shop MIDI Gear' },
    cta2: { href: '#testimonials',    label: 'Read Reviews'   },
  },
];

export default function Hero() {
  return (
    <section className="hero" id="home" aria-label="Featured promotions">
      <Swiper
        className="hero-swiper"
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        loop
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
      >
        {SLIDES.map((s, i) => (
          <SwiperSlide key={i} className={`hero-slide ${s.cls}`}>
            <div className="hero-glow" />
            <div className="hero-content">
              <div className="hero-badge">{s.badge}</div>
              <h1 className="hero-title">{s.title}</h1>
              <p className="hero-desc">{s.desc}</p>
              <div className="hero-btns">
                {s.cta1.to
                  ? <Link to={s.cta1.to} className="btn-primary">{s.cta1.label}</Link>
                  : <a href={s.cta1.href} className="btn-primary">{s.cta1.label}</a>
                }
                {s.cta2.to
                  ? <Link to={s.cta2.to} className="btn-ghost">{s.cta2.label}</Link>
                  : <a href={s.cta2.href} className="btn-ghost">{s.cta2.label}</a>
                }
              </div>
            </div>
            <div className={`hero-visual ${s.vcls}`}>{s.emoji}</div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
