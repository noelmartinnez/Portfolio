import { useLanguage } from "../context/LanguageContext";
import { LinkArrow } from "./fx/FCard";

const CODES = { spanish: "ES", english: "EN", valenciano: "VAL" };

// Idiomas como filas sencillas: código · idioma · nivel · enlace a la credencial.
const Idiomas = () => {
  const { t, data } = useLanguage();

  return (
    <>
      <h3 className="lang-title">{t("languages.title")}</h3>

      <ul className="lang-list">
        {data.idiomas.map((idioma) => (
          <li key={idioma.id} className="lang-row">
            <span className="lang-code">{CODES[idioma.id] ?? idioma.id}</span>
            <span className="lang-name">{idioma.name}</span>
            <span className="lang-level">{idioma.level}</span>
            {idioma.source_code_link ? (
              <a className="pill" href={idioma.source_code_link} target="_blank" rel="noopener noreferrer">
                {t("languages.credential")}
                <LinkArrow />
              </a>
            ) : (
              <span className="lang-none">{t("languages.noCredential")}</span>
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

export default Idiomas;
