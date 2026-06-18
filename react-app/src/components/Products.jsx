import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SwiperSlide } from 'swiper/react';
import CardSwiper from './shared/CardSwiper.jsx';
import ProductCard from './shared/ProductCard.jsx';
import { PRODUCTS, CATEGORIES } from '../data/index.js';

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.cat === activeFilter);

  return (
    <section className="alt-bg" id="products" aria-labelledby="prod-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Explore</div>
            <h2 className="section-title" id="prod-heading">Our Products</h2>
            <p className="section-sub">Browse our curated collection of professional audio gear</p>
          </div>
          <Link to="/products" className="view-all">View All →</Link>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Product categories">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`ftab${activeFilter === cat ? ' active' : ''}`}
              role="tab"
              aria-selected={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <CardSwiper key={activeFilter}>
          {filtered.map((item, i) => (
            <SwiperSlide key={i}>
              <ProductCard item={item} />
            </SwiperSlide>
          ))}
        </CardSwiper>
      </div>
    </section>
  );
}
