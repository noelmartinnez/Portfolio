import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tokenize, estimateCost } from "../lib/tokenizer";

const RATE_PER_1K = 0.002;

const TokenizerWidget = ({ ui }) => {
  const [text, setText] = useState(ui.sampleText);
  const [debouncedText, setDebouncedText] = useState(ui.sampleText);
  const [mode, setMode] = useState("word");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedText(text), 200);
    return () => clearTimeout(timer);
  }, [text]);

  const tokens = useMemo(() => tokenize(debouncedText, mode), [debouncedText, mode]);
  const cost = estimateCost(tokens.length, RATE_PER_1K);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 max-[500px]:justify-center">
        {["word", "subword", "char"].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-4 py-1.5 rounded-full text-[13px] font-medium border transition-colors ${
              mode === m
                ? "bg-ink border-ink text-paper"
                : "border-[var(--line-strong)] text-mute hover:border-ink"
            } ${m === "subword" ? "max-[500px]:hidden" : ""}`}
          >
            {ui.modeLabels[m]}
          </button>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
        maxLength={300}
        className="w-full bg-card border border-[var(--line)] rounded-xl p-4 text-ink text-[16px] outline-none focus:border-ink resize-none"
      />
      <p className="text-mute text-[12px] -mt-2 self-end">{text.length}/300</p>

      {/* Misma salida que la demo de anonimización. */}
      <div className="ner-out min-h-[64px]">
        <span className="ner-out-label">{ui.outputLabel}</span>
        {/* La clave por modo desmonta de golpe los tokens del modo anterior: antes se
            quedaban animando su salida fuera de su sitio (y de la caja). Al escribir,
            dentro de un mismo modo, se mantiene la animación de entrada/salida. */}
        <div key={mode} className="relative flex flex-wrap gap-1.5 max-[500px]:justify-center">
        <AnimatePresence mode="popLayout">
          {tokens.map((token) => (
            <motion.span
              key={`${mode}-${token.id}-${token.surface}`}
              layout
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25, delay: token.id * 0.012 }}
              className="rounded-md px-2 py-1 text-[12px] font-mono border"
              // Sobre fondo claro: texto oscuro del tono (≥ 4.5:1), tinte suave y borde medio.
              style={{
                color: `hsl(${token.hue}, 75%, 27%)`,
                borderColor: `hsl(${token.hue}, 55%, 72%)`,
                background: `hsl(${token.hue}, 80%, 94%)`,
              }}
              title={`#${token.tokenId}`}
            >
              {token.surface === " " ? "·" : token.surface}
            </motion.span>
          ))}
        </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-6 text-[13px] text-mute max-[500px]:justify-center">
        <span>
          {ui.tokensLabel}: <strong className="text-ink">{tokens.length}</strong>
        </span>
        <span>
          {ui.costLabel}: <strong className="text-ink">${cost.toFixed(5)}</strong>
        </span>
      </div>
    </div>
  );
};

export default TokenizerWidget;
