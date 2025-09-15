import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { useTranslation } from "react-i18next";

export default function ProductList({ products }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("");
  const { t, i18n } = useTranslation();
  
const changeLang = (lng) => {
    i18n.changeLanguage(lng);
    document.dir = lng === 'fa' ? 'rtl' : 'ltr'
}

  const filtered = useMemo(() => {
    let array = products.slice();
    if (q.trim()) {
      const qw = q.trim().toLowerCase();
      array = array.filter(
        p =>
          (p.name && p.name.toLowerCase().includes(qw)) ||
          (p.description && p.description.toLowerCase().includes(qw))
      );
    }
    if (sort === "price-asc") array.sort((a,b)=>a.price - b.price);
    if (sort === "price-desc") array.sort((a,b)=>b.price - a.price);
    return array;

  }, [products, q, sort]);

  return (
    <div>
      <div className="controls">
        <nav>
            <Link to="/">{t('products')}</Link>
        </nav>
        
        <div className="search"> 
            <input placeholder={t('search')} value={q} onChange={e=>setQ(e.target.value)} />
            <select value={sort} onChange={e=>setSort(e.target.value)}>
                <option value="">{t('sort')}</option>
                <option value="price-asc">{t('priceAsc')}</option>
                <option value="price-desc">{t('priceDesc')}</option>
            </select>
            <div className="count">{t('count')}: {filtered.length}</div>
        </div>
      </div>

      <div className="grid">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
