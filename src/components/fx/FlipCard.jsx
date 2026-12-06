import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { cara } from "../../assets";
import CornerMarks from "./CornerMarks";

// Solo tecnologías que Noel usa de verdad (ver su perfil); agrupadas como ficha técnica.
const STACK = [
  { id: "backend", items: ["Java", "Spring Boot", "Kafka"] },
  { id: "ai", items: ["Spring AI", "Azure AI Foundry", "vLLM"] },
  { id: "infra", items: ["Docker", "Kubernetes", "Argo CD"] },
];
// En móvil la ficha va más ligera: estas se ocultan con CSS (.idc-wide).
const WIDE_ONLY = new Set(["vLLM", "Argo CD"]);

// Debe coincidir con la transición de .idc-in (1.05s).
const FLIP_MS = 1050;
// Tiempo que el ratón debe quedarse para que gire: pasar de largo no la voltea.
const INTENT_MS = 140;

// El texto con *asteriscos* se pinta en cursiva serif, igual que los títulos de la web.
const renderEm = (text) =>
  String(text)
    .split("*")
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));

// Tarjeta de identificación que se voltea con CSS 3D puro: hover (ratón),
// toque o Enter/Espacio. Las caras no contienen enlaces (el contenedor es un botón).
//
// El hover se escucha en .idc (que no gira) y no en .idc-in: al girar, la cara se
// estrecha por la perspectiva, el puntero "salía" de ella y la tarjeta rebotaba.
// Además se espera una intención mínima y no se acepta otro giro hasta que acabe el anterior.
const FlipCard = () => {
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const state = useRef({ flipped: false, wanted: false, last: 0, timer: 0, pointer: "mouse" });

  useEffect(() => () => clearTimeout(state.current.timer), []);

  const apply = (value) => {
    const s = state.current;
    s.flipped = value;
    s.wanted = value;
    s.last = performance.now();
    setFlipped(value);
  };

  // Pide un estado; si hay un giro en curso, se aplica cuando termine (y solo si sigue siendo lo deseado).
  const request = (value) => {
    const s = state.current;
    s.wanted = value;
    clearTimeout(s.timer);
    const wait = Math.max(INTENT_MS, s.last + FLIP_MS - performance.now());
    s.timer = setTimeout(() => {
      if (s.wanted !== s.flipped) apply(s.wanted);
    }, wait);
  };

  const toggle = () => {
    clearTimeout(state.current.timer);
    apply(!state.current.flipped);
  };

  const card = t("about.card");
  const plainTitle = String(card.backTitle).replace(/\*/g, "");

  return (
    <div
      className="idc"
      onPointerEnter={(event) => event.pointerType === "mouse" && request(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && request(false)}
    >
      {/* Fuera de .idc-in para que las marcas no giren con la tarjeta. */}
      <CornerMarks />
      <div
        className={`idc-in${flipped ? " is-flipped" : ""}`}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={t("about.cardFlip")}
        onPointerDown={(event) => {
          state.current.pointer = event.pointerType;
        }}
        onClick={(event) => {
          // Con ratón manda el hover; el clic solo cuenta con táctil, lápiz o teclado.
          if (event.detail !== 0 && state.current.pointer === "mouse") return;
          toggle();
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggle();
          }
        }}
      >
        <div className="idc-face idc-front" aria-hidden={flipped}>
          <div className="idc-strip">
            <span>{card.badge}</span>
            <span>NM</span>
          </div>
          <div className="idc-photo-wrap">
            <img className="idc-photo" src={cara} alt="" width="190" height="230" />
          </div>
          <p className="idc-name">Noel Martínez Pomares</p>
          <p className="idc-role">{card.role}</p>
          <dl className="idc-rows">
            <div>
              <dt>{card.idLabel}</dt>
              <dd>{card.id}</dd>
            </div>
            <div>
              <dt>{card.deptLabel}</dt>
              <dd>
                {card.dept}
                <span className="idc-wide"> · {card.deptExtra}</span>
              </dd>
            </div>
            <div>
              <dt>{card.expLabel}</dt>
              <dd>{card.exp}</dd>
            </div>
          </dl>
          <span className="idc-barcode" aria-hidden="true" />
        </div>

        <div className="idc-face idc-back" aria-hidden={!flipped}>
          <div className="idc-strip">
            <span>{card.backLabel}</span>
            <span>NM</span>
          </div>
          <p className="idc-back-title" aria-label={plainTitle}>
            {renderEm(card.backTitle)}
          </p>

          <div className="idc-stack">
            {STACK.map((group) => (
              <div className="idc-stack-row" key={group.id}>
                <span className="idc-stack-label">{card.stackGroups[group.id]}</span>
                <ul className="idc-chips">
                  {group.items.map((item) => (
                    <li key={item} className={WIDE_ONLY.has(item) ? "idc-wide" : undefined}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="idc-label">{card.nowLabel}</p>
          <p className="idc-now">
            <i aria-hidden="true" />
            {card.nowValue}
          </p>

          {/* Cinta continua: el texto se repite dos veces y la pista se desplaza la mitad. */}
          <div className="idc-tape">
            <span className="sr-only">{card.tape}</span>
            <div className="idc-tape-track" aria-hidden="true">
              <span>{card.tape}</span>
              <span>{card.tape}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
