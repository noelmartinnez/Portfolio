import { useEffect, useState } from "react";

// Tiempo máximo de espera: si una fuente no llega (bloqueada, red lenta), se
// muestra igualmente la página con la tipografía de reserva.
const MAX_WAIT = 2500;

const FACES = [
  '500 1em "Newsreader"',
  'italic 300 1em "Newsreader"',
  '600 1em "Schibsted Grotesk"',
  '500 1em "IBM Plex Mono"',
];

// true cuando las tipografías de la cabecera ya están cargadas. Sirve para no
// pintar el hero hasta entonces: el cambio de fuente provocaba un salto de
// maquetación (CLS) en el primer pintado.
export const useFontsReady = () => {
  const [ready, setReady] = useState(() => !document.fonts);

  useEffect(() => {
    if (ready) return undefined;
    let active = true;
    const finish = () => active && setReady(true);

    // fonts.load() inicia la descarga aunque aún no se haya usado la fuente.
    Promise.all(FACES.map((face) => document.fonts.load(face))).then(finish, finish);
    const timer = setTimeout(finish, MAX_WAIT);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [ready]);

  return ready;
};
