import { useLang } from "../i18n/LanguageContext.jsx";

const FALLBACK_IMG = "/images/placeholder.svg";

export default function ProductCard({ p, showPrice = true }) {
  const { t, pick } = useLang();
  const name = pick(p);
  const desc = p.desc;
  const price = p.price;
  const img = p.img;

  const handleImgError = (e) => {
    if (e.currentTarget.dataset.fallbackApplied) return;
    e.currentTarget.dataset.fallbackApplied = "1";
    e.currentTarget.src = FALLBACK_IMG;
  };

  return (
    <article className="product-card">
      <div className="product-img-wrap">
        {img ? (
          <img src={img} alt={name} loading="lazy" decoding="async" onError={handleImgError} />
        ) : (
          <div className="product-img-placeholder">{t("DXN")}</div>
        )}
        <span className="product-cat-badge">{p.cat === "dxn" ? t("DXN Range") : t("Clinic")}</span>
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-desc">{desc}</p>
        {showPrice && (
          <div className="product-price">
            <span className="price-val">PKR {price}</span>
          </div>
        )}
      </div>
    </article>
  );
}
