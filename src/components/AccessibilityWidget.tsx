import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw, X } from 'lucide-react';

const BASE_FONT_SIZE = 16;
const MIN_FONT_SIZE = 14;
const MAX_FONT_SIZE = 32;
const FONT_STEP = 2;

export default function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [fontSize, setFontSize] = useState(BASE_FONT_SIZE);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    document.documentElement.classList.toggle('a11y-high-contrast', highContrast);

    return () => {
      document.documentElement.style.fontSize = '';
      document.documentElement.classList.remove('a11y-high-contrast');
    };
  }, [fontSize, highContrast]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePanel();
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const closePanel = () => {
    setIsOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const reset = () => {
    setFontSize(BASE_FONT_SIZE);
    setHighContrast(false);
  };

  return (
    <div className="accessibility-widget">
      <section
        id="accessibility-options"
        className="accessibility-panel"
        aria-label="Opções de acessibilidade"
        aria-hidden={!isOpen}
        hidden={!isOpen}
      >
          <div className="accessibility-panel-heading">
            <strong>Opções de acessibilidade</strong>
            <button
              type="button"
              className="accessibility-panel-close"
              onClick={closePanel}
              aria-label="Fechar opções de acessibilidade"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="accessibility-control-row">
            <span id="font-size-label">Tamanho do texto</span>
            <div className="accessibility-control-buttons" aria-labelledby="font-size-label">
              <button
                type="button"
                onClick={() => setFontSize((size) => Math.max(MIN_FONT_SIZE, size - FONT_STEP))}
                disabled={fontSize <= MIN_FONT_SIZE}
                aria-label="Diminuir tamanho do texto"
              >
                <Minus size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setFontSize((size) => Math.min(MAX_FONT_SIZE, size + FONT_STEP))}
                disabled={fontSize >= MAX_FONT_SIZE}
                aria-label="Aumentar tamanho do texto"
              >
                <Plus size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
          <button
            className="accessibility-contrast-button"
            type="button"
            aria-pressed={highContrast}
            onClick={() => setHighContrast((current) => !current)}
          >
            {highContrast ? 'Desativar alto contraste' : 'Ativar alto contraste'}
          </button>
          <button className="accessibility-reset-button" type="button" onClick={reset}>
            <RotateCcw size={15} aria-hidden="true" /> Restaurar padrão
          </button>
      </section>

      <button
        ref={triggerRef}
        className="accessibility-trigger"
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        aria-controls="accessibility-options"
        aria-label={isOpen ? 'Fechar opções de acessibilidade' : 'Abrir opções de acessibilidade'}
      >
        <span className="accessibility-symbol" aria-hidden="true">♿</span>
        <span>Acessibilidade</span>
      </button>
    </div>
  );
}
