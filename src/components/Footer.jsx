import { useLanguage } from "../context/LanguageContext";

// Pie fino: derechos · tecnologías · volver arriba. Las redes viven en Contacto.
const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <p>{t("footer.rights")}</p>
      <p>{t("footer.built")}</p>
      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>
        {t("footer.top")}
      </button>
    </footer>
  );
};

export default Footer;
