import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useLanguage } from "../context/LanguageContext";
import { socials } from "../constants";
import SectionLabel from "./fx/SectionLabel";
import LetterJump from "./fx/LetterJump";
import SocialIcon from "./fx/SocialIcon";
import CornerMarks from "./fx/CornerMarks";

const TOAST_OPTS = {
  position: "top-right",
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
};

// Copia al portapapeles; si la API no existe o falla (http, permisos), usa un textarea.
const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(area);
    }
  }
};

const Contact = () => {
  const { t, cvUrl } = useLanguage();
  const formRef = useRef(null);
  const copyTimer = useRef(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleCopy = async () => {
    await copyText(socials.email);
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1800);
  };

  // El sello lleva al formulario y enfoca el primer campo.
  const focusForm = (e) => {
    e.preventDefault();
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    formRef.current?.querySelector("input")?.focus({ preventScroll: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación de los campos
    if (!form.name || !form.email || !form.message) {
      toast.error(t("contact.errorFields"), TOAST_OPTS);
      return;
    }

    setLoading(true);

    // Web3Forms reenvía el mensaje al Gmail asociado a la access key (es pública
    // por diseño: solo permite enviar a ese correo). "email" hace que al pulsar
    // "Responder" se conteste directamente a quien escribió.
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: "50e2107c-a846-4b71-ba6b-9d1ff70155ee",
        subject: `Nuevo mensaje del portfolio de ${form.name}`,
        from_name: "Portfolio Noel",
        name: form.name,
        email: form.email,
        message: form.message,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) throw new Error(data.message);
      })
      .then(
        () => {
          setLoading(false);
          toast.success(t("contact.success"), TOAST_OPTS);

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          toast.error(t("contact.errorGeneric"), TOAST_OPTS);
        }
      );
  };

  return (
    <section id="contact" data-bg="paper" className="contact">
      <div className="contact-inner">
        <SectionLabel index={8} label={t("sections.contact")} />
        <LetterJump as="h2" text={t("contact.title")} className="display contact-title" />

        <div className="contact-grid">
        <div className="contact-direct">
          <div>
            <p className="eyebrow">{t("contact.write")}</p>
            <div className="contact-mail-row">
              <a className="contact-mail" href={`mailto:${socials.email}`}>
                {socials.email}
              </a>
              <button type="button" className="contact-copy" onClick={handleCopy}>
                {copied ? t("contact.copied") : t("contact.copy")}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? t("contact.copied") : ""}
              </span>
            </div>

            {/* Canales directos como botones con su logo (antes WhatsApp era una tarjeta aparte). */}
            <ul className="contact-links">
              {[
                { href: socials.linkedin, icon: "linkedin", label: "LinkedIn" },
                { href: socials.github, icon: "github", label: "GitHub" },
                { href: socials.instagram, icon: "instagram", label: "Instagram" },
                { href: socials.whatsapp, icon: "whatsapp", label: "WhatsApp" },
                { href: cvUrl, icon: "download", label: "CV" },
              ].map((link) => (
                <li key={link.icon}>
                  <a className="pill pill-social" href={link.href} target="_blank" rel="noopener noreferrer">
                    <SocialIcon name={link.icon} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <form id="contact-form" ref={formRef} onSubmit={handleSubmit} className="cform">
          <CornerMarks />
          <a className="seal" href="#contact-form" onClick={focusForm} aria-label={t("contact.sealLabel")}>
            <svg className="seal-ring" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="seal-path" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
              </defs>
              <text>
                <textPath href="#seal-path" textLength="289" lengthAdjust="spacing">
                  {t("contact.seal")}
                </textPath>
              </text>
            </svg>
            <span className="seal-core" aria-hidden="true">
              ↗
            </span>
          </a>
          <div className="cform-head">
            <p className="eyebrow">{t("contact.formEyebrow")}</p>
            <h3>{t("contact.formTitle")}</h3>
          </div>
          <div className="cform-row">
            <label>
              <span>{t("contact.nameLabel")}</span>
              <input type="text" name="name" value={form.name} onChange={handleChange} autoComplete="name" />
            </label>
            <label>
              <span>{t("contact.emailLabel")}</span>
              <input type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email" />
            </label>
          </div>
          <label>
            <span>{t("contact.messageLabel")}</span>
            <textarea
              rows={4}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder={t("contact.messagePlaceholder")}
            />
          </label>

          <button type="submit" className="btn btn-ink cform-send" disabled={loading}>
            {loading ? t("contact.sending") : t("contact.send")} <span aria-hidden="true">↗</span>
          </button>
        </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
