import { translations } from "../src/i18n/translations.js";
import { dataTranslations } from "../src/i18n/data.js";

const keys = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]
  );

let failed = false;
const compare = (name, a, b) => {
  const A = new Set(keys(a)), B = new Set(keys(b));
  const onlyA = [...A].filter((k) => !B.has(k)), onlyB = [...B].filter((k) => !A.has(k));
  if (onlyA.length || onlyB.length) {
    failed = true;
    console.error(`✗ ${name}\n  solo en EN: ${onlyA.join(", ") || "—"}\n  solo en ES: ${onlyB.join(", ") || "—"}`);
  } else console.log(`✓ ${name}: ${A.size} claves`);
};

compare("translations", translations.en, translations.es);
compare("dataTranslations", dataTranslations.en, dataTranslations.es);
process.exit(failed ? 1 : 0);
