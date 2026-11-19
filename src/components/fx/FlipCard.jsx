import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { cara } from "../../assets";

// Tarjeta de identificación que se voltea con CSS 3D puro: hover (ratón),
// toque o Enter/Espacio. Las caras no contienen enlaces (el contenedor es un botón).
const FlipCard = () => {
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((value) => !value);
  const items = t("about.card.backItems");

  return (
    <div className="idc">
      <div
        className={`idc-in${flipped ? " is-flipped" : ""}`}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={t("about.cardFlip")}
        onClick={toggle}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggle();
          }
        }}
        onPointerEnter={(event) => event.pointerType === "mouse" && setFlipped(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setFlipped(false)}
      >
        <div className="idc-face idc-front" aria-hidden={flipped}>
          <div className="idc-strip">
            <span>{t("about.card.badge")}</span>
            <span>NM</span>
          </div>
          <img className="idc-photo" src={cara} alt="" width="190" height="230" />
          <p className="idc-name">Noel Martínez Pomares</p>
          <p className="idc-role">{t("about.card.role")}</p>
          <dl className="idc-rows">
            <div>
              <dt>{t("about.card.idLabel")}</dt>
              <dd>{t("about.card.id")}</dd>
            </div>
            <div>
              <dt>{t("about.card.deptLabel")}</dt>
              <dd>{t("about.card.dept")}</dd>
            </div>
            <div>
              <dt>{t("about.card.expLabel")}</dt>
              <dd>{t("about.card.exp")}</dd>
            </div>
          </dl>
          <span className="idc-stamp" aria-hidden="true" />
          <span className="idc-barcode" aria-hidden="true" />
        </div>

        <div className="idc-face idc-back" aria-hidden={!flipped}>
          <div className="idc-strip">
            <span>{t("about.card.backLabel")}</span>
            <span>NM</span>
          </div>
          <p className="idc-back-title">{t("about.card.backTitle")}</p>
          <ul className="idc-list">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <dl className="idc-rows">
            <div>
              <dt>{t("about.facts.education")}</dt>
              <dd>UA</dd>
            </div>
            <div>
              <dt>{t("about.facts.languages")}</dt>
              <dd>ES · EN · VAL</dd>
            </div>
          </dl>
          <p className="idc-tagline">{t("about.card.tagline")}</p>
        </div>
      </div>
      <p className="idc-hint">{t("about.cardHint")}</p>
    </div>
  );
};

export default FlipCard;
