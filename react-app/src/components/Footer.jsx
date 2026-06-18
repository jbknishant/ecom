import { Link } from 'react-router-dom';

const SHOP_LINKS = [
  { label: 'Headphones',           to: '/products?cat=headphones'  },
  { label: 'Studio Monitors',      to: '/products?cat=monitors'    },
  { label: 'MIDI Controllers',     to: '/products?cat=midi'        },
  { label: 'Amplifiers',           to: '/products?cat=amps'        },
  { label: 'Cables & Accessories', to: '/products?cat=accessories' },
  { label: 'New Arrivals',         to: '/products?badge=new'       },
  { label: 'Sale Items',           to: '/products?badge=sale'      },
];
const COMPANY_LINKS = ['About Us','Our Vendors','Careers','Press & Media','Blog','Affiliate Program'];
const SUPPORT_LINKS = ['Help Center','Returns Policy','Track Order','Contact Us'];
const SOCIALS       = [
  { label: 'Facebook',   glyph: 'f'  },
  { label: 'X/Twitter',  glyph: '𝕏' },
  { label: 'Instagram',  glyph: '◉'  },
  { label: 'YouTube',    glyph: '▶'  },
  { label: 'LinkedIn',   glyph: 'in' },
];

function LinkList({ links }) {
  return (
    <ul className="f-links">
      {links.map(l => (
        <li key={typeof l === 'string' ? l : l.label}>
          {typeof l === 'object' && l.to
            ? <Link to={l.to}>{l.label}</Link>
            : <a href="#">{typeof l === 'string' ? l : l.label}</a>
          }
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer id="contact" aria-label="Site footer">
      <div className="container">
        <div className="footer-grid">

          {/* Brand */}
          <div>
            <div className="f-logo">Audio<span>Pro</span></div>
            <p className="f-desc">
              Your one-stop destination for professional audio equipment. We connect musicians,
              producers, and creators with the world's best gear since 2015.
            </p>
            <div className="socials">
              {SOCIALS.map(s => (
                <a key={s.label} href="#" className="social-btn" aria-label={s.label}>{s.glyph}</a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <div className="f-heading">Shop</div>
            <LinkList links={SHOP_LINKS} />
          </div>

          {/* Company + Support */}
          <div>
            <div className="f-heading">Company</div>
            <LinkList links={COMPANY_LINKS} />
            <div className="f-heading" style={{ marginTop: 26 }}>Support</div>
            <LinkList links={SUPPORT_LINKS} />
          </div>

          {/* Newsletter + Contact */}
          <div>
            <div className="f-heading">Newsletter</div>
            <p style={{ fontSize: '.84rem', color: '#64748b', marginBottom: 12, lineHeight: 1.65 }}>
              Get exclusive deals, new arrivals, and expert tips delivered to your inbox.
            </p>
            <div className="nl-form">
              <input type="email" className="nl-input" placeholder="your@email.com" aria-label="Email for newsletter" />
              <button className="nl-btn">Subscribe</button>
            </div>
            <p style={{ fontSize: '.7rem', color: '#475569', marginTop: 8 }}>No spam. Unsubscribe anytime.</p>

            <div style={{ marginTop: 26 }}>
              <div className="f-heading">Contact</div>
              <address style={{ fontStyle: 'normal', fontSize: '.84rem', color: '#64748b', lineHeight: 1.9 }}>
                <a href="mailto:support@audiopro.com" style={{ color: '#64748b', textDecoration: 'none' }}>📧 support@audiopro.com</a><br />
                <a href="tel:+18001234567"            style={{ color: '#64748b', textDecoration: 'none' }}>📞 +1 (800) 123-4567</a><br />
                📍 123 Studio Ave, Nashville, TN 37201
              </address>
            </div>
          </div>

        </div>
      </div>

      <div className="footer-copy">
        <div className="container">
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} AudioPro Inc. All rights reserved.</p>
            <nav className="f-legal" aria-label="Legal links">
              {['Privacy Policy','Terms of Service','Cookie Policy','Accessibility'].map(l => (
                <a key={l} href="#">{l}</a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
