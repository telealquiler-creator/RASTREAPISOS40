import { useEffect } from 'react';
import {
  CheckCircle2,
  Coins,
  EyeOff,
  Lock,
  Save,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';

interface QueMeDiraIntroModalProps {
  open: boolean;
  mode: 'rules' | 'promo';
  availableRas: number;
  planLabel: string;
  onConfirmActivate: () => void;
  onClose: () => void;
  onNeverShowAgain: () => void;
  onOpenFullGame?: () => void;
}

export function QueMeDiraIntroModal({
  open,
  mode,
  availableRas,
  planLabel,
  onConfirmActivate,
  onClose,
  onNeverShowAgain,
  onOpenFullGame,
}: QueMeDiraIntroModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#06143d]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qmd-intro-title"
      data-testid="qmd-intro-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#fde68a] bg-white shadow-2xl">
        {/* Top banner */}
        <div className="relative bg-gradient-to-br from-[#fffbeb] via-[#fef3c7] to-[#fde68a]/60 px-6 pt-6 pb-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-amber-300/80 bg-white/90 text-[#78350f] transition-colors hover:bg-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#d97706] px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide text-white uppercase">
            <Trophy className="h-3 w-3" aria-hidden="true" />
            <span>Juego ¿QUÉ ME DIRÁ?</span>
          </div>

          <h2
            id="qmd-intro-title"
            className="pr-8 font-display text-2xl font-extrabold tracking-tight text-[#06143d]"
          >
            ¿Quieres hacerlo más divertido?
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#78350f]">
            Mientras buscas piso, habitación, garaje o local, intenta{' '}
            <strong className="font-extrabold text-[#06143d]">
              predecir qué te responderá cada propietario
            </strong>{' '}
            apostando con <strong className="font-extrabold text-[#b45309]">RAS</strong>,
            la moneda oficial de RASTREAPISOS.
          </p>

          <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white/95 px-3 py-1.5 text-xs font-extrabold text-[#92400e] shadow-xs">
            <Coins className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
            <span>
              Tienes {availableRas.toLocaleString('es-ES')} RAS disponibles
            </span>
            <span className="font-semibold text-[#64748b]">· {planLabel}</span>
          </div>
        </div>

        {/* Rules body */}
        <div className="space-y-4 px-6 py-5">
          <div>
            <h3 className="text-xs font-extrabold tracking-wide text-[#0f2342] uppercase">
              ¿En qué consiste y cuáles son las reglas?
            </h3>
            <ul className="mt-2.5 space-y-2.5 text-xs leading-relaxed text-[#334155]">
              <li className="flex items-start gap-2.5">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#06143d]">Predice el futuro:</strong>{' '}
                  antes de escribir, elige las preguntas que quieras (si responde,
                  si se puede visitar, fianza, mascotas, edad admitida, etc.) y marca{' '}
                  <strong>SÍ</strong> o <strong>NO</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Coins
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#06143d]">Tú decides cuántos RAS apuestas:</strong>{' '}
                  cada pregunta tiene su celda para indicar los RAS que quieres jugar
                  y se descuentan al instante de tu saldo.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Save
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0073b7]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#06143d]">Plantilla para el resto:</strong>{' '}
                  puedes guardar tu apuesta del primer anuncio para aplicarla
                  automáticamente a futuros anuncios y modificarla cuando quieras.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#475569]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#06143d]">Apuestas bloqueadas y justas:</strong>{' '}
                  cuando confirmas una apuesta en un anuncio queda bloqueada, aunque
                  puedes editar tu apuesta general para los próximos.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0b7a4b]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#06143d]">Rellena el cuestionario y gana:</strong>{' '}
                  cuando te responda el propietario, marca lo que dijo realmente. Si
                  aciertas, <strong className="text-[#0b7a4b]">doblas los RAS apostados</strong>{' '}
                  en esa pregunta.
                </span>
              </li>
            </ul>
          </div>

          <p className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5 text-[11.5px] font-medium text-[#475569]">
            Si dices que <strong className="text-[#06143d]">SÍ</strong>, la opción
            de apostar aparecerá activada en todos los anuncios y
            podrás <strong className="text-[#06143d]">desactivarla cuando quieras</strong>.
          </p>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eef2f6] bg-[#f8fafc] px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            {mode === 'promo' && (
              <button
                type="button"
                data-testid="qmd-never-show-btn"
                onClick={onNeverShowAgain}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#64748b] transition-colors hover:text-[#0f2342] hover:underline"
              >
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>No lo mostrar más</span>
              </button>
            )}
            {mode === 'promo' && onOpenFullGame && (
              <button
                type="button"
                onClick={onOpenFullGame}
                className="text-[11.5px] font-bold text-[#0073b7] hover:underline"
              >
                Ver panel del juego
              </button>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-xl border border-[#cbd5e1] bg-white px-3.5 text-xs font-bold text-[#475569] transition-colors hover:bg-[#f1f5f9]"
            >
              Ahora no
            </button>
            <button
              type="button"
              data-testid="qmd-confirm-activate-btn"
              onClick={onConfirmActivate}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#ff4d36] px-4 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#e63e28]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>¡Sí, activar juego!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
