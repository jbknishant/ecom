const SPECS = {
  headphones: [
    ['Driver Size',        '40mm Neodymium Dynamic'],
    ['Frequency Response', '20Hz – 20,000Hz'],
    ['Impedance',          '32 Ω'],
    ['Sensitivity',        '110 ± 3 dB/mW'],
    ['THD',                '< 0.1% @ 1kHz, 100dB SPL'],
    ['Max Input Power',    '1000 mW'],
    ['Cable',              '3m detachable OFC coiled'],
    ['Connector',          '3.5mm TRS + 6.35mm adapter'],
    ['Ear Coupling',       'Circumaural (over-ear)'],
    ['Ear Pad Material',   'Memory foam, velour'],
    ['Headband',           'Self-adjusting, padded'],
    ['Weight',             '285g (without cable)'],
    ['Foldable',           'Yes'],
    ['Warranty',           '2 Years'],
  ],
  monitors: [
    ['Type',               'Active, bi-amplified, near-field'],
    ['Woofer',             '5" Kevlar-composite cone'],
    ['Tweeter',            '1" Silk-dome, ferrofluid-cooled'],
    ['LF Amplifier',       '45W Class-A/B'],
    ['HF Amplifier',       '20W Class-A/B'],
    ['Frequency Response', '54Hz – 22kHz (±3dB)'],
    ['Max SPL',            '106 dB peak (1m, pair)'],
    ['Inputs',             'XLR balanced / RCA unbalanced'],
    ['S/N Ratio',          '> 100dB A-weighted'],
    ['Crossover',          '3.2kHz, 4th-order Linkwitz-Riley'],
    ['Dimensions (H×W×D)', '272 × 186 × 255mm'],
    ['Weight',             '5.2kg per unit'],
    ['Warranty',           '2 Years'],
  ],
  midi: [
    ['Keys',             '61 velocity-sensitive synth action'],
    ['Aftertouch',       'Channel + polyphonic'],
    ['Pads',             '16 × RGB backlit, 4 banks'],
    ['Knobs',            '8 × assignable 360° rotary'],
    ['Faders',           '9 × touch-sensitive 100mm'],
    ['Connectivity',     'USB-C, MIDI DIN I/O, CV/Gate'],
    ['Power',            'USB bus-powered or 12V DC'],
    ['Octave Range',     '±4 octaves'],
    ['Arpeggiator',      'Yes, with chord mode'],
    ['DAW Control',      'Mackie / HUI / generic MIDI'],
    ['Dimensions',       '840 × 250 × 80mm'],
    ['Weight',           '4.1kg'],
    ['Warranty',         '2 Years'],
  ],
  amps: [
    ['Output Power',       '500W RMS @ 4Ω'],
    ['Preamp Gain',        '0 – 15dB'],
    ['EQ',                 '3-band active ±15dB'],
    ['Inputs',             'Active/Passive ¼" TRS'],
    ['Speaker Out',        'Speakon + ¼" parallel'],
    ['DI Output',          'Balanced XLR, pre/post EQ switch'],
    ['Headphone Out',      '¼" TRS, independent volume'],
    ['Cooling',            'Smart thermal fan-assist'],
    ['Frequency Response', '30Hz – 18kHz (−3dB)'],
    ['Weight',             '8.4kg'],
    ['Dimensions',         '380 × 240 × 90mm'],
    ['Warranty',           '3 Years'],
  ],
  accessories: [
    ['Conductor',        'OFC (Oxygen-Free Copper)'],
    ['Connectors',       'Neutrik NC3FXX / NC3MXX XLR'],
    ['Lengths',          '1m, 3m, 6m, 10m'],
    ['Shielding',        'Double-spiral braided, >98% coverage'],
    ['Jacket',           'PVC, high-flex rated'],
    ['Capacitance',      '< 100 pF/m'],
    ['Operating Temp',   '−20°C to +80°C'],
    ['Housing',          'Die-cast zinc, nickel-plated'],
    ['Strain Relief',    'Spring-steel, swivel'],
    ['Labelling',        'Sequential, colour-coded heat-shrink'],
    ['Included',         'Cable ties, labelled carry pouch'],
    ['Warranty',         '5 Years'],
  ],
};

const COLORS = {
  headphones:  [{ name: 'Midnight Black', hex: '#0f1117' }, { name: 'Arctic White', hex: '#e2e8f0' }, { name: 'Deep Navy', hex: '#1e3a5f' }],
  monitors:    [{ name: 'Natural Oak', hex: '#a16207' }, { name: 'Matte Black', hex: '#1c1917' }],
  midi:        [{ name: 'Piano Black', hex: '#0f1117' }, { name: 'Classic White', hex: '#f8fafc' }, { name: 'Indigo', hex: '#4338ca' }],
  amps:        [{ name: 'Vintage Black', hex: '#1c1917' }, { name: 'Tweed Cream', hex: '#d4a65a' }],
  accessories: [{ name: 'Pro Black', hex: '#1c1917' }, { name: 'Satin Silver', hex: '#94a3b8' }],
};

const SHORT_DESC = {
  headphones:  'Studio-grade reference headphones with 40mm neodymium drivers delivering flat, accurate monitoring. Isolating circumaural design and premium memory-foam padding for marathon sessions.',
  monitors:    'Active bi-amplified near-field monitor with transparent, phase-coherent sound reproduction. Calibrated for mixing and mastering across all genres and room types.',
  midi:        '61-key professional MIDI controller with velocity-sensitive keys, 16 RGB pads and seamless DAW integration. Built for producers and performers who demand precision.',
  amps:        'High-headroom bass amplifier delivering 500W of warm, defined tone with an ultra-clean preamp and 3-band active EQ. Trusted by touring professionals worldwide.',
  accessories: 'Professional-grade studio accessory built to broadcast tolerances, tested and trusted by engineers and performers in the most demanding live and studio environments.',
};

const LONG_DESC = {
  headphones: [
    'The Pro Headset X1 was developed in close collaboration with studio engineers and mastering professionals over 18 months. Every design decision was driven by a single goal: to deliver the most accurate, fatigue-free reference listening experience available at this price point.',
    'At its core, the X1 uses custom-wound 40mm neodymium drivers with a frequency response that is genuinely flat from 20Hz to 20kHz. The controlled bass rolloff never bleeds into the midrange, and the stereo imaging is precise enough to locate individual instruments in a mix with eyes closed.',
    'Comfort was engineered with equal care. The self-adjusting headband eliminates hotspots across all head sizes, while the double-layer memory-foam ear pads breathe during long sessions. Passive isolation measures −26dB — sufficient for tracking in all but the loudest live rooms.',
    'The X1 ships with a 3-metre oxygen-free copper coiled cable with dual-entry locking connectors, a 6.35mm adapter, and a rigid travel case. Every unit is individually measured and tested before shipping to ensure it meets our published specifications.',
  ],
  monitors: [
    'The Studio Monitor S4 represents four years of acoustic research translated into a reference tool for working professionals. The bi-amplified design keeps the LF and HF signal paths completely independent from crossover to driver, eliminating the phase problems inherent to passive designs.',
    'The 5" Kevlar-composite woofer maintains pistonic behaviour well beyond its operating range, giving bass and lower midrange a tightness and speed that larger cones cannot match. The ferrofluid-cooled silk-dome tweeter handles everything above the 3.2kHz crossover with exceptional air and resolution.',
    'Each pair is measured and matched to within 0.5dB of target response before leaving the factory. The rear-ported cabinet is tuned to extend low-frequency response without sacrificing transient accuracy, and the integrated baffle geometry reduces edge diffraction by 8dB versus a flat-front design.',
  ],
  midi: [
    'The MIDI Pro 61 was built around one question: what do producers and keyboardists actually need? After surveying over 2,000 working musicians, we identified the most-requested features and engineered each one to exceed expectations.',
    'Sixty-one semi-weighted, velocity-sensitive keys with polyphonic aftertouch give expressive players control for nuanced performance. The 16 RGB pads are pressure-sensitive across their entire surface — not just the centre — and the 8 assignable knobs with 9 touch-sensitive faders provide instant access to your most critical DAW parameters.',
    'Connectivity covers USB-C for class-compliant operation with any major DAW, MIDI DIN I/O for hardware synths and modules, and CV/Gate outputs for modular integration. The included editor software allows deep parameter mapping and custom preset creation with unlimited recall.',
  ],
  amps: [
    'The Bass Amp BA500 delivers 500 watts of transparent, authoritative power through a topology developed over three years of field testing with touring bassists. The discrete class-A preamp gain stages operate with ultra-low noise, ensuring your instrument\'s character defines your tone — not the amplifier.',
    'The 3-band active EQ provides ±15dB at precisely chosen frequencies: 60Hz for the fundamental, 800Hz for punch and definition, and 5kHz for attack and presence. A semi-parametric mid sweeps 200Hz to 2kHz to target problem frequencies or carve out a unique voice.',
    'A balanced XLR DI output — switchable pre or post EQ — feeds directly to FOH and recording systems. Smart thermal management maintains stable internal temperature across the full output range, and Speakon + parallel ¼" speaker outputs handle any cabinet configuration down to 2Ω.',
  ],
  accessories: [
    'Every cable in the XLR Cable Pack uses oxygen-free copper conductors — the same specification as broadcast and high-end recording facilities — paired with Neutrik connectors that have set the industry standard for over 30 years.',
    'The double-spiral braided shield achieves better than 98% coverage, keeping RF interference and hum completely out of your signal. The PVC jacket is rated for a minimum of 100,000 flex cycles, meaning these cables will outlast the gear they connect.',
    'We include cables in five lengths — 1m, 3m, 5m, 6m and 10m — with colour-coded heat-shrink at each connector for instant identification on a dark stage. Velcro cable ties and a labelled carry pouch with individual pockets complete the package.',
  ],
};

export const SAMPLE_REVIEWS = [
  {
    name: 'Alex Morrison', ini: 'AM', bg: '#1e1b4b', rating: 5,
    date: 'Apr 12, 2026', verified: true, helpful: 42,
    title: "Best purchase I've made for my studio",
    body: "I've been in professional audio for 12 years and this genuinely surprised me. The detail retrieval is extraordinary — I'm hearing things in my mixes I've never caught before. Build quality feels premium and the ergonomics are spot on. Zero complaints.",
  },
  {
    name: 'Jordan Thé', ini: 'JT', bg: '#0c2340', rating: 5,
    date: 'Mar 28, 2026', verified: true, helpful: 31,
    title: 'Worth every single penny',
    body: "AudioPro doesn't cut corners and this product proves it. Setup was instant, performance is flawless and customer support answered my pre-sale questions within the hour. I've already recommended it to three colleagues.",
  },
  {
    name: 'Sam Walsh', ini: 'SW', bg: '#2d1b69', rating: 4,
    date: 'Mar 15, 2026', verified: false, helpful: 18,
    title: 'Excellent, with one small note',
    body: "Genuinely excellent product. The only reason I'm not giving five stars is that the carry case feels slightly less premium than the rest of the package. But that's a very minor gripe — the performance is top tier and I use it every single day.",
  },
  {
    name: 'Riley Baines', ini: 'RB', bg: '#064e3b', rating: 5,
    date: 'Feb 22, 2026', verified: true, helpful: 27,
    title: 'Game changer for my workflow',
    body: "I was hesitant at this price point but the 30-day return policy made it risk-free. A month later I can't imagine working without it. The difference in my output quality has been immediately noticed by clients.",
  },
  {
    name: 'Chris Petrov', ini: 'CP', bg: '#7f1d1d', rating: 4,
    date: 'Feb 8, 2026', verified: true, helpful: 15,
    title: 'Solid performer, great value',
    body: 'Good solid piece of gear. Does exactly what it says, sounds great and has held up well over several months of heavy use. The build feels robust and I\'ve had zero issues. Would happily buy AudioPro again.',
  },
];

export function getRatingBreakdown(rating, total) {
  const fivePct  = Math.max(0.35, Math.min(0.80, (rating - 3) * 0.35));
  const fourPct  = 0.20;
  const threePct = Math.max(0.03, 0.12 - (rating - 3.5) * 0.04);
  const twoPct   = Math.max(0.01, 0.06 - (rating - 3.5) * 0.02);
  const five  = Math.round(total * fivePct);
  const four  = Math.round(total * fourPct);
  const three = Math.round(total * threePct);
  const two   = Math.round(total * twoPct);
  const one   = Math.max(0, total - five - four - three - two);
  return { 5: five, 4: four, 3: three, 2: two, 1: one };
}

export function getGalleryImages(product) {
  const base = parseInt(product.ci.replace('ci', ''));
  const at = n => `ci${((base - 1 + n) % 12) + 1}`;
  return [
    { label: 'Front View',  ci: at(0) },
    { label: 'Angle View',  ci: at(3) },
    { label: 'Detail Shot', ci: at(6) },
    { label: 'In Studio',   ci: at(9) },
  ];
}

export function getProductDetail(product) {
  const cat = product.cat;
  return {
    ...product,
    shortDesc:       SHORT_DESC[cat]      || SHORT_DESC.accessories,
    longDesc:        LONG_DESC[cat]       || LONG_DESC.accessories,
    specs:           SPECS[cat]           || SPECS.accessories,
    colors:          COLORS[cat]          || COLORS.accessories,
    reviews:         SAMPLE_REVIEWS,
    reviewBreakdown: getRatingBreakdown(product.r, product.rv),
    images:          getGalleryImages(product),
    stock:           (product.rv % 28) + 4,
    deliveryFrom:    2,
    deliveryTo:      5,
  };
}
