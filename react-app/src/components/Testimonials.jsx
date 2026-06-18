import { SwiperSlide } from 'swiper/react';
import CardSwiper from './shared/CardSwiper.jsx';
import TestimonialCard from './shared/TestimonialCard.jsx';
import { TESTIMONIALS, CARD_BREAKPOINTS } from '../data/index.js';

const TESTI_BREAKPOINTS = {
  ...CARD_BREAKPOINTS,
  1024: { slidesPerView: 3, spaceBetween: 22 },
  1280: { slidesPerView: 3, spaceBetween: 24 },
};

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="test-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Reviews</div>
            <h2 className="section-title" id="test-heading">What Customers Say</h2>
            <p className="section-sub">Real feedback from our community of musicians and creators</p>
          </div>
          <a href="#" className="view-all">View All →</a>
        </div>

        <CardSwiper breakpoints={TESTI_BREAKPOINTS}>
          {TESTIMONIALS.map((item, i) => (
            <SwiperSlide key={i}>
              <TestimonialCard item={item} />
            </SwiperSlide>
          ))}
        </CardSwiper>
      </div>
    </section>
  );
}
