import { SwiperSlide } from 'swiper/react';
import CardSwiper from './shared/CardSwiper.jsx';
import VendorCard from './shared/VendorCard.jsx';
import { VENDORS, CARD_BREAKPOINTS } from '../data/index.js';

const VENDOR_BREAKPOINTS = {
  ...CARD_BREAKPOINTS,
  1024: { slidesPerView: 3, spaceBetween: 22 },
  1280: { slidesPerView: 3, spaceBetween: 24 },
};

export default function Vendors() {
  return (
    <section className="alt-bg" id="vendors" aria-labelledby="vend-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Partners</div>
            <h2 className="section-title" id="vend-heading">Top Vendors</h2>
            <p className="section-sub">Trusted suppliers delivering world-class audio equipment</p>
          </div>
          <a href="#" className="view-all">View All →</a>
        </div>

        <CardSwiper breakpoints={VENDOR_BREAKPOINTS}>
          {VENDORS.map((vendor, i) => (
            <SwiperSlide key={i}>
              <VendorCard vendor={vendor} />
            </SwiperSlide>
          ))}
        </CardSwiper>
      </div>
    </section>
  );
}
