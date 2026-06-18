require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const pool = require('../config/db');

const PRODUCTS = [
  { id: 1,  name: 'Pro Headset X1',    category: 'headphones',  price: 299, old_price: 349,  emoji: '🎧', css_class: 'ci1',  badge: 'new',     rating: 4.8, reviews_count: 1240 },
  { id: 2,  name: 'Studio Monitor S4', category: 'monitors',    price: 449, old_price: 499,  emoji: '🔊', css_class: 'ci2',  badge: 'hot',     rating: 4.9, reviews_count: 890  },
  { id: 3,  name: 'Bass Amp BA500',    category: 'amps',        price: 599, old_price: 699,  emoji: '🎸', css_class: 'ci5',  badge: 'sale',    rating: 4.7, reviews_count: 540  },
  { id: 4,  name: 'MIDI Pro 61',       category: 'midi',        price: 249, old_price: null, emoji: '🎹', css_class: 'ci9',  badge: 'new',     rating: 4.6, reviews_count: 720  },
  { id: 5,  name: 'Vocal Booth Kit',   category: 'accessories', price: 189, old_price: 220,  emoji: '🎤', css_class: 'ci4',  badge: null,      rating: 4.5, reviews_count: 310  },
  { id: 6,  name: 'Reference Cans R1', category: 'headphones',  price: 379, old_price: 420,  emoji: '🎧', css_class: 'ci7',  badge: 'hot',     rating: 4.9, reviews_count: 650  },
  { id: 7,  name: 'Ribbon Mic RM2',    category: 'accessories', price: 329, old_price: null, emoji: '🎙️', css_class: 'ci3',  badge: 'limited', rating: 4.7, reviews_count: 280  },
  { id: 8,  name: 'Tube Amp T200',     category: 'amps',        price: 899, old_price: 999,  emoji: '🎸', css_class: 'ci12', badge: 'sale',    rating: 4.8, reviews_count: 190  },
  { id: 9,  name: 'Compact MIDI 25',   category: 'midi',        price: 129, old_price: null, emoji: '🎹', css_class: 'ci11', badge: null,      rating: 4.4, reviews_count: 480  },
  { id: 10, name: 'Studio Sub S8',     category: 'monitors',    price: 279, old_price: 320,  emoji: '🔊', css_class: 'ci10', badge: 'sale',    rating: 4.6, reviews_count: 340  },
  { id: 11, name: 'XLR Cable Pack',    category: 'accessories', price: 49,  old_price: null, emoji: '🔌', css_class: 'ci6',  badge: null,      rating: 4.5, reviews_count: 920  },
  { id: 12, name: 'DJ Headphones DX',  category: 'headphones',  price: 219, old_price: 259,  emoji: '🎧', css_class: 'ci8',  badge: 'hot',     rating: 4.7, reviews_count: 560  },
];

async function seed() {
  console.log('Seeding products...');
  for (const p of PRODUCTS) {
    await pool.query(
      `INSERT INTO products (id, name, category, price, old_price, emoji, css_class, badge, rating, reviews_count, stock)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 100)
       ON DUPLICATE KEY UPDATE name = VALUES(name)`,
      [p.id, p.name, p.category, p.price, p.old_price ?? null, p.emoji, p.css_class, p.badge ?? null, p.rating, p.reviews_count]
    );
  }
  console.log(`✓ Seeded ${PRODUCTS.length} products.`);
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
