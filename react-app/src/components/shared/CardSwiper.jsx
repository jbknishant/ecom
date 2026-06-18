import { useState } from 'react';
import { Swiper } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { CARD_BREAKPOINTS } from '../../data/index.js';
import 'swiper/css';
import 'swiper/css/pagination';

export default function CardSwiper({ children, breakpoints = CARD_BREAKPOINTS }) {
  const [swiper, setSwiper] = useState(null);

  return (
    <div className="swiper-wrap">
      <Swiper
        className="cards-swiper"
        modules={[Navigation, Pagination]}
        slidesPerView={1}
        spaceBetween={20}
        pagination={{ clickable: true }}
        breakpoints={breakpoints}
        onSwiper={setSwiper}
      >
        {children}
      </Swiper>
      <button className="snav snav-prev" onClick={() => swiper?.slidePrev()} aria-label="Previous">‹</button>
      <button className="snav snav-next" onClick={() => swiper?.slideNext()} aria-label="Next">›</button>
    </div>
  );
}
