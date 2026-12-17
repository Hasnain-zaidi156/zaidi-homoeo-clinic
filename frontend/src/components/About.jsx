import { useLang } from "../i18n/LanguageContext.jsx";
import { useState } from "react";
import clinic from "../data/clinic.js";
import Reveal from "./Reveal.jsx";

const FALLBACK_IMG = "/images/placeholder.svg";

export default function About() {
  const { t, pick } = useLang();
  const points = t("about.points"); // array
  const [expanded, setExpanded] = useState(false);

  const showPoints = expanded ? points : points.slice(0, Math.ceil(points.length / 2));
  const handleImgError = (e) => {
    if (e.currentTarget.dataset.fallbackApplied) return;
    e.currentTarget.dataset.fallbackApplied = "1";
    e.currentTarget.src = FALLBACK_IMG;
  };

  return (
    <section id="about" className="section section-ivory">
      <div className="container about-grid">
        <Reveal className="about-card">
          {clinic.doctorPhoto && (
            <img
              className="ac-photo"
              src={clinic.doctorPhoto}
              alt={pick(clinic.doctor)}
              loading="lazy" decoding="async"
              onError={handleImgError}
            />
          )}
          <h3>{pick(clinic.doctor)}</h3>
          {clinic.qualifications && (
            <div className="ac-quals">{pick(clinic.qualifications)}</div>
          )}
          <div className="ac-title">{pick(clinic.doctorTitle)}</div>
          <p className="ac-tag">{pick(clinic.tagline)}</p>
          {(clinic.regNo || clinic.shcc) && (
            <ul className="ac-reg">
              {clinic.regNo && (
                <li>
                  <span>{t("about.regLabel")}</span> {clinic.regNo}
                </li>
              )}
              {clinic.shcc && (
                <li>
                  <span>{t("about.shccLabel")}</span> {clinic.shcc}
                </li>
              )}
            </ul>
          )}
        </Reveal>

        <Reveal className="about-copy" delay={100}>
          <span className="eyebrow">{t("about.eyebrow")}</span>
          <h2 className="section-title">{t("about.title")}</h2>
          <p style={{ color: "var(--muted)", marginTop: "0.9rem" }}>
            {t("about.p1")}
          </p>
          <p style={{ color: "var(--muted)" }}>{t("about.p2")}</p>

          <ul className="about-points">
            {Array.isArray(points) &&
              showPoints.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
          </ul>

          {points.length > 2 && (
            <button
              className="btn btn-ghost"
              onClick={() => setExpanded((e) => !e)}
              style={{ marginTop: "0.8rem", padding: "0.4rem 1rem", fontSize: "0.95rem" }}
            >
              {expanded ? t("about.showLess") : t("about.showMore")}
            </button>
          )}

          <a
            className="btn btn-primary"
            href="#appointment"
            style={{ marginTop: "1.6rem" }}
          >
            {t("about.cta")}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

