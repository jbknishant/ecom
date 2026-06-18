export const PRODUCTS = [
  { id: 1,  name: 'Pro Headset X1',    cat: 'headphones',  price: 299, old: 349,  r: 4.8, rv: 1240, badge: 'new',     e: '🎧', ci: 'ci1'  },
  { id: 2,  name: 'Studio Monitor S4', cat: 'monitors',    price: 449, old: 499,  r: 4.9, rv: 890,  badge: 'hot',     e: '🔊', ci: 'ci2'  },
  { id: 3,  name: 'Bass Amp BA500',    cat: 'amps',        price: 599, old: 699,  r: 4.7, rv: 540,  badge: 'sale',    e: '🎸', ci: 'ci5'  },
  { id: 4,  name: 'MIDI Pro 61',       cat: 'midi',        price: 249, old: null, r: 4.6, rv: 720,  badge: 'new',     e: '🎹', ci: 'ci9'  },
  { id: 5,  name: 'Vocal Booth Kit',   cat: 'accessories', price: 189, old: 220,  r: 4.5, rv: 310,  badge: null,      e: '🎤', ci: 'ci4'  },
  { id: 6,  name: 'Reference Cans R1', cat: 'headphones',  price: 379, old: 420,  r: 4.9, rv: 650,  badge: 'hot',     e: '🎧', ci: 'ci7'  },
  { id: 7,  name: 'Ribbon Mic RM2',    cat: 'accessories', price: 329, old: null, r: 4.7, rv: 280,  badge: 'limited', e: '🎙️', ci: 'ci3'  },
  { id: 8,  name: 'Tube Amp T200',     cat: 'amps',        price: 899, old: 999,  r: 4.8, rv: 190,  badge: 'sale',    e: '🎸', ci: 'ci12' },
  { id: 9,  name: 'Compact MIDI 25',   cat: 'midi',        price: 129, old: null, r: 4.4, rv: 480,  badge: null,      e: '🎹', ci: 'ci11' },
  { id: 10, name: 'Studio Sub S8',     cat: 'monitors',    price: 279, old: 320,  r: 4.6, rv: 340,  badge: 'sale',    e: '🔊', ci: 'ci10' },
  { id: 11, name: 'XLR Cable Pack',    cat: 'accessories', price: 49,  old: null, r: 4.5, rv: 920,  badge: null,      e: '🔌', ci: 'ci6'  },
  { id: 12, name: 'DJ Headphones DX',  cat: 'headphones',  price: 219, old: 259,  r: 4.7, rv: 560,  badge: 'hot',     e: '🎧', ci: 'ci8'  },
];

export const TOP_SELLING = [
  { id: 1,  name: 'Pro Headset X1',    price: 299, old: 349,  r: 4.8, rv: 1240, sold: '12.4K', e: '🎧', ci: 'ci1',  rank: 1 },
  { id: 2,  name: 'Studio Monitor S4', price: 449, old: 499,  r: 4.9, rv: 890,  sold: '9.8K',  e: '🔊', ci: 'ci2',  rank: 2 },
  { id: 4,  name: 'MIDI Pro 61',       price: 249, old: null, r: 4.6, rv: 720,  sold: '8.2K',  e: '🎹', ci: 'ci9',  rank: 3 },
  { id: 6,  name: 'Reference Cans R1', price: 379, old: 420,  r: 4.9, rv: 650,  sold: '7.1K',  e: '🎧', ci: 'ci7',  rank: 4 },
  { id: 11, name: 'XLR Cable Pack',    price: 49,  old: null, r: 4.5, rv: 920,  sold: '6.9K',  e: '🔌', ci: 'ci6',  rank: 5 },
  { id: 5,  name: 'Vocal Booth Kit',   price: 189, old: 220,  r: 4.5, rv: 310,  sold: '5.3K',  e: '🎤', ci: 'ci4',  rank: 6 },
];

export const VENDORS = [
  { name: 'SoundCraft Pro', cat: 'Studio Equipment',   e: '🎚️', bg: '#1e1b4b', r: 4.9, prods: 148, sales: '42K' },
  { name: 'BeatMaker Labs', cat: 'MIDI & Controllers', e: '🎹', bg: '#2d1b69', r: 4.8, prods: 92,  sales: '31K' },
  { name: 'AcousticEdge',  cat: 'Monitors & Amps',    e: '🔊', bg: '#0c2340', r: 4.7, prods: 76,  sales: '28K' },
  { name: 'NashAudio Co.', cat: 'Recording Gear',     e: '🎙️', bg: '#1a0a2e', r: 4.8, prods: 110, sales: '26K' },
  { name: 'GrooveGear',    cat: 'Guitars & Basses',   e: '🎸', bg: '#7f1d1d', r: 4.6, prods: 64,  sales: '19K' },
  { name: 'CableKing',     cat: 'Accessories',        e: '🔌', bg: '#1c1917', r: 4.5, prods: 38,  sales: '14K' },
];

export const TESTIMONIALS = [
  { text: "AudioPro completely transformed my home studio. The Studio Monitor S4 delivers crystal-clear reference sound that has dramatically improved my mixes.",        author: 'Marcus R.',  role: 'Music Producer, LA',      ini: 'MR', bg: '#1e1b4b', r: 5 },
  { text: "I've bought from many audio retailers but AudioPro's quality and customer service is unmatched. My Pro Headset X1 arrived next day, perfectly packaged.",     author: 'Sarah K.',   role: 'Podcaster & Voice Actor', ini: 'SK', bg: '#2d1b69', r: 5 },
  { text: "The MIDI Pro 61 is hands down the best controller I've ever used. Lightweight, responsive keys, and premium build quality. Worth every penny.",              author: 'DJ Phantom', role: 'Electronic Artist',        ini: 'DP', bg: '#1a0a2e', r: 5 },
  { text: "As a touring guitarist, the Bass Amp BA500 has been my go-to for a year. Solid, powerful, incredible tone. Highly recommend AudioPro to every musician.",   author: 'Tomas B.',   role: 'Session Guitarist',        ini: 'TB', bg: '#7f1d1d', r: 4 },
  { text: "The 30-day return policy and free shipping made it risk-free to try. Ended up keeping everything because the quality was just that good.",                   author: 'Priya M.',   role: 'Singer-Songwriter',        ini: 'PM', bg: '#064e3b', r: 5 },
  { text: "Fastest shipping I've ever seen. The Vocal Booth Kit was exactly what I needed — immediately noticeable difference in my home recordings.",                  author: 'Alex T.',    role: 'Audio Engineer',           ini: 'AT', bg: '#0a2540', r: 5 },
];

export const CATEGORIES = ['all', 'headphones', 'monitors', 'midi', 'amps', 'accessories'];

export const toSlug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export const CARD_BREAKPOINTS = {
  320:  { slidesPerView: 1,    spaceBetween: 14 },
  480:  { slidesPerView: 1.25, spaceBetween: 16 },
  640:  { slidesPerView: 2,    spaceBetween: 18 },
  1024: { slidesPerView: 3,    spaceBetween: 22 },
  1280: { slidesPerView: 4,    spaceBetween: 24 },
};
