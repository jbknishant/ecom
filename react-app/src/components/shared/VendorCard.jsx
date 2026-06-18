export default function VendorCard({ vendor }) {
  return (
    <div className="vendor-card">
      <div className="v-avatar" style={{ background: vendor.bg }}>{vendor.e}</div>
      <div className="v-verified">✓ Verified Partner</div>
      <div className="v-name">{vendor.name}</div>
      <div className="v-cat">{vendor.cat}</div>
      <div className="v-stats">
        <div>
          <div className="v-stat-val">{vendor.prods}</div>
          <div className="v-stat-lbl">Products</div>
        </div>
        <div>
          <div className="v-stat-val">{vendor.sales}</div>
          <div className="v-stat-lbl">Sales</div>
        </div>
        <div>
          <div className="v-stat-val">⭐{vendor.r}</div>
          <div className="v-stat-lbl">Rating</div>
        </div>
      </div>
    </div>
  );
}
