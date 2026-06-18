import { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const INFO_CARDS = [
  {
    icon: '📍',
    title: 'Visit Us',
    lines: ['4th Floor, Gopalan Arcade', 'Bannerghatta Road, Bengaluru', 'Karnataka — 560 076'],
  },
  {
    icon: '📞',
    title: 'Call Us',
    lines: ['+91 80 4567 8900', '+91 98765 43210', 'Mon – Sat, 9 AM – 7 PM IST'],
  },
  {
    icon: '✉️',
    title: 'Email Us',
    lines: ['support@audiopro.com', 'sales@audiopro.com', 'We reply within 24 hours'],
  },
  {
    icon: '🕐',
    title: 'Business Hours',
    lines: ['Monday – Friday: 9 AM – 7 PM', 'Saturday: 10 AM – 5 PM', 'Sunday: Closed'],
  },
];

const SUBJECTS = [
  'Select a subject',
  'Product Inquiry',
  'Order Support',
  'Returns & Refunds',
  'Technical Support',
  'Partnership',
  'Other',
];

export default function ContactPage() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim())                          e.name    = 'Name is required.';
    if (!form.email.trim())                         e.email   = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.subject || form.subject === SUBJECTS[0]) e.subject = 'Please choose a subject.';
    if (!form.message.trim())                       e.message = 'Message cannot be empty.';
    else if (form.message.trim().length < 20)       e.message = 'Message must be at least 20 characters.';
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSending(true);
    await new Promise(r => setTimeout(r, 1200));
    setSending(false);
    setSubmitted(true);
  }

  function handleReset() {
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
  }

  return (
    <>
      <Navbar />

      {/* ── Hero ── */}
      <section className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="container contact-hero-inner">
          <p className="section-tag">Get In Touch</p>
          <h1 className="contact-hero-title">We'd Love to Hear<br />From You</h1>
          <p className="contact-hero-sub">
            Have a question about our products, need technical support, or just want to say hello?
            Our Bengaluru team is here to help.
          </p>
        </div>
      </section>

      {/* ── Info Cards ── */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {INFO_CARDS.map(card => (
              <div key={card.title} className="contact-info-card">
                <div className="contact-card-icon">{card.icon}</div>
                <h3 className="contact-card-title">{card.title}</h3>
                {card.lines.map((line, i) => (
                  <p key={i} className={`contact-card-line${i === card.lines.length - 1 ? ' muted' : ''}`}>
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form + Map ── */}
      <section className="contact-main-section alt-bg">
        <div className="container">
          <div className="contact-main-grid">

            {/* Form */}
            <div className="contact-form-wrap">
              <p className="section-tag">Send a Message</p>
              <h2 className="contact-form-title">Fill in the details below</h2>
              <p className="contact-form-sub">
                We typically respond within one business day.
              </p>

              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success-icon">✓</div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button className="contact-btn" onClick={handleReset}>Send Another</button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="cf-name">Full Name <span>*</span></label>
                      <input
                        id="cf-name" name="name" type="text"
                        placeholder="Nishant Kumar"
                        value={form.name} onChange={handleChange}
                        className={errors.name ? 'error' : ''}
                      />
                      {errors.name && <span className="contact-error">{errors.name}</span>}
                    </div>
                    <div className="contact-field">
                      <label htmlFor="cf-email">Email Address <span>*</span></label>
                      <input
                        id="cf-email" name="email" type="email"
                        placeholder="you@example.com"
                        value={form.email} onChange={handleChange}
                        className={errors.email ? 'error' : ''}
                      />
                      {errors.email && <span className="contact-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="cf-phone">Phone <span className="optional">(optional)</span></label>
                      <input
                        id="cf-phone" name="phone" type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone} onChange={handleChange}
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="cf-subject">Subject <span>*</span></label>
                      <select
                        id="cf-subject" name="subject"
                        value={form.subject} onChange={handleChange}
                        className={errors.subject ? 'error' : ''}
                      >
                        {SUBJECTS.map(s => (
                          <option key={s} value={s} disabled={s === SUBJECTS[0]}>{s}</option>
                        ))}
                      </select>
                      {errors.subject && <span className="contact-error">{errors.subject}</span>}
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="cf-message">Message <span>*</span></label>
                    <textarea
                      id="cf-message" name="message" rows={5}
                      placeholder="Tell us how we can help you..."
                      value={form.message} onChange={handleChange}
                      className={errors.message ? 'error' : ''}
                    />
                    {errors.message && <span className="contact-error">{errors.message}</span>}
                    <span className="contact-char-count">{form.message.length} / 1000</span>
                  </div>

                  <button type="submit" className="contact-btn" disabled={sending}>
                    {sending ? <><span className="contact-spinner" /> Sending…</> : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div className="contact-map-wrap">
              <p className="section-tag">Our Location</p>
              <h2 className="contact-form-title">Find Us in Bengaluru</h2>
              <p className="contact-form-sub">
                Visit our showroom at Gopalan Arcade, Bannerghatta Road — right in the heart of the city.
              </p>
              <div className="contact-map-frame">
                <iframe
                  title="AudioPro Bengaluru Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.90691739788!2d77.35075167520718!3d12.954517000744234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1718620000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="contact-map-footer">
                <span>📍 Bengaluru, Karnataka, India</span>
                <a
                  href="https://maps.google.com/?q=Bengaluru,Karnataka,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-directions-btn"
                >
                  Get Directions ↗
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
