export default function TestimonialCard({ item }) {
  return (
    <div className="t-card">
      <div className="t-quote">"</div>
      <div className="t-stars">
        {'★'.repeat(item.r)}{'☆'.repeat(5 - item.r)}
      </div>
      <p className="t-text">{item.text}</p>
      <div className="t-author">
        <div className="t-av" style={{ background: item.bg }}>{item.ini}</div>
        <div>
          <div className="t-name">{item.author}</div>
          <div className="t-role">{item.role}</div>
        </div>
      </div>
    </div>
  );
}
