import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function ProductDetail({ products }) {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug || String(p.id) === slug);

  const { t, i18n } = useTranslation();
    
  const changeLang = (lng) => {
      i18n.changeLanguage(lng);
      document.dir = lng === 'fa' ? 'rtl' : 'ltr'
  }

  if (!product) {
    return (
      <div>
        <h2>محصولی پیدا نشد</h2>
        <Link to="/">بازگشت به لیست</Link>
      </div>
    );
  }

  return (
    <div className="detail">
      <Link to="/">← {t('back')}</Link>
      <div className="detail-grid">
        <div className="img-col">
          <img src={product.image || product.thumb} alt={product.name} />
        </div>
        <div className="info-col">
          <h1>{product.name}</h1>
          <p className="price">{product.price?.toLocaleString() ?? ""} تومان</p>
          <p className="description">{product.description}</p>

          <div className="meta">
            <div>دسته: {product.category?.name || ""}</div>
            <div>فروش: {product.sell_count ?? 0}</div>
            <div>بازدید: {product.view ?? 0}</div>
            <div>ایجاد شده: {new Date(product.created_at).toLocaleDateString()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
