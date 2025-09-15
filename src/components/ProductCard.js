import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const price = product.price ? product.price.toLocaleString() : "-";
  const thumb = product.thumb || product.image || "";

  return (
    <div className="card">
      <Link to={`/product/${product.slug || product.id}`}>
        <div className="img-wrap">
          {thumb ? <img src={thumb} alt={product.name} /> : <div className="placeholder">No image</div>}
        </div>
        <div className="card-body">
          <h3>{product.name}</h3>
          <p className="price">{price} تومان</p>
          <p className="meta">دیدگاه‌ها: {product.view ?? 0} — فروش: {product.sell_count ?? 0}</p>
        </div>
      </Link>
    </div>
  );
}
