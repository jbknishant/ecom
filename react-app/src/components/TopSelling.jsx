import { Link } from 'react-router-dom';
import { SwiperSlide } from 'swiper/react';
import CardSwiper from './shared/CardSwiper.jsx';
import ProductCard from './shared/ProductCard.jsx';
import { TOP_SELLING } from '../data/index.js';

export default function TopSelling() {
  return (
    <section id="top-selling" aria-labelledby="top-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Popular</div>
            <h2 className="section-title" id="top-heading">Top Selling Products</h2>
            <p className="section-sub">Best-selling products loved by professionals worldwide</p>
          </div>
          <Link to="/products" className="view-all">View All →</Link>
        </div>

        <CardSwiper>
          {TOP_SELLING.map((item, i) => (
            <SwiperSlide key={i}>
              <ProductCard item={item} showRank />
            </SwiperSlide>
          ))}
        </CardSwiper>
      </div>
    </section>
  );
}
