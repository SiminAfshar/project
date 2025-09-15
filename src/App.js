import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import { useTranslation } from "react-i18next";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProducts, setShowProducts] = useState(false);
  const { t, i18n } = useTranslation();

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
    document.dir = lng === 'fa' ? 'rtl' : 'ltr'
  }

  useEffect(() => {
    if(showProducts) {
        fetch("/products.json")
        .then((r) => r.json())
        .then((json) => {
            const items = json.data || [];
            setProducts(items);
        })
        .catch((e) => console.error(e))
        .finally(() => setLoading(false));
    }
    
  }, [showProducts]);

  return (
    <div className={`app ${i18n.language === 'fa' ? 'rtl' : 'ltr'}`}>
      <header className="topbar">
        <Link to="/" className="brand">{t('title')}</Link>
        
        <div>
            <button 
                onClick={() => changeLang('fa')}
                style={{
                    backgroundColor: i18n.language === 'fa' ? '#388bff' : '#d6d6d6',
                    color: i18n.language === 'fa' ? 'white' : 'black',
                    border: 'none',
                    borderRadius: '5px',
                    width: '50%',
                    height: '25px'
                }}
            >
                FA
            </button>
            <button
                onClick={() => changeLang('en')}
                style={{
                    backgroundColor: i18n.language === 'en' ? '#388bff' : '#d6d6d6',
                    color: i18n.language === 'en' ? 'white' : 'black',
                    border: 'none',
                    borderRadius: '5px',
                    width: '50%',
                    height: '25px'
                }}
            >
                EN
            </button>
        </div>
      </header>

      <main className="container">
        {!showProducts && (
            <div className="intro">
                <p>{t('intro')}</p>
                <button
                    className="show-btn"
                    onClick={() => setShowProducts(true)}
                >
                    {t("showProductsBtn")}
                </button>
          </div>
        )}
        {showProducts && (
            loading ? (
                <div className="loading">{t('loading')}</div>
            ) : (
            <div className="products">
                
                <Routes>
                    <Route path="/" element={<ProductList products={products} />} />
                    <Route path="/product/:slug" element={<ProductDetail products={products} />} />
                </Routes>
            </div>
            
            )
        )}
        
      </main>

      
    </div>
  );
}
