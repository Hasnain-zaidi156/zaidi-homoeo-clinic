import { useLang } from "../i18n/LanguageContext.jsx";
import { getProductsByCat } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";

export default function Products() {
  const { t } = useLang();
  const { dxn, clinic } = getProductsByCat();

  return (
    <section id="products" className="section section-alt">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">{t("products.eyebrow")}</span>
          <h2 className="section-title">{t("products.title")}</h2>
          <p className="section-sub">{t("products.sub")}</p>
        </div>

        {/* DXN Range — shown ABOVE clinic products */}
        <div className="products-cat-block">
          <h3 className="products-cat-title">{t("products.dxnTitle")}</h3>
          <div className="products-grid">
            {dxn.map((p, i) => (
              <Reveal key={p.id} className="product-card-wrap" delay={i * 60}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Clinic Range — shown BELOW DXN products */}
        <div className="products-cat-block">
          <h3 className="products-cat-title">{t("products.clinicTitle")}</h3>
          <div className="products-grid">
            {clinic.map((p, i) => (
              <Reveal key={p.id} className="product-card-wrap" delay={i * 60}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
